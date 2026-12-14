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

drop policy if exists hof_entries_admin_insert on public.hof_entries;
drop policy if exists hof_entries_admin_update on public.hof_entries;
drop policy if exists hof_entries_admin_delete on public.hof_entries;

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

drop policy if exists hof_images_insert on storage.objects;
drop policy if exists hof_images_update on storage.objects;
drop policy if exists hof_images_delete on storage.objects;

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

select username, role, badges,
  (lower(coalesce(role, '')) = 'admin' or lower(coalesce(badges::text, '')) like '%admin%') as is_admin
from public.profiles
order by created_at;
