create table if not exists public.guides (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  category text not null check (category in ('full_game', 'il', 'other')),
  level text check (level in ('The Prison', 'The Lair', 'The Kitchen', 'The Guest Hall', 'The Lady''s Quarters')),
  video_url text,
  image_url text,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null,
  constraint guides_il_level check (category <> 'il' or level is not null)
);

alter table public.guides enable row level security;

drop policy if exists guides_read_all on public.guides;
drop policy if exists guides_admin_insert on public.guides;
drop policy if exists guides_admin_update on public.guides;
drop policy if exists guides_admin_delete on public.guides;

create policy guides_read_all
on public.guides
for select
to anon, authenticated
using (true);

create policy guides_admin_insert
on public.guides
for insert
to authenticated
with check (public.ln_is_admin());

create policy guides_admin_update
on public.guides
for update
to authenticated
using (public.ln_is_admin())
with check (public.ln_is_admin());

create policy guides_admin_delete
on public.guides
for delete
to authenticated
using (public.ln_is_admin());

grant select on public.guides to anon, authenticated;
grant insert, update, delete on public.guides to authenticated;
