# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm** (pinned via `packageManager`; Docker uses corepack).

- `pnpm dev` / `pnpm build` (runs `astro check` first) / `pnpm preview` — Astro 7, `@astrojs/node` adapter in `standalone` mode
- `pnpm lint` — ESLint flat config (`typescript-eslint` + `eslint-plugin-astro`)
- `pnpm format` — Prettier (`prettier-plugin-astro`)
- No test runner is configured.
- TypeScript stays on 6.x: `astro check` and `typescript-eslint` don't support TS 7 yet.

## Architecture

German-language personal portfolio (Astro, shadcn/ui, TypeScript), being rebuilt from scratch in Astro. Static by default; React only for interactive islands. Tailwind CSS v4 (`@tailwindcss/vite`) for utility classes. Routes are German (`/kontakt`, `/impressum`, `/datenschutz`) except `/about`.

**Don't reinvent the wheel**: before writing own code for a common problem (theming, scrolling, toggles, …), use an established library or Astro integration (e.g. vanilla `lenis` in `src/components/SmoothScroll.astro` instead of a hand-written smooth scroll). Own code only when no maintained solution fits; check that it supports the installed Astro version.

**Structure**: Astro defaults: `src/pages/` (routes), `src/layouts/Layout.astro` (head with title/description/canonical/OG/Twitter/JSON-LD/fonts/`ThemeHead`, `<main>`, `Footer`; props `title`, `description`, `noindex`), `src/components/` (`.astro`), `src/components/react/` (islands), `src/components/ui/` (shadcn). No Atomic Design here (Astro project).

**Styling**: shadcn/ui (`components.json`: style `base-lyra` on Base UI, base colour `neutral`, icon library `hugeicons`) + Tailwind classes; layout is plain HTML with Tailwind (`.astro` and `.tsx` alike). Text uses `src/components/react/Typography.tsx` (cva variants `h1`–`h4`, `p`, `lead`, `quote`; `as` overrides the element, spacing via `className`), in `.astro` without a `client:*` directive (static HTML) and in `MDX_COMPONENTS`; no hand-written heading/text classes. `src/components/ui/` is vendored shadcn code: add via `pnpm dlx shadcn@latest add <name>`, don't edit it, adapt from outside (`className`). `src/styles/global.css` holds the shadcn tokens (`--background`, `--foreground`, `--primary`, `--muted-foreground`, …; use them as `bg-background`, `text-primary`, …, never raw colours), the font mapping in `@theme inline` (`font-sans` Inter, `font-heading` Redaction, `font-mono` Tiny5) and the `link` utility (shadcn has no link component). Primary: red #b91c1c in light (AA on #fafafa), green #4fd88a in dark (on #000).

**Light/dark**: `astro-themes` sets `data-theme="light|dark"` on `<html>` before first paint (localStorage `theme`, else system, fallback dark), syncs tabs and OS changes. `src/components/ThemeHead.astro` (in the layout's `<head>`) holds it plus the inline script for the browser bar colour (`THEME_COLOR` in `site.ts`). Tailwind `dark:` and the shadcn dark tokens hang on `[data-theme="dark"]`. Switch: `src/components/react/ThemeToggler.tsx` (shadcn Switch, `client:load` so it is server-rendered; state follows `data-theme`, before hydration the `dark:` classes show it on; dispatches `set-theme`).

**React islands**: `@astrojs/react`. Interactive parts use shadcn components from `src/components/ui/`. React components live in `src/components/react/` (PascalCase `.tsx`) and are used from `.astro` with a `client:*` directive (`client:visible` unless it must be interactive right away; `client:only="react"` when it needs `window`/`document` while rendering). Prefer `.astro` + native HTML (`<dialog>`, popover, `<details>`) when no client state is needed, so React only ships where it is used.

**Fonts**: Astro Fonts API in `astro.config.mjs` (Redaction 50 + Tiny5 Duo local from `src/assets/fonts/`, Inter via `fontProviders.google()`, downloaded at build and self-hosted), emitted by `<Font>` in the layout.

**Icons**: Hugeicons (`@hugeicons/react` + `@hugeicons/core-free-icons`, e.g. `<HugeiconsIcon icon={Github01Icon} size={20} />`), used in `.astro` **without** a `client:*` directive, so they render to static SVG with no JS. No Lucide, no Radix Icons, no other icon set.

**Content**: Content Collections in `src/content.config.ts` (schemas via `astro/zod`). `src/content/legal/*.mdx` → `src/pages/[legal].astro` (file name = route, frontmatter `title`/`description`). Markdown elements map to styled HTML via `MDX_COMPONENTS` (`src/components/react/mdxComponents.tsx`, `<Content components={MDX_COMPONENTS} />`). `src/content/about/about.mdx` (frontmatter `title`/`role`; tooltip words via `<Hint text="…">`, no import or directive: `AboutSection` registers `src/components/Hint.astro`, which hydrates `src/components/react/Hint.tsx` (shadcn Popover island) whose word gets a Magic UI `Highlighter` marker in primary when scrolled into view; plain Markdown links there get a drawn underline because `AboutSection` maps `a` to `src/components/HighlightLink.astro`, which hydrates the Highlighter, as `MDX_COMPONENTS` renders static). Site-wide config stays code: `src/constants/site.ts` (name, URLs, socials, theme-color), `nav.ts`, `skills.ts`. The `@/*` alias points to `src/`.

**Assets**: `public/<area>/<kebab-name>` grouped by page area (e.g. `projects/recur/home.png`, `about/portrait.jpg`); site-wide files (`logo.svg`) stay at the root. Fonts live in `src/assets/fonts/` with their OFL licence files.

## Reviews

Content has no placeholder mechanism: texts in `src/content/` and `src/constants/` are final and every referenced asset must exist in `public/`. A missing asset is a bug in any review and a blocker when shipping to `main` (prod, e.g. a `release/` or `hotfix/` PR).

## Git workflow

Solo project: no `release/` or `hotfix/` branches here. Work branches open PRs straight to `dev` and/or `main`; this overrides the global Gitflow rule for this repo. Never merge or approve PRs.

## Deployment

GitHub Actions: `.github/workflows/ci.yml` (ESLint + Docker `run` build, on PRs and pushes to `main`/`dev`) gates `.github/workflows/cd.yml`, which starts via `workflow_run` after a green CI on `main`/`dev` (so the repo's default branch must stay `dev`, as `workflow_run` uses the default branch's file). CD builds the `run` target of the multi-stage `Dockerfile` (Node server `dist/server/entry.mjs` on port 3000) and pushes to GHCR (`main` → `:latest`, `dev` → `:dev`, same build), the build arg `NOINDEX=true` on `dev` puts robots noindex on every page, then redeploys via docker compose on a self-hosted runner. After a `main` deploy it pings IndexNow with the URLs from `/sitemap.xml`.
