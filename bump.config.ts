import { defineConfig } from 'bumpp'

// Same release flow as moeru-ai/airi and moeru-ai/alint: bump every workspace
// package to one version, commit and tag it locally, and push by hand. The
// pushed `v*` tag starts `.github/workflows/release-pkg.yaml`, which publishes.
export default defineConfig({
  all: true,
  commit: 'release: v%s',
  // Fails the release before anything is committed if a package cannot be packed.
  execute: 'pnpm publish -r --access public --no-git-checks --dry-run',
  push: false,
  recursive: true,
  sign: false,
})
