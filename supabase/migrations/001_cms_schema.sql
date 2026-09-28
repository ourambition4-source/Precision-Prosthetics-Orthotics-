-- PRECIZON CMS PostgreSQL schema
-- Run this in the Supabase SQL editor (Supabase uses PostgreSQL).

create extension if not exists pgcrypto;

create table if not exists public.cms_documents (
  id text primary key,
  entity_type text not null check (entity_type in (
    'product', 'service', 'resource', 'testimonial',
    'consultation', 'media', 'site_settings'
  )),
  slug text,
  status text not null default 'draft' check (status in (
    'draft', 'published', 'archived', 'pending', 'rejected'
  )),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null
);

create unique index if not exists cms_documents_type_slug_idx
  on public.cms_documents (entity_type, slug)
  where slug is not null;
create index if not exists cms_documents_type_status_idx
  on public.cms_documents (entity_type, status);
create index if not exists cms_documents_updated_at_idx
  on public.cms_documents (updated_at desc);

create or replace function public.cms_documents_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cms_documents_updated_at on public.cms_documents;
create trigger cms_documents_updated_at
before update on public.cms_documents
for each row execute function public.cms_documents_set_updated_at();

alter table public.cms_documents enable row level security;

-- Published content is readable by the public website.
drop policy if exists "public can read published CMS content" on public.cms_documents;
create policy "public can read published CMS content"
on public.cms_documents for select
to anon, authenticated
using (status = 'published');

-- Signed-in CMS administrators/editors can manage all content.
-- Restrict production writes further with a user_metadata role of admin/editor.
drop policy if exists "CMS staff can manage content" on public.cms_documents;
create policy "CMS staff can manage content"
on public.cms_documents for all
to authenticated
using (
  (auth.jwt() -> 'user_metadata' ->> 'role') in ('admin', 'editor')
  or (auth.jwt() ->> 'email') = 'admin@precisionprosthetics.in'
)
with check (
  (auth.jwt() -> 'user_metadata' ->> 'role') in ('admin', 'editor')
  or (auth.jwt() ->> 'email') = 'admin@precisionprosthetics.in'
);

-- Keep the browser-facing client safe: the service-role key must never be put in Vite variables.
comment on table public.cms_documents is
  'PRECIZON CMS content. Store the matching TypeScript entity in data; use entity_type for filtering.';

