create table if not exists public.terms (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  term text not null,
  alt jsonb not null default '{}'::jsonb,
  definition jsonb not null default '{}'::jsonb,
  body jsonb not null default '{}'::jsonb,
  items jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null
);

alter table public.terms enable row level security;

drop policy if exists terms_read_all on public.terms;
drop policy if exists terms_admin_insert on public.terms;
drop policy if exists terms_admin_update on public.terms;
drop policy if exists terms_admin_delete on public.terms;

create policy terms_read_all
on public.terms
for select
to anon, authenticated
using (true);

create policy terms_admin_insert
on public.terms
for insert
to authenticated
with check (public.ln_is_admin());

create policy terms_admin_update
on public.terms
for update
to authenticated
using (public.ln_is_admin())
with check (public.ln_is_admin());

create policy terms_admin_delete
on public.terms
for delete
to authenticated
using (public.ln_is_admin());

grant select on public.terms to anon, authenticated;
grant insert, update, delete on public.terms to authenticated;
