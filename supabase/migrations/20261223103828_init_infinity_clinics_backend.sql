-- Helper trigger function for updated_at (SECURITY INVOKER, pinned search_path)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- 1. Site configuration (single JSONB row replacing Cloudflare KV site_data)
create table if not exists public.site_config (
  id text primary key check (char_length(btrim(id)) between 1 and 64),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_config_updated_at on public.site_config;
create trigger trg_site_config_updated_at
  before update on public.site_config
  for each row execute function public.set_updated_at();

alter table public.site_config enable row level security;

revoke all on public.site_config from anon, authenticated;
grant select on public.site_config to anon, authenticated;
grant insert, update, delete on public.site_config to authenticated;

drop policy if exists "Public can read site_config" on public.site_config;
create policy "Public can read site_config"
  on public.site_config
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin can insert site_config" on public.site_config;
create policy "Admin can insert site_config"
  on public.site_config
  for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admin can update site_config" on public.site_config;
create policy "Admin can update site_config"
  on public.site_config
  for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admin can delete site_config" on public.site_config;
create policy "Admin can delete site_config"
  on public.site_config
  for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

insert into public.site_config (id, data)
values ('default', '{}'::jsonb)
on conflict (id) do nothing;

-- 2. Patient appointments (public INSERT only; admin-only SELECT/UPDATE/DELETE)
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null check (char_length(btrim(patient_name)) between 1 and 120),
  phone text not null check (char_length(btrim(phone)) between 6 and 30),
  service text not null check (char_length(btrim(service)) between 1 and 160),
  preferred_date text check (preferred_date is null or char_length(preferred_date) <= 40),
  time_slot text check (time_slot is null or char_length(time_slot) <= 80),
  notes text check (notes is null or char_length(notes) <= 1000),
  status text not null default 'new' check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists idx_appointments_created_at
  on public.appointments (created_at desc);

alter table public.appointments enable row level security;

revoke all on public.appointments from anon, authenticated;
grant insert on public.appointments to anon, authenticated;
grant select, update, delete on public.appointments to authenticated;

drop policy if exists "Public can submit appointment requests" on public.appointments;
create policy "Public can submit appointment requests"
  on public.appointments
  for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "Admin can read appointments" on public.appointments;
create policy "Admin can read appointments"
  on public.appointments
  for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admin can update appointments" on public.appointments;
create policy "Admin can update appointments"
  on public.appointments
  for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admin can delete appointments" on public.appointments;
create policy "Admin can delete appointments"
  on public.appointments
  for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- 3. Uploaded media/file metadata index (bytes live in Storage bucket clinic-media)
create table if not exists public.media_files (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 160),
  file_path text not null unique,
  public_url text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 10485760),
  category text not null default 'image' check (category in ('image', 'document')),
  created_at timestamptz not null default now()
);

create index if not exists idx_media_files_created_at
  on public.media_files (created_at desc);

alter table public.media_files enable row level security;

revoke all on public.media_files from anon, authenticated;
grant select on public.media_files to anon, authenticated;
grant insert, update, delete on public.media_files to authenticated;

drop policy if exists "Public can read media_files" on public.media_files;
create policy "Public can read media_files"
  on public.media_files
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin can insert media_files" on public.media_files;
create policy "Admin can insert media_files"
  on public.media_files
  for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admin can update media_files" on public.media_files;
create policy "Admin can update media_files"
  on public.media_files
  for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admin can delete media_files" on public.media_files;
create policy "Admin can delete media_files"
  on public.media_files
  for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- 4. Storage bucket for clinic images and small files (PDF / TXT up to 10 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'clinic-media',
  'clinic-media',
  true,
  10485760,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf',
    'text/plain'
  ]
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view clinic media" on storage.objects;
create policy "Public can view clinic media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'clinic-media');

drop policy if exists "Admin can upload clinic media" on storage.objects;
create policy "Admin can upload clinic media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'clinic-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Admin can update clinic media" on storage.objects;
create policy "Admin can update clinic media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'clinic-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'clinic-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Admin can delete clinic media" on storage.objects;
create policy "Admin can delete clinic media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'clinic-media'
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
