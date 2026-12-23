/* Debate Map app-shell worker — network-first, cache fallback. Dev-safe. */
const CACHE_NAME = "debate-map-shell-36e693863f35a7bf"
const RELEASE_ASSETS = ["/assets/AccountIdentity-D5Fijdqj.js","/assets/AccountLibrary-CIcmmV4h.js","/assets/AccountLibrary-YmVPjn-J.css","/assets/ActivityStats-637aVM66.css","/assets/ActivityStats-NM_9Nv0X.js","/assets/AiWritingGuide-geFiasrA.css","/assets/AssetFallback-BA7OcM-z.js","/assets/CanvasView-Bmx1Li9f.js","/assets/CardAssets-CQgkQvA6.js","/assets/CardAssets-DiZgjXtH.css","/assets/ClipEditor-BU9TaAbK.css","/assets/ClipEditor-DOn20LsU.js","/assets/CloudAccount-Bkf2Is-z.js","/assets/Comparison.asset-CWf1z_KN.js","/assets/ComparisonAsset-BMUyKY2i.js","/assets/ConfirmModal-Dw7tbEnj.js","/assets/CruxAsset-WI64iBFK.js","/assets/DataCardEditor-BXIR3Tv-.css","/assets/DataCardEditor-CRfLv5n-.js","/assets/DataCardModel-D8C4wBvh.js","/assets/DebateEdge-5m0tzAzo.js","/assets/DebateLinkAsset-BWa2HJO_.js","/assets/DefinitionAsset-C2gpjCkW.js","/assets/DocumentAsset-B0YLh1z9.js","/assets/ExperienceRespond-DkD8v39I.css","/assets/ExperienceView-D9f6WL1V.css","/assets/GuidedTour-LiulAEPd.css","/assets/ImageGalleryEditor-B1DUdv-P.js","/assets/ImageGalleryEditor-BU37zxV2.css","/assets/ImageGalleryModel-BnhdYlJ6.js","/assets/LazyBoundary-B-MGCppG.js","/assets/MapPin-D2HniQU-.js","/assets/MapPinEditor-D6msH9in.js","/assets/MapPinEditor-QdRt3t8F.css","/assets/MediaPlayer-DIN5Bwyj.js","/assets/MediaPlayer-Uh9o1SRr.css","/assets/NewsEditorial-CFcflQ31.css","/assets/PdfExcerpt-CsvwTg-I.js","/assets/PdfExcerptEditor-CxS3OCYr.css","/assets/PdfExcerptEditor-DRcK_8_s.js","/assets/PolicyLinks-7ldZ3py9.css","/assets/PolicyLinks-DBKLJfWc.js","/assets/PolicyPages-CILkbKhO.css","/assets/QuoteAsset-C0GB_Nsl.js","/assets/SettingsModal-DVA1Xuyk.js","/assets/SettingsModal-pi4sCQ_e.css","/assets/SharedDebateView-D62TC1hs.js","/assets/SharedMapView-BsCJ7VTh.js","/assets/StatementNode-Dcr1DraY.js","/assets/TimelineEditor-pOFbcjdg.css","/assets/TimelineEditor-yCYWGW2_.js","/assets/TopicsScreen-DT81D1q8.js","/assets/TopicsScreen-DaA0b7DM.css","/assets/WhiteboardData-DL_QTxWR.js","/assets/WhiteboardEditor-CShSxEax.css","/assets/WhiteboardEditor-coJJlx8z.js","/assets/accountAutosaveApp-JMwf97lr.js","/assets/accountAutosaveStatus-BPr_L4qU.js","/assets/accountLibrary-D_zHzvlw.js","/assets/accountProfile-B9aG51Qe.js","/assets/aiConnectRequest-3HVbBuAR.js","/assets/appNavigation-GENXcwgf.js","/assets/asset-forms-B37kXvl3.css","/assets/assetForm-91gWmXFG.js","/assets/auth-CuJv0cSR.js","/assets/backup-B1mbwQzR.js","/assets/canvasLibrary-DjJep50N.js","/assets/client-C5faqUUC.js","/assets/convictionLabels-DcJTyfqL.js","/assets/curatedTopics-C0vqr4sj.js","/assets/db-uwPNuKKV.js","/assets/dist-DqyxzLnt.js","/assets/experienceClaimStyle-Bt0z3EmG.js","/assets/feedApi-BWgQOpJm.js","/assets/hostedMcp-DRqCza9E.js","/assets/hostedMcpScope-BRA3tCPD.js","/assets/importUtils-5dpoAIyJ.js","/assets/keyboardBindings-BvHmrQFc.js","/assets/layoutWorker-D_OoXPCj.js","/assets/liveRegistry-B1ZtX7rH.js","/assets/localSaves-rTpYYwP4.js","/assets/main-BeKy03eF.css","/assets/main-Cm0D4DMt.js","/assets/makeEdge-BSogxtYj.js","/assets/mapIO-1B-wLlSa.js","/assets/media-N5B8-YFF.js","/assets/mediaParse-BBmsKZ8O.js","/assets/newsLayoutSettings-BqZLlEqR.js","/assets/preload-helper-DdBB-4Xk.js","/assets/relativeTime-VnbjhMuT.js","/assets/rolldown-runtime-9C0vUP4u.js","/assets/safeUrl-Bd70NLbh.js","/assets/shareUtils-ZBnmPTNI.js","/assets/testMapData-68zU7ngh.js","/assets/testMapMeta-ByJLPB94.js","/assets/testMaps-Dm8f6r-V.js","/assets/theme-Dgnea3hx.js","/assets/theme-lZK4r1qw.css","/assets/topicLibrary-DRCHrn3u.js","/assets/transport-Cmt_0VLQ.js","/assets/types-ByWa9Idj.js","/assets/useAutoLayout-B-8XRlxt.js","/assets/useDismiss-QNWE3HUP.js","/assets/useFocusTrap-C85a4f25.js","/assets/useNodeDetailSheet-BuEjQoKZ.js","/assets/userSystem-BR0lVqNp.js","/assets/v2Library-CZDV0Cj1.js","/assets/v2Migration-Dg-lj1-Q.js","/assets/vendor-dompurify-D2gWityX.js","/assets/vendor-localforage-D7efZa5U.js","/assets/vendor-react-OJ-zOoHe.js","/assets/vendor-reactflow-DV8KlA8F.js"]
// The part of RELEASE_ASSETS an offline reload of the landing page needs (vite.config.ts offlineShell).
const CRITICAL_ASSETS = ["/assets/AccountLibrary-YmVPjn-J.css","/assets/ActivityStats-637aVM66.css","/assets/ActivityStats-NM_9Nv0X.js","/assets/AiWritingGuide-geFiasrA.css","/assets/AssetFallback-BA7OcM-z.js","/assets/CanvasView-Bmx1Li9f.js","/assets/CardAssets-DiZgjXtH.css","/assets/ClipEditor-BU9TaAbK.css","/assets/ClipEditor-DOn20LsU.js","/assets/ConfirmModal-Dw7tbEnj.js","/assets/DataCardEditor-BXIR3Tv-.css","/assets/DebateEdge-5m0tzAzo.js","/assets/ExperienceRespond-DkD8v39I.css","/assets/ExperienceView-D9f6WL1V.css","/assets/GuidedTour-LiulAEPd.css","/assets/ImageGalleryEditor-BU37zxV2.css","/assets/LazyBoundary-B-MGCppG.js","/assets/MapPinEditor-QdRt3t8F.css","/assets/MediaPlayer-DIN5Bwyj.js","/assets/MediaPlayer-Uh9o1SRr.css","/assets/NewsEditorial-CFcflQ31.css","/assets/PdfExcerptEditor-CxS3OCYr.css","/assets/PolicyLinks-7ldZ3py9.css","/assets/PolicyPages-CILkbKhO.css","/assets/SettingsModal-pi4sCQ_e.css","/assets/StatementNode-Dcr1DraY.js","/assets/TimelineEditor-pOFbcjdg.css","/assets/TopicsScreen-DT81D1q8.js","/assets/TopicsScreen-DaA0b7DM.css","/assets/WhiteboardEditor-CShSxEax.css","/assets/appNavigation-GENXcwgf.js","/assets/asset-forms-B37kXvl3.css","/assets/backup-B1mbwQzR.js","/assets/canvasLibrary-DjJep50N.js","/assets/convictionLabels-DcJTyfqL.js","/assets/curatedTopics-C0vqr4sj.js","/assets/db-uwPNuKKV.js","/assets/feedApi-BWgQOpJm.js","/assets/importUtils-5dpoAIyJ.js","/assets/keyboardBindings-BvHmrQFc.js","/assets/liveRegistry-B1ZtX7rH.js","/assets/main-BeKy03eF.css","/assets/main-Cm0D4DMt.js","/assets/makeEdge-BSogxtYj.js","/assets/mapIO-1B-wLlSa.js","/assets/media-N5B8-YFF.js","/assets/mediaParse-BBmsKZ8O.js","/assets/newsLayoutSettings-BqZLlEqR.js","/assets/preload-helper-DdBB-4Xk.js","/assets/relativeTime-VnbjhMuT.js","/assets/rolldown-runtime-9C0vUP4u.js","/assets/safeUrl-Bd70NLbh.js","/assets/shareUtils-ZBnmPTNI.js","/assets/testMapData-68zU7ngh.js","/assets/testMapMeta-ByJLPB94.js","/assets/testMaps-Dm8f6r-V.js","/assets/theme-Dgnea3hx.js","/assets/theme-lZK4r1qw.css","/assets/topicLibrary-DRCHrn3u.js","/assets/types-ByWa9Idj.js","/assets/useAutoLayout-B-8XRlxt.js","/assets/useDismiss-QNWE3HUP.js","/assets/useFocusTrap-C85a4f25.js","/assets/useNodeDetailSheet-BuEjQoKZ.js","/assets/userSystem-BR0lVqNp.js","/assets/v2Library-CZDV0Cj1.js","/assets/v2Migration-Dg-lj1-Q.js","/assets/vendor-dompurify-D2gWityX.js","/assets/vendor-localforage-D7efZa5U.js","/assets/vendor-react-OJ-zOoHe.js","/assets/vendor-reactflow-DV8KlA8F.js"]

// Offline-ready early on a slow first visit (DM-SW-FIRSTVISIT-CORE-01, QA NETWORK-PWA-FIRSTVISIT-01):
// install caches only the shell and CRITICAL_ASSETS, then activates and takes the page; the rest of the
// release follows (precacheRest, asked for by the page once it is controlled). Hashed files never change,
// so they may come from the HTTP cache the first visit just filled instead of downloading again; the
// HTML and manifest are revalidated.
const SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/favicon-16.png',
  '/favicon-32.png',
  '/favicon-48.png',
  '/apple-touch-icon.png',
  '/og-image.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-512-maskable.png',
  '/icons/logo-64.png',
]
const precacheRequest = url => new Request(url, { cache: url.startsWith('/assets/') ? 'default' : 'no-cache' })

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll([...SHELL, ...(CRITICAL_ASSETS.length ? CRITICAL_ASSETS : RELEASE_ASSETS)].map(precacheRequest)))
      .then(() => self.skipWaiting())
  )
})

/** Adds every release file not cached yet, a few at a time. Safe to repeat; a failed file is tried next time. */
let filling = null
function precacheRest() {
  filling ??= caches.open(CACHE_NAME).then(async cache => {
    const missing = []
    for (const url of RELEASE_ASSETS) if (!(await cache.match(url, { ignoreVary: true }))) missing.push(url)
    const next = async () => {
      for (let url = missing.shift(); url; url = missing.shift()) {
        try { const response = await fetch(precacheRequest(url)); if (response.ok) await cache.put(url, response) } catch { /* offline: next time */ }
      }
    }
    await Promise.all([next(), next(), next(), next()])
  }).finally(() => { filling = null })
  return filling
}

self.addEventListener('message', event => {
  if (event.data?.type === 'precache-rest' && RELEASE_ASSETS.length) event.waitUntil(precacheRest())
  // A page that loaded while this worker was finishing activation missed the activate-time claim (it did not
  // exist yet); it asks, and is taken now, as the activate step intends (DM-SW-FIRSTVISIT-CORE-01).
  if (event.data?.type === 'claim') event.waitUntil(self.clients.claim())
})

// Keep the previous release's cache next to this one: tabs opened on that release are now
// controlled by this worker and may still ask for its hashed files (docs/deploy-asset-retention.md).
const KEEP_RELEASE_CACHES = 2

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      // caches.keys() lists caches in creation order; this release's cache is kept regardless.
      const shells = keys.filter(k => k.startsWith('debate-map-shell-') && k !== CACHE_NAME)
      const stale = shells.slice(0, Math.max(0, shells.length - (KEEP_RELEASE_CACHES - 1)))
      return Promise.all(stale.map(k => caches.delete(k)))
    }).then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname === '/sw.js') return
  // Fingerprinted production assets can be used directly from the complete
  // release cache. HTML remains network-first so a new release can be found.
  // Hashed names never change content, so any kept release cache may answer (this one or the
  // previous release's, for tabs still running that release).
  if (RELEASE_ASSETS.length && !url.search && url.pathname.startsWith('/assets/')) {
    event.respondWith(caches.match(url.pathname, { ignoreVary: true })
      .then(cached => cached ?? fetch(request).then(response => {
        // A hashed file outside the precache list (a lazy chunk) is kept once fetched online, so it works offline
        // next time (DM-ASSET-OFFLINE-CANVAS-01). Hashed names never change content.
        if (!response.ok || response.type !== 'basic') return response
        const copy = response.clone()
        return caches.open(CACHE_NAME).then(cache => cache.put(url.pathname, copy)).catch(() => {}).then(() => response)
      })))
    return
  }
  // Vite's timestamped modules and arbitrary query URLs must not accumulate
  // in Cache Storage. Navigation shares one shell, independent of canvas id.
  const navigation = request.mode === 'navigate'
  const shellPaths = ['/', '/index.html', '/manifest.webmanifest', '/favicon.ico',
    '/favicon-16.png', '/favicon-32.png', '/favicon-48.png', '/apple-touch-icon.png', '/og-image.png']
  const staticAsset = !url.search && (shellPaths.includes(url.pathname)
    || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/'))
  if (!navigation && !staticAsset) return
  const cacheKey = navigation ? '/index.html' : request

  event.respondWith(
    fetch(request)
      .then(response => {
        // A production cache is one complete release. A newer online HTML
        // response must not replace the installed offline shell.
        if (response.ok && RELEASE_ASSETS.length === 0) {
          const copy = response.clone()
          event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(cacheKey, copy)).catch(() => {}))
        }
        return response
      })
      .catch(async () => {
        const cache = await caches.open(CACHE_NAME)
        // Precache requests have different headers than document subresources.
        // The same-origin release files are static and keyed by their URL.
        const cached = await cache.match(cacheKey, { ignoreVary: RELEASE_ASSETS.length > 0 })
        if (cached) return cached
        if (request.mode === 'navigate') {
          return (await cache.match('/index.html')) || (await cache.match('/'))
        }
        return Response.error()
      })
  )
})
