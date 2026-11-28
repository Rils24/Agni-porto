# Agni-porto

Website portofolio **Agni I'lmi Anaya** — Data Analyst & UI/UX Designer (S1 Sistem Informasi UIN Imam Bonjol Padang).

## Stack

- **Frontend:** Vite + React 19 + TypeScript
- **Animasi & Ikon:** Framer Motion + Lucide React + ikon perangkat SVG
- **Backend & Database:** Supabase (PostgreSQL + Row Level Security)
- **Hosting:** Vercel

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
# Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di .env.local
npm run dev
```

## Setup Database Supabase

Jalankan isi [supabase/schema.sql](supabase/schema.sql) di **Supabase SQL Editor** untuk membuat 6 tabel (`profile`, `experiences`, `skills`, `education`, `projects`, `messages`), mengaktifkan RLS, dan mengisi data awal.

## Deploy ke Vercel

1. Hubungkan repository ini di Vercel (Framework Preset: **Vite**).
2. Tambahkan Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Deploy — file `vercel.json` sudah menyiapkan rewrite SPA otomatis.

