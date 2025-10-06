# TRiPYpro — Starter (Next.js + Supabase + OpenAI)
Minimal starter for TRiPYpro: App Router (Next.js 14), Supabase Auth+DB, and AI endpoints (assistant + itinerary generator).
Use this repo with Codex + GitHub to build iteratively.

## Quick Start
1) **Install deps**
```bash
pnpm i   # or: npm i / yarn
```

2) **Create .env.local** (copy from .env.example) and set the keys:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY` (optional: if missing, API returns stub data)

3) **Supabase DB**
- Create a new Supabase project.
- In the SQL editor, run files in `supabase/sql/` in order:
  - `schema.sql`
  - `policies.sql`
  - optional: seed your venues manually or via Admin UI.

4) **Dev**
```bash
pnpm dev  # http://localhost:3000
```

## Structure
- `/app` — routes and pages (App Router)
- `/app/api/ai/*` — AI endpoints (assistant + itinerary)
- `/lib` — Supabase client (server/client) + AI prompts
- `/components` — shared UI
- `/supabase/sql` — schema + RLS policies
- `/styles` — Tailwind CSS
- `/scripts` — utility scripts

## Notes
- If `OPENAI_API_KEY` is not set, the itinerary endpoint returns a deterministic mock for demo purposes.
- You can replace OpenAI with any provider; just adjust `/lib/ai/prompts.ts` and api routes.

Enjoy! — TRiPY
