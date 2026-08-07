# NyayaMitra — Your AI Legal Companion in Telugu

A Telugu-first AI legal guidance platform concept, built with Next.js 15,
TypeScript, Tailwind CSS, and Framer Motion. NyayaMitra helps Telugu
speakers understand their legal rights through voice and text — it is an
**AI legal guidance platform, not a legal advice website or a law firm.**

## Design system

- **Palette** — parchment/ivory (palm-leaf manuscript paper) in light mode,
  deep indigo night in dark mode, with a marigold/turmeric accent and a
  terracotta "wax seal" red used for official/verified content.
- **Type** — Fraunces (display), Manrope (UI/body), Noto Sans Telugu
  (Telugu copy).
- **Signature motifs** — a stitched-thread divider (`.stitch-divider`)
  evoking bound palm-leaf legal records, and a wax-seal roundel
  (`.seal-mark`) used to mark official/verified blocks.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/                    Next.js App Router pages
  page.tsx              Landing page
  ai-assistant/          Chat + voice assistant
  upload/                Document upload & OCR-style preview
  dashboard/              Case readiness dashboard
  government-services/    Government office directory
  about/                  Mission, vision, responsible AI, disclaimer
components/
  ui/                    Reusable primitives (Button, Card, Badge, ...)
  landing/               Landing page sections
  chat/                  Chat window, sidebar, voice widget
  upload/                Upload zone, document preview
  dashboard/             Case card, timeline, overview stats
  government/            Service card
lib/
  dummy-data.ts          All mock/demo data (conversations, cases, services)
  gemma.ts               Placeholder Gemma API integration layer
  utils.ts                Shared class-name helper
types/                   Shared TypeScript types
```

## Connecting a real Gemma backend

All model calls are isolated in `lib/gemma.ts` (`askGemma` / `streamGemma`).
Replace the mock bodies with real requests to your deployed Gemma endpoint
— no other file needs to change.

## Connecting Supabase

`@supabase/supabase-js` is included as a dependency. Add a
`lib/supabase.ts` client using `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY` environment variables, then swap the mock
arrays in `lib/dummy-data.ts` for live queries.

## Notes

- All content in this build uses dummy/demo data so every page is fully
  interactive out of the box.
- Every page supports Telugu (default) and English via the language
  selector in the navbar, plus light/dark mode.
