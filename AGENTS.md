# AGENTS.md

## Repository Overview
- **Project**: Greenova Climate Solutions — Next.js (App Router) + TypeScript + Tailwind CSS website.
- **Status**: Scaffolded (Next.js app in place). Not a Git repo yet (`git init` before version control).
- **Package manager**: `npm` only (`pnpm`/`yarn`/`bun` not installed). Do not add paid packages/services.

## Environment & Tooling
- **OS / Shell**: Windows (`win32`), PowerShell.
- **Node.js**: `v24.19.0` | **npm**: `11.17.0` | **Git**: `2.55.0.windows.2`.
- **Path Quoting**: Workspace path contains a space (`F:\PROJECT\Greenova buisness`). Always quote paths in shell commands/config.

## Commands (from `package.json`)
- **Install**: `npm install`
- **Dev server**: `npm run dev`
- **Lint**: `npm run lint` (runs `eslint`)
- **Build**: `npm run build` (runs `next build`)
- **Start (prod)**: `npm run start`
- **Typecheck**: `npx tsc --noEmit` (no dedicated script yet)

## App Structure (App Router)
- Source root: `src/app/` (`@/*` alias maps to `src/*` per `tsconfig.json`).
- Routes scaffolded:
  - `/` — `src/app/page.tsx` (Home)
  - `/about` — `src/app/about/page.tsx`
  - `/technology` — `src/app/technology/page.tsx`
  - `/control-room` — `src/app/control-room/page.tsx` (demo data only; no real IoT feeds; no paid chart library)
  - `/investment-center` — `src/app/investment-center/page.tsx`
  - `/solutions` — `src/app/solutions/page.tsx` (listing page; links to 6 solution detail pages)
  - `/solutions/solar-energy` — `src/app/solutions/solar-energy/page.tsx`
  - `/solutions/bondhu-chula` — `src/app/solutions/bondhu-chula/page.tsx`
  - `/solutions/waste-management` — `src/app/solutions/waste-management/page.tsx`
  - `/solutions/climate-smart-agriculture` — `src/app/solutions/climate-smart-agriculture/page.tsx`
  - `/solutions/afforestation-biodiversity` — `src/app/solutions/afforestation-biodiversity/page.tsx`
  - `/solutions/biogas-industrial-efficiency` — `src/app/solutions/biogas-industrial-efficiency/page.tsx`

## Conventions / Gotchas
- Keep scripts Windows-safe/cross-platform (no raw Unix-only shell assumptions).
- Prefer free/open-source dependencies. Planned free stack: Next.js + Tailwind + local Strapi (SQLite) + Vercel free hosting + OpenStreetMap/Leaflet.
- Store secrets in `.env.local` / document in `.env.example`; never commit `.env*` secrets. `.gitignore` is already present from scaffold.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
