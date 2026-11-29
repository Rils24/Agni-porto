-- Skema database Supabase untuk Website Portofolio Agni I'lmi Anaya
-- Jalankan file ini di Supabase SQL Editor untuk membuat tabel, RLS, dan data awal.

create extension if not exists pgcrypto;

-- 1. Profil utama (satu baris)
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  headline text not null,
  summary text,
  email text,
  phone text,
  linkedin_url text,
  location text,
  photo_url text,
  cv_url text
);

-- 2. Pengalaman kerja
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  location text,
  role text not null,
  start_date date not null,
  end_date date,
  description text,
  sort_order int default 0
);

-- 3. Keahlian
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text check (category in ('data', 'design', 'tools', 'soft')),
  sort_order int default 0
);

-- 4. Pendidikan dan pelatihan
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  type text check (type in ('formal', 'training')),
  institution text not null,
  title text not null,
  start_date date,
  end_date date,
  gpa text,
  sort_order int default 0
);

-- 5. Proyek
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  tech_stack text[],
  image_url text,
  live_url text,
  repo_url text,
  is_published boolean default true,
  sort_order int default 0
);

-- 6. Pesan dari formulir kontak
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Row Level Security (RLS)
alter table public.profile enable row level security;
alter table public.experiences enable row level security;
alter table public.skills enable row level security;
alter table public.education enable row level security;
alter table public.projects enable row level security;
alter table public.messages enable row level security;

-- Kebijakan baca publik (anon & authenticated)
create policy "Public read profile" on public.profile for select using (true);
create policy "Public read experiences" on public.experiences for select using (true);
create policy "Public read skills" on public.skills for select using (true);
create policy "Public read education" on public.education for select using (true);
create policy "Public read published projects" on public.projects for select using (is_published = true);

-- Kebijakan tulis pesan publik (pengunjung hanya bisa insert, tidak bisa membaca pesan)
create policy "Public insert messages" on public.messages for insert with check (true);

-- Kebijakan kelola konten hanya untuk pemilik yang login (sesuaikan email pemilik di sini)
-- create policy "Owner manage projects" on public.projects for all
--   using (auth.jwt() ->> 'email' = 'email-pemilik@domain.com');

-- Seed data awal dari CV Agni I'lmi Anaya
insert into public.profile (full_name, headline, summary, email, linkedin_url, location, photo_url, cv_url)
select
  'Agni I''lmi Anaya',
  'Data Analyst dan UI/UX Designer',
  'Lulusan S1 Sistem Informasi UIN Imam Bonjol Padang dengan IPK 3,74. Berpengalaman mengolah 6.323 transaksi penjualan menggunakan Python, membangun visualisasi di Matplotlib dan Looker Studio, serta merancang antarmuka web di Figma.',
  'agniilmi1712@gmail.com',
  'https://www.linkedin.com/in/agniilmianaya',
  'Padang, Sumatera Barat',
  '/media/agni-profile.jpg',
  '/cv/CV-Agni-Ilmi-Anaya.pdf'
where not exists (select 1 from public.profile);

-- Perbarui email, LinkedIn, dan lokasi bila baris profile sudah dibuat sebelumnya
update public.profile
set
  email = coalesce(email, 'agniilmi1712@gmail.com'),
  linkedin_url = coalesce(linkedin_url, 'https://www.linkedin.com/in/agniilmianaya'),
  location = 'Padang, Sumatera Barat';

insert into public.experiences (company, location, role, start_date, end_date, description, sort_order)
select * from (values
  ('Time Language Centre', 'Padang', 'UI/UX Designer (Project Team)', '2025-09-01'::date, '2025-12-31'::date, 'Merancang alur pendaftaran kursus, wireframe, dan purwarupa antarmuka situs web bersama tim proyek menggunakan Figma.', 1),
  ('BBLSDM Komdigi Medan', 'Medan', 'Magang', '2025-01-01'::date, '2025-03-31'::date, 'Membantu perancangan antarmuka sistem pendaftaran magang serta mendukung dokumentasi dan pengelolaan data kegiatan pelatihan.', 2)
) as v(company, location, role, start_date, end_date, description, sort_order)
where not exists (select 1 from public.experiences);

insert into public.skills (name, category, sort_order)
select * from (values
  ('Python', 'data', 1),
  ('SQL', 'data', 2),
  ('Data Cleaning', 'data', 3),
  ('Data Visualization', 'data', 4),
  ('Matplotlib', 'data', 5),
  ('Looker Studio', 'data', 6),
  ('Microsoft Excel', 'data', 7),
  ('Data Analysis', 'data', 8),
  ('Figma', 'design', 9),
  ('Canva', 'design', 10),
  ('UI/UX Design', 'design', 11),
  ('Microsoft Word', 'tools', 12),
  ('Microsoft PowerPoint', 'tools', 13),
  ('Visual Studio Code', 'tools', 14),
  ('Google Sheets', 'tools', 15),
  ('Problem Solving', 'soft', 16),
  ('Adaptabilitas', 'soft', 17),
  ('Learning Agility', 'soft', 18),
  ('Kerja Mandiri dan Kolaborasi Tim', 'soft', 19)
) as v(name, category, sort_order)
where not exists (select 1 from public.skills);

insert into public.education (type, institution, title, start_date, end_date, gpa, sort_order)
select * from (values
  ('formal', 'UIN Imam Bonjol Padang', 'S1 Sistem Informasi', '2022-08-01'::date, '2026-07-31'::date, '3,74', 1),
  ('training', 'Syntaxnesia', 'Pelatihan Data Analyst', '2025-04-01'::date, '2025-06-30'::date, null, 2),
  ('training', 'Growia', 'Pelatihan Data Analyst', '2025-06-01'::date, '2025-08-31'::date, null, 3),
  ('training', 'Myskill', 'Backend in Website Development', '2025-07-01'::date, '2025-09-30'::date, null, 4)
) as v(type, institution, title, start_date, end_date, gpa, sort_order)
where not exists (select 1 from public.education);

insert into public.projects (title, description, tech_stack, image_url, is_published, sort_order)
select * from (values
  (
    'Analisis 6.323 Transaksi Penjualan',
    'Pembersihan data mentah, identifikasi pola pembelian, dan penyusunan grafik kinerja produk menggunakan Python, Matplotlib, SQL, dan dasbor Looker Studio.',
    array['Python', 'SQL', 'Matplotlib', 'Looker Studio'],
    '/media/project-sales-analytics.jpg',
    true,
    1
  ),
  (
    'Desain UI/UX Time Language Centre',
    'Pemetaan alur pengguna, perancangan wireframe, hingga purwarupa interaktif antarmuka pendaftaran kursus bahasa di Padang menggunakan Figma.',
    array['Figma', 'UI/UX Design', 'Prototyping'],
    '/media/project-time-language.jpg',
    true,
    2
  ),
  (
    'Website Pendaftaran Magang BBLSDM Komdigi',
    'Perancangan struktur informasi, alur formulir pendaftaran peserta, dan tata letak antarmuka responsif selama periode magang di BBLSDM Komdigi Medan.',
    array['Figma', 'UI/UX Design', 'Web Layout'],
    '/media/project-komdigi-intern.jpg',
    true,
    3
  )
) as v(title, description, tech_stack, image_url, is_published, sort_order)
where not exists (select 1 from public.projects);

