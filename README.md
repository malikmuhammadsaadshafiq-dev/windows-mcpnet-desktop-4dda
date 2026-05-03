<div align="center">

![hero](.github/assets/hero.svg)

# Windows-MCP.Net Desktop Automation

### A .NET-based Windows desktop automation MCP (Model Context Protocol) implementation enabling agents to control Windows systems programmatically. Strong demand signal from 223 GitHub stars, representing a key infrastructure need for the expanding agent platform ecosystem.

**Repo:** <https://github.com/malikmuhammadsaadshafiq-dev/windows-mcpnet-desktop-4dda>

![Next.js 14](https://img.shields.io/badge/Next.js%2014-black?style=for-the-badge&logo=next.js&logoColor=white) ![React 18](https://img.shields.io/badge/React%2018-20232a?style=for-the-badge&logo=react&logoColor=61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06b6d4?style=for-the-badge&logo=tailwind-css&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white) ![MIT-License](https://img.shields.io/badge/MIT-License-10b981?style=for-the-badge&logo=open-source-initiative&logoColor=white)

</div>

---

## What is this?

A .NET-based Windows desktop automation MCP (Model Context Protocol) implementation enabling agents to control Windows systems programmatically. Strong demand signal from 223 GitHub stars, representing a key infrastructure need for the expanding agent platform ecosystem.

This repository was generated end-to-end by **[MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev)** — eight specialized AI agents that research a real-world demand signal, design the system, write the code, test it, and ship it to Vercel.

## ✅ What works right now

- The frontend renders at **the deployed Vercel URL** as soon as Vercel finishes the first build.
- ⚠️ The code reads 4 env var(s): `CI`, `CORS_ORIGINS`, `DATABASE_URL`, `DEMO_KEY`. These **must be set on the Vercel project** (_Settings → Environment Variables_) — otherwise the live URL will return 500 wherever those values are touched. See the *Environment variables* section below for where to obtain each.
- ⚠️ Storage is **SQLite running inside a serverless function — fully ephemeral**. Every cold start gets a fresh empty DB. Fine for demos; **for real users you must swap to Postgres** (see *Going to production* below).
- ℹ️ A local `backend/` directory exists in the repo but **is not deployed** — only `api/*.py` and the Next.js frontend ship to Vercel.

## Architecture

<div align="center">

![architecture](.github/assets/architecture.svg)

</div>

| Layer | Technology | Where it runs |
|-------|------------|---------------|
| Frontend | Next.js 14 + Tailwind | Vercel Edge / CDN |
| Backend | Python serverless (FastAPI / handler functions) | Vercel Python runtime — each `api/*.py` is a stateless function |
| Storage | SQLite | In the function's filesystem (ephemeral) — swap `DATABASE_URL` for Postgres in prod |

Each file under `api/` is deployed by Vercel as an independent serverless Python function. There is **no long-running server** — functions cold-start on request and scale to zero. Shared modules (`models.py`, `database.py`) are imported by the route files.

## 🚀 Quick start (5 minutes)

### Prerequisites

- **Node.js 18+** — verify with `node --version`
- **Git**
- **Python 3.11+** — verify with `python --version`
- **Vercel CLI** — `npm i -g vercel` (needed to emulate Python serverless locally)

### 1. Clone

```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/windows-mcpnet-desktop-4dda
cd windows-mcpnet-desktop-4dda
```

### 2. Install

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in the real values (see *Environment variables* below for where to get each one).

### 4. Run

```bash
vercel dev
```

Open <http://localhost:3000>. The Python `/api/*` routes only execute under `vercel dev` because they need the Vercel Python runtime emulator.

## Environment variables

Set these locally in `.env.local` **and** on the Vercel project (Settings → Environment Variables). The repo ships with a fully-commented `.env.local.example` template — `cp .env.local.example .env.local` and fill it in.

| Variable | Where to get it |
|----------|-----------------|
| `CI` | See the code for what this should be |
| `CORS_ORIGINS` | See the code for what this should be |
| `DATABASE_URL` | Vercel Postgres / Neon / Supabase connection string |
| `DEMO_KEY` | See the code for what this should be |

## 📦 Deploy your own copy

### Option A — One-click via Vercel (easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/malikmuhammadsaadshafiq-dev/windows-mcpnet-desktop-4dda)

1. Click the button (or open <https://vercel.com/new>) and import the repo.
2. On the Vercel import screen, paste the env vars listed under *Environment variables* above. Vercel will then build and serve the deployment.
3. Vercel auto-deploys on every push to `main` from then on.

### Option B — Vercel CLI

```bash
npm i -g vercel
git clone https://github.com/malikmuhammadsaadshafiq-dev/windows-mcpnet-desktop-4dda
cd windows-mcpnet-desktop-4dda
vercel link
# Push the env vars to Vercel (run once per var, paste the value when prompted):
vercel env add CI
vercel env add CORS_ORIGINS
vercel env add DATABASE_URL
vercel env add DEMO_KEY

vercel --prod
```

## 🏭 Going to production

- **Swap SQLite for Postgres.** SQLite on Vercel resets on every cold start. Pick any of: [Vercel Postgres](https://vercel.com/storage/postgres), [Neon](https://neon.tech), [Supabase](https://supabase.com). Grab the connection string, set `DATABASE_URL` in Vercel project settings, and the code will pick it up automatically (the abstraction layer reads `DATABASE_URL` first, falls back to local SQLite for dev).
- **Wire up real keys.** The deployed URL will surface 500s on any code path that touches an unset env var. Set every variable from the *Environment variables* table inside Vercel before sharing the link.
- **Custom domain.** Vercel project → Settings → Domains → Add. The `.vercel.app` URL works fine for testing but is rate-limited and not great for branding.
- **Analytics.** Vercel Web Analytics is one click away under the project's Analytics tab. Plausible / PostHog are also a 5-line snippet drop-in.

## Project structure

```
api/
  database.py
  index.py
  models.py
  rate_limiter.py
  requirements.txt
  routes/
  seed.py
backend/
  pytest.ini
  requirements-test.txt
  tests/
dotnet/
  README.md
  WindowsMcp/
  WindowsMcp.Tests/
frontend/
  package.json.test-deps
  playwright.config.ts
  tests/
next-env.d.ts
next.config.js
package-lock.json
package.json
postcss.config.js
README.md
src/
  app/
  components/
  data/
  lib/
tailwind.config.js
TEST_SUMMARY.md
tsconfig.json
vercel.json
```

## API surface

**Python serverless functions** (`api/*.py` → Vercel functions):

```
/api/database (helper, not an HTTP route in code)
/api
/api/models (helper, not an HTTP route in code)
/api/rate_limiter
/api/seed
```
**Next.js Route Handlers** (`src/app/**/route.ts`):

```
/api/stats
```

## 🛠 Troubleshooting

| Issue | Fix |
|-------|-----|
| `'next' is not recognized` | You skipped step 2 — run `npm install`. |
| `Module not found` errors | Run `npm install` again, then delete `.next/` and retry. |
| Port 3000 already in use | `npx kill-port 3000`, or run with `PORT=3001 npm run dev`. |
| Live URL returns 500 on a real action | Env vars not set on Vercel. Project → Settings → Environment Variables → add the keys from the table above, then redeploy. |
| Data disappears between requests on the live URL | Expected — SQLite is ephemeral on serverless. Move to Postgres (see *Going to production*). |
| `/api/*` returns 404 in `npm run dev` | Python routes only run under `vercel dev`. Switch the dev command and try again. |

## For AI agents reading this repo

- **Stack:** Next.js 14 frontend + Python serverless (FastAPI / handler functions)
- **Run locally:** `npm install && npm run dev` (port 3000) — use `vercel dev` to also emulate Python serverless functions
- **Backend lives at:** `api/`
- **Backend runs as:** Vercel Python runtime — each `api/*.py` is a stateless function
- **No long-running server processes** — every request hits a fresh function instance.
- **Storage:** SQLite
- **Required env vars:** `CI`, `CORS_ORIGINS`, `DATABASE_URL`, `DEMO_KEY`

## License

MIT — generated autonomously by [MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev).
