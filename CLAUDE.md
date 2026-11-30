# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm** (pinned via `packageManager`; Docker uses corepack).

- `pnpm dev` / `pnpm build` (runs `astro check` first) / `pnpm preview` — Astro 7, `@astrojs/node` adapter in `standalone` mode
- `pnpm lint` — ESLint flat config (`typescript-eslint` + `eslint-plugin-astro`)
- `pnpm format` — Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`)
- No test runner is configured.
- TypeScript stays on 6.x: `astro check` and `typescript-eslint` don't support TS 7 yet.

## Architecture

German-language personal portfolio (Astro, Tailwind v4, TypeScript), being rebuilt from scratch in plain Astro (no React or other UI framework). Routes are German (`/kontakt`, `/impressum`, `/datenschutz`) except `/about`.

**Content**: texts live in `src/constants/*`, shared types in `src/types/`. The `@/*` alias points to `src/`.

**Theming**: Colors are CSS variables in `src/styles/global.css` (`:root` = dark, `[data-theme="light"]` = light), exposed as Tailwind tokens (`bg-bg`, `text-fg`, `bg-accent`, `border-line`, …). The `@theme inline` block resets `--color-*`, so **default Tailwind palette colors don't exist** — use only the tokens.

**Assets**: `public/<area>/<kebab-name>` grouped by page area (e.g. `projects/recur/home.png`, `about/portrait.jpg`); site-wide files (`logo.svg`) stay at the root. Fonts live in `src/assets/fonts/` with their OFL licence files.

## Reviews

Content has no placeholder mechanism: texts in `src/constants/*` are final and every referenced asset must exist in `public/`. A missing asset is a bug in any review and a blocker when shipping to `main` (prod, e.g. a `release/` or `hotfix/` PR).

## Deployment

GitHub Actions: `.github/workflows/ci.yml` (ESLint + Docker `run` build, on PRs and pushes to `main`/`dev`) gates `.github/workflows/cd.yml`, which starts via `workflow_run` after a green CI on `main`/`dev` (so the repo's default branch must stay `dev`, as `workflow_run` uses the default branch's file). CD builds the `run` target of the multi-stage `Dockerfile` (Node server `dist/server/entry.mjs` on port 3000) and pushes to GHCR (`main` → `:latest`, `dev` → `:dev`, same build), then redeploys via docker compose on a self-hosted runner. After a `main` deploy it pings IndexNow with the URLs from `/sitemap.xml`.
