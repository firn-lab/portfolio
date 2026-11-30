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

German-language personal portfolio (Astro, Tailwind v4, TypeScript), being rebuilt from scratch in Astro. Static by default; React only for interactive islands. Routes are German (`/kontakt`, `/impressum`, `/datenschutz`) except `/about`.

**Structure**: Astro defaults: `src/pages/` (routes), `src/layouts/Layout.astro` (head with title/description/canonical/OG/Twitter/JSON-LD/fonts, `<main>`, `Footer`; props `title`, `description`, `noindex`), `src/components/`. Styling is Tailwind classes inline in the markup; extract a component once markup repeats.

**React islands**: `@astrojs/react` + Radix Primitives (`radix-ui` package, `import { Popover } from "radix-ui"`, unstyled, styled with Tailwind tokens). React components live in `src/components/react/` (PascalCase `.tsx`) and are used from `.astro` with a `client:*` directive (`client:visible` unless it must be interactive right away). Prefer `.astro` + native HTML (`<dialog>`, popover, `<details>`) when no client state is needed, so React only ships where it is used.

**Fonts**: Astro Fonts API in `astro.config.mjs` (Redaction 50 + Tiny5 Duo local from `src/assets/fonts/`, Inter via `fontProviders.google()`, downloaded at build and self-hosted), emitted by `<Font>` in the layout.

**Icons**: Radix Icons (`@radix-ui/react-icons`, e.g. `GitHubLogoIcon`), React components used in `.astro` **without** a `client:*` directive, so they render to static SVG with no JS; size/colour via `className` (`size-5 text-accent`). No other icon set.

**Content**: Content Collections in `src/content.config.ts` (schemas via `astro/zod`). `src/content/legal/*.md` → `src/pages/[legal].astro` (file name = route, frontmatter `title`/`description`, rendered in `prose` from `@tailwindcss/typography`, recoloured to the tokens in `global.css`). `src/content/about/about.mdx` (frontmatter `title`/`role`; tooltip words via `<Hint text="…">` from `src/components/Hint.astro`, native popover). Site-wide config stays code: `src/constants/site.ts` (name, URLs, socials, theme-color), `nav.ts`, `skills.ts`. The `@/*` alias points to `src/`.

**Theming**: Colors are CSS variables in `src/styles/global.css` (`:root` = dark, `[data-theme="light"]` = light), exposed as Tailwind tokens (`bg-bg`, `text-fg`, `bg-accent`, `border-line`, …). The `@theme inline` block resets `--color-*`, so **default Tailwind palette colors don't exist** — use only the tokens.

**Assets**: `public/<area>/<kebab-name>` grouped by page area (e.g. `projects/recur/home.png`, `about/portrait.jpg`); site-wide files (`logo.svg`) stay at the root. Fonts live in `src/assets/fonts/` with their OFL licence files.

## Reviews

Content has no placeholder mechanism: texts in `src/content/` and `src/constants/` are final and every referenced asset must exist in `public/`. A missing asset is a bug in any review and a blocker when shipping to `main` (prod, e.g. a `release/` or `hotfix/` PR).

## Deployment

GitHub Actions: `.github/workflows/ci.yml` (ESLint + Docker `run` build, on PRs and pushes to `main`/`dev`) gates `.github/workflows/cd.yml`, which starts via `workflow_run` after a green CI on `main`/`dev` (so the repo's default branch must stay `dev`, as `workflow_run` uses the default branch's file). CD builds the `run` target of the multi-stage `Dockerfile` (Node server `dist/server/entry.mjs` on port 3000) and pushes to GHCR (`main` → `:latest`, `dev` → `:dev`, same build), the build arg `NOINDEX=true` on `dev` puts robots noindex on every page, then redeploys via docker compose on a self-hosted runner. After a `main` deploy it pings IndexNow with the URLs from `/sitemap.xml`.
