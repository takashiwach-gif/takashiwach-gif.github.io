// Keep previous Debate Map releases' hashed assets in a new Pages site (DM-DEPLOY-RETENTION-CORE-02).
// Proposal only: the Pages repository's deploy.yml would run this after unzipping the new release
// into site/. See docs/deploy-asset-retention.md and deploy.yml.patch next to this file.
//
//   node retain-assets.mjs --site site --tag <release tag> --repo <owner/repo> --live-url https://<host>/release.json
//     [--also-retain=<tag>,<tag>] [--build=<commit sha>:<run id>]
//
// --also-retain (DM-PAGES-RECOVERY-PREP-CORE-02, 1316): tags kept in addition to the live chain, first. A
// rollback after a failed candidate passes the candidate here, because the live release.json may never
// have named it (QA1313: RC17 was active on GitHub but never seen live, so the RC15 rollback dropped it).
// --build records which workflow run built this site, so a cache-busted release.json read proves which
// deployment the origin serves.
//
// Only files under site/assets/ are added, never overwritten; index.html, sw.js, the manifest and
// everything else stay exactly as the new release shipped them. site/release.json records the chain.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const KEEP = 3
export const SIZE_LIMIT_MB = 100

const sha = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')

function filesUnder(dir, base = dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? filesUnder(full, base) : [path.relative(base, full).replaceAll('\\', '/')]
  })
}

/**
 * Pure part, with injected I/O so it can be tested without GitHub:
 *   readLive(): Promise<{ tag, retained } | null>   the live site's release.json
 *   listTags(): Promise<string[]>                   newest first, published (non-draft) releases
 *   fetchAssets(tag): Promise<string | null>        a local directory holding that release's assets/
 */
export async function retainAssets({ site, tag, keep = KEEP, alsoRetain = [], build = null, sizeLimitMb = SIZE_LIMIT_MB, readLive, listTags, fetchAssets, log = () => {} }) {
  const assetsDir = path.join(site, 'assets')
  if (!fs.existsSync(path.join(site, 'index.html'))) throw new Error('site/index.html missing: unzip the new release first')
  const shell = filesUnder(site).filter(file => !file.startsWith('assets/') && file !== 'release.json')
  const shellBefore = new Map(shell.map(file => [file, sha(path.join(site, file))]))

  const live = await readLive().catch(() => null)
  const fromLive = live && typeof live.tag === 'string' ? [live.tag, ...(Array.isArray(live.retained) ? live.retained : [])] : null
  const candidates = fromLive ?? await listTags()
  const valid = t => typeof t === 'string' && t && t !== tag
  const explicit = [...new Set(alsoRetain.filter(valid))]
  const chain = [...new Set([...explicit, ...candidates.filter(valid)])].slice(0, keep + explicit.length)
  log(`release ${tag}: ${fromLive ? 'live chain' : 'no live release.json, newest releases'}${explicit.length ? `, also retain ${explicit.join(', ')}` : ''}: ${chain.join(', ') || '(none)'}`)

  fs.mkdirSync(assetsDir, { recursive: true })
  const retained = [], missing = []
  const counts = { added: 0, same: 0, kept_new: 0 }
  for (const old of chain) {
    const dir = await fetchAssets(old).catch(error => { log(`  ${old}: not retained (${error.message})`); return null })
    if (!dir || !fs.existsSync(dir)) { log(`  ${old}: no assets, skipped`); missing.push(old); continue }
    for (const file of filesUnder(dir)) {
      const target = path.join(assetsDir, file)
      if (!fs.existsSync(target)) {
        fs.mkdirSync(path.dirname(target), { recursive: true })
        fs.copyFileSync(path.join(dir, file), target)
        counts.added++
      } else if (sha(target) === sha(path.join(dir, file))) counts.same++
      else counts.kept_new++ // a hash name with other bytes: the new release's file wins
    }
    retained.push(old)
    log(`  ${old}: retained`)
  }

  for (const [file, before] of shellBefore) {
    if (sha(path.join(site, file)) !== before) throw new Error(`retention changed a shell file: ${file}`)
  }
  const bytes = filesUnder(site).reduce((sum, file) => sum + fs.statSync(path.join(site, file)).size, 0)
  if (bytes > sizeLimitMb * 1024 * 1024) throw new Error(`site is ${(bytes / 1048576).toFixed(1)} MB, over ${sizeLimitMb} MB`)
  const record = { tag, retained, ...(build ? { build } : {}) }
  fs.writeFileSync(path.join(site, 'release.json'), JSON.stringify(record) + '\n')
  log(`assets added ${counts.added}, identical ${counts.same}, kept new on name clash ${counts.kept_new}; site ${(bytes / 1048576).toFixed(2)} MB`)
  return { ...record, missing, counts, bytes }
}

// CLI: the real I/O for the Pages workflow (gh CLI, curl, unzip are on ubuntu-latest).
async function cli() {
  const arg = name => process.argv.find(value => value.startsWith('--' + name + '='))?.slice(name.length + 3)
  const site = arg('site') ?? 'site'
  const tag = arg('tag') ?? process.env.RELEASE_TAG
  const repo = arg('repo') ?? process.env.GITHUB_REPOSITORY
  const liveUrl = arg('live-url')
  const alsoRetain = (arg('also-retain') ?? '').split(',').map(t => t.trim()).filter(Boolean)
  const build = arg('build') || null
  for (const t of alsoRetain) if (!/^[\w.-]+$/.test(t)) throw new Error(`bad --also-retain tag: ${t}`)
  if (!tag || !repo || !liveUrl) throw new Error('usage: --site=site --tag=<tag> --repo=<owner/repo> --live-url=<https://host/release.json>')
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'retain-'))
  const result = await retainAssets({
    site, tag, alsoRetain, build,
    readLive: async () => {
      const response = await fetch(`${liveUrl}?t=${Date.now()}`, { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } })
      return response.ok ? response.json() : null
    },
    listTags: async () => JSON.parse(execFileSync('gh', ['release', 'list', '--repo', repo, '--exclude-drafts', '--limit', '10', '--json', 'tagName'], { encoding: 'utf8' }))
      .map(release => release.tagName),
    fetchAssets: async old => {
      const dir = path.join(work, old.replace(/[^\w.-]/g, '_'))
      fs.mkdirSync(dir, { recursive: true })
      execFileSync('gh', ['release', 'download', old, '--repo', repo, '--pattern', 'debate-map-web.zip', '--dir', dir], { stdio: 'inherit' })
      execFileSync('unzip', ['-q', path.join(dir, 'debate-map-web.zip'), 'assets/*', '-d', path.join(dir, 'site')], { stdio: 'inherit' })
      return path.join(dir, 'site', 'assets')
    },
    log: line => console.log(line),
  })
  console.log(JSON.stringify({ tag: result.tag, retained: result.retained, missing: result.missing, build: result.build ?? null, counts: result.counts }))
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  cli().catch(error => { console.error(error.message); process.exit(1) })
}
