# Debate Map web deployment

Public address: https://takashiwach-gif.github.io/

This repository contains deployment configuration only. The application source
remains in its private development repository. Reviewed production builds are
uploaded as release assets and deployed through GitHub Actions, rather than
committed to this repository. No environment files or credentials belong here.

The public browser bundle necessarily contains the Supabase public client
configuration; data access is enforced by backend authentication and row-level
security. Server-side privileged keys are never included.

A future custom domain can be attached through GitHub Pages settings.
