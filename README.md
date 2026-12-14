# Blogfolio @hungvu.tech

## Tech Stack & Core Services

Powered by:

- **Framework**: [Astro 7](https://astro.build/) (Static Site Generation, Content Layer API, zero-JS navigation by default).
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) and [DaisyUI 5](https://daisyui.com/).
- **Search**: [Pagefind](https://pagefind.app/) (client-side, static search indexing).
- **Testing**: [Vitest](https://vitest.dev/) (unit & component tests) and [Playwright](https://playwright.dev/) with [Axe-core](https://www.deque.com/axe/) (E2E and accessibility audits).
- **CI**: [GitHub Actions](.github/workflows/ci.yml) runs `astro check`, unit tests, build, and E2E/accessibility tests on Linux for pull requests and pushes to `main`.
- **AI-assisted development**: [Claude Code](https://claude.com/claude-code), configured in [`CLAUDE.md`](CLAUDE.md), `.claude/` (rules, skills), and `.mcp.json` (Astro, daisyUI, and Context7 documentation servers).
- **Hosting**: static files (`dist`) on Cloudflare.

## Local Development & Quality Checks

Prerequisites: [Node.js](https://nodejs.org/) (LTS) and [pnpm](https://pnpm.io/) (v12+). The exact pnpm version is pinned in `package.json` (`packageManager`), and pnpm 12 switches to it automatically.

Supply-chain settings live in `pnpm-workspace.yaml`: new package versions must be at least 14 days old (`minimumReleaseAge`), `trustPolicy: no-downgrade` blocks versions with weaker publish provenance, and install scripts run only for allow-listed packages.

```powershell
# Install dependencies
pnpm install

# Start local dev server (http://localhost:4321)
pnpm run dev

# TypeScript & Astro template diagnostics
pnpm astro check

# Automated testing
pnpm run test:unit       # Vitest unit & component tests
pnpm run test:e2e        # Playwright E2E & WCAG accessibility tests

# Production build and search indexing (type check, build, Pagefind index)
pnpm run build
```

## Author

Hung Vu:

- LinkedIn: https://www.linkedin.com/in/hunghvu/
- GitHub: https://github.com/hunghvu

## License

Copyright &copy; 2026 Huu Hung Vu, All Rights Reserved.
