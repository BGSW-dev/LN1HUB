create table if not exists public.kb_files (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  description jsonb not null default '{}'::jsonb,
  category text not null check (category in ('splits', 'autosplitters', 'trainers', 'mods', 'other')),
  file_path text not null,
  file_name text not null,
  file_size bigint not null default 0,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null
);

alter table public.kb_files enable row level security;

drop policy if exists kb_files_read_all on public.kb_files;
drop policy if exists kb_files_admin_insert on public.kb_files;
drop policy if exists kb_files_admin_update on public.kb_files;
drop policy if exists kb_files_admin_delete on public.kb_files;

create policy kb_files_read_all
on public.kb_files
for select
to anon, authenticated
using (true);

create policy kb_files_admin_insert
on public.kb_files
for insert
to authenticated
with check (public.ln_is_admin());

create policy kb_files_admin_update
on public.kb_files
for update
to authenticated
using (public.ln_is_admin())
with check (public.ln_is_admin());

create policy kb_files_admin_delete
on public.kb_files
for delete
to authenticated
using (public.ln_is_admin());

grant select on public.kb_files to anon, authenticated;
grant insert, update, delete on public.kb_files to authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('kb-files', 'kb-files', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists kb_files_storage_read on storage.objects;
drop policy if exists kb_files_storage_insert on storage.objects;
drop policy if exists kb_files_storage_update on storage.objects;
drop policy if exists kb_files_storage_delete on storage.objects;

create policy kb_files_storage_read
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'kb-files');

create policy kb_files_storage_insert
on storage.objects
for insert
to authenticated
with check (bucket_id = 'kb-files' and public.ln_is_admin());

create policy kb_files_storage_update
on storage.objects
for update
to authenticated
using (bucket_id = 'kb-files' and public.ln_is_admin())
with check (bucket_id = 'kb-files' and public.ln_is_admin());

create policy kb_files_storage_delete
on storage.objects
for delete
to authenticated
using (bucket_id = 'kb-files' and public.ln_is_admin());
