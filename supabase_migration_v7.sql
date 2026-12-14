create or replace function public.ln_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select lower(coalesce(p.role, '')) = 'admin'
        or lower(coalesce(p.badges::text, '')) like '%admin%'
    from public.profiles p
    where p.id = auth.uid()
  ), false);
$$;

revoke all on function public.ln_is_admin() from public;
grant execute on function public.ln_is_admin() to anon, authenticated;

create table if not exists public.hof_entries (
  id uuid primary key default gen_random_uuid(),
  year int not null check (year between 2010 and 2100),
  nickname text not null,
  real_name text,
  avatar_url text,
  image_url text not null,
  bio jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null
);

alter table public.hof_entries enable row level security;

drop policy if exists hof_entries_read_all on public.hof_entries;
drop policy if exists hof_entries_admin_insert on public.hof_entries;
drop policy if exists hof_entries_admin_update on public.hof_entries;
drop policy if exists hof_entries_admin_delete on public.hof_entries;

create policy hof_entries_read_all
on public.hof_entries
for select
to anon, authenticated
using (true);

create policy hof_entries_admin_insert
on public.hof_entries
for insert
to authenticated
with check (public.ln_is_admin());

create policy hof_entries_admin_update
on public.hof_entries
for update
to authenticated
using (public.ln_is_admin())
with check (public.ln_is_admin());

create policy hof_entries_admin_delete
on public.hof_entries
for delete
to authenticated
using (public.ln_is_admin());

grant select on public.hof_entries to anon, authenticated;
grant insert, update, delete on public.hof_entries to authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('hof-images', 'hof-images', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists hof_images_read on storage.objects;
drop policy if exists hof_images_insert on storage.objects;
drop policy if exists hof_images_update on storage.objects;
drop policy if exists hof_images_delete on storage.objects;

create policy hof_images_read
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'hof-images');

create policy hof_images_insert
on storage.objects
for insert
to authenticated
with check (bucket_id = 'hof-images' and public.ln_is_admin());

create policy hof_images_update
on storage.objects
for update
to authenticated
using (bucket_id = 'hof-images' and public.ln_is_admin())
with check (bucket_id = 'hof-images' and public.ln_is_admin());

create policy hof_images_delete
on storage.objects
for delete
to authenticated
using (bucket_id = 'hof-images' and public.ln_is_admin());
