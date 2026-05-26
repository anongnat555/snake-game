# GlowUp Assistant

Mobile-first Next.js TypeScript app for mock beauty and fashion analysis.

## Features

- Home page with product explanation and CTA
- Face and full-body photo upload flow
- Mock AI result page with face shape, body shape, style, haircut, colors, and affiliate product cards
- Visual try-on preview for suggested makeup, haircut, outfit, and complete look
- Layered AI image-edit prompts for hairstyle, makeup, outfit, and final combined render
- Saved plans stored locally in the browser
- Supabase-ready helpers for auth, database rows, and image storage

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Supabase setup

Copy `.env.example` to `.env.local` and add:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Suggested table:

```sql
create table glowup_plans (
  id uuid primary key,
  user_id uuid not null,
  title text not null,
  analysis jsonb not null,
  face_image_path text,
  body_image_path text,
  created_at timestamptz default now()
);
```

Suggested storage bucket: `glowup-uploads`.
