create table if not exists public.site_config (
  id text primary key default 'main',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id text primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  role text not null,
  period text not null default '',
  context text not null default '',
  problematic text not null default '',
  missions jsonb not null default '[]'::jsonb,
  creative_reflection text not null default '',
  tools jsonb not null default '[]'::jsonb,
  results text not null default '',
  cover_url text not null default '',
  video_url text not null default '',
  gallery_urls jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  visible boolean not null default true,
  sort_order integer not null default 0,
  layout_variant text not null default 'editorial',
  updated_at timestamptz not null default now()
);

alter table public.site_config enable row level security;
alter table public.projects enable row level security;

create policy "Public read site_config"
  on public.site_config for select
  using (true);

create policy "Public read visible projects"
  on public.projects for select
  using (visible = true or auth.role() = 'authenticated');

create policy "Auth write site_config"
  on public.site_config for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Auth write projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "Public read portfolio-media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Auth upload portfolio-media"
  on storage.objects for insert
  with check (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

create policy "Auth update portfolio-media"
  on storage.objects for update
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

create policy "Auth delete portfolio-media"
  on storage.objects for delete
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');
