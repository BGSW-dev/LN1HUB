alter table public.terms
  add column if not exists image_url text;

insert into storage.buckets (id, name, public, file_size_limit)
values ('term-images', 'term-images', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists term_images_read on storage.objects;
drop policy if exists term_images_insert on storage.objects;
drop policy if exists term_images_update on storage.objects;
drop policy if exists term_images_delete on storage.objects;

create policy term_images_read
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'term-images');

create policy term_images_insert
on storage.objects
for insert
to authenticated
with check (bucket_id = 'term-images' and public.ln_is_admin());

create policy term_images_update
on storage.objects
for update
to authenticated
using (bucket_id = 'term-images' and public.ln_is_admin())
with check (bucket_id = 'term-images' and public.ln_is_admin());

create policy term_images_delete
on storage.objects
for delete
to authenticated
using (bucket_id = 'term-images' and public.ln_is_admin());
