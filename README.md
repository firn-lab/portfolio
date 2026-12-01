# leonhebeisen.com

Persönliches Portfolio von Leon Hebeisen, Lernender Applikationsentwickler EFZ: Projekte, Werdegang und Kontakt.

**Stack:** Astro 7 (Node-Adapter), TypeScript, Radix Themes (React-Islands).

## Lokal starten

Voraussetzungen: Node 22 (`.nvmrc`) und pnpm (über corepack).

```bash
corepack enable
pnpm install
pnpm dev               # http://localhost:4321
```

Weitere Befehle: `pnpm build` (inkl. `astro check`), `pnpm preview`, `pnpm lint`, `pnpm format`.

## Deployment

Ein Push auf `dev` oder `main` startet die CI (ESLint und Docker-Build). Ist sie grün, baut die CD das Docker-Image, legt es in der GitHub Container Registry ab und deployt es per Docker Compose (`compose.yml`, auf dem Server unter `/srv/portfolio`) auf den eigenen Server: `dev` nach dev.leonhebeisen.com, `main` nach leonhebeisen.com.

## Für Mitwirkende

Architektur und Konventionen (Inhalte in `src/constants/`) stehen in [`CLAUDE.md`](CLAUDE.md). Gearbeitet wird mit Git Flow: Feature-Branches von `dev`, Releases über `release/x.y.z` nach `main`.
