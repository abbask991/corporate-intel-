# Corporate Intelligence

Standalone **Corporate Intelligence** product — brand reputation, crisis radar,
response center, Google reviews, product survey, complaints, competitor
monitoring, fraud/fake-page detection, corporate risk index, and an executive
brand report.

Extracted from the Rasad platform. It keeps the shared intelligence engine
(Facebook analysis, reputation / risk / emotion / network engines, entity
resolution, news, X, AI) that the corporate features are built on, but exposes
**only** the corporate + auth/tenancy surface.

## Structure
- `backend/` — FastAPI. Entry: `app.main:app`. Exposes `/api/corporate/*`,
  `/api/orgs/*`, `/api/entitlements/*`, `/api/workspace/*`.
- `rasd/` — Next.js 14 app. Corporate-only sidebar; home redirects to
  `/monitor/corporate`.

## Run locally
```bash
# backend
cd backend && python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# frontend
cd rasd && npm install && npm run dev
```

## Environment (backend)
`SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `ANTHROPIC_API_KEY`, `APIFY_TOKEN`,
`SERPAPI_KEY`, `GOOGLE_PLACES_KEY`, `TWITTERAPI_IO_KEY`, `REDIS_URL` (optional),
`CORS_ORIGINS`.

Frontend: `NEXT_PUBLIC_API_BASE` (the backend URL), `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Notes
- The backend still contains shared-engine service modules the corporate layer
  imports; unrelated political/media modules are unused here and can be pruned
  in a later pass (or refactored into a shared package).
