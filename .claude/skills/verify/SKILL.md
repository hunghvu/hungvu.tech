---
name: verify
description: Run the full quality gate (astro check, unit tests, build, E2E) for hungvu.tech and report results. Use before committing or opening a PR.
---

Run in order, stop and fix on first real failure:

1. `pnpm astro check` — require 0 errors/warnings/hints.
2. `pnpm run test:unit`
3. `pnpm astro build && pnpm exec pagefind --site dist`
4. `pnpm run test:e2e` (needs the `dist` from step 3; if the browser is missing run `pnpm exec playwright install chromium`).

Report each step as pass/fail with the failing output quoted. Never claim success for a skipped step.
