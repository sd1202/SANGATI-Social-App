# SANGATI - You Belong Somewhere

React + TypeScript + Vite + Tailwind CSS + React Router + Lucide + Supabase.
Brand: **Premium White + Blue**. The approved logo is the white abstract S on a Royal Blue to Sky Blue rounded square.

## Status (honest)
Built and verified: project scaffold, design tokens, brand assets, UI primitives, landing, signup, login, password reset flows, protected routes, responsive app shell.
Database layer written and tested locally: 12 migrations (schema, RLS, storage policies, functions), 87 authorization tests passing on PostgreSQL 16 (`npm run test:db`, needs a local Postgres). **Not built yet**: the app screens for profiles, feed, discovery, connections, messaging, communities, activities, notifications and settings. See `docs/DATABASE.md`, `docs/THREAT_MODEL.md`, `docs/SUPABASE_SETUP.md`. See `docs/BUILD_STATUS.md` for evidence and what is NOT RUN.

## Setup
```bash
npm ci
cp .env.example .env.local   # fill in VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY
npm run typecheck && npm run lint && npm test && npm run build
npm run dev
```
Only the **publishable/anon** key belongs in the browser. The app refuses to start if it detects a `service_role` or `sb_secret_` key.

## Supabase Auth settings (required for signup/reset)
- Site URL: your production domain; Redirect URLs: `http://localhost:5173/**` and `https://<your-domain>/**`.
- Email confirmation can be on or off; the app handles both (no session until confirmed).

## Deploy (Vercel)
Framework Vite, build `npm run build`, output `dist`. `vercel.json` adds the SPA rewrite so nested routes survive refresh. Add the two `VITE_` variables in Vercel, then redeploy.

## Brand rules
Use only the files in `public/brand/`. Never redraw, recolour or restyle the S. Guide: `docs/brand/SANGATI-Brand-Guide.pdf`. Palette tokens live in `tailwind.config.js`; do not add other colours.
Regenerate assets: `python3 tools/brand_build.py` (needs `cairosvg`, `fonttools`, `pillow`, and `@fontsource/plus-jakarta-sans`).
