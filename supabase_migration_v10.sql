create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  excerpt jsonb not null default '{}'::jsonb,
  body jsonb not null default '{}'::jsonb,
  category text not null check (category in ('records', 'strategies', 'events', 'files', 'mods')),
  image_url text,
  extra_images jsonb not null default '[]'::jsonb,
  file_id uuid references public.kb_files (id) on delete set null,
  links jsonb not null default '[]'::jsonb,
  published_at date not null default current_date,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null
);

alter table public.news enable row level security;

drop policy if exists news_read_all on public.news;
drop policy if exists news_admin_insert on public.news;
drop policy if exists news_admin_update on public.news;
drop policy if exists news_admin_delete on public.news;

create policy news_read_all
on public.news
for select
to anon, authenticated
using (true);

create policy news_admin_insert
on public.news
for insert
to authenticated
with check (public.ln_is_admin());

create policy news_admin_update
on public.news
for update
to authenticated
using (public.ln_is_admin())
with check (public.ln_is_admin());

create policy news_admin_delete
on public.news
for delete
to authenticated
using (public.ln_is_admin());

grant select on public.news to anon, authenticated;
grant insert, update, delete on public.news to authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('news-images', 'news-images', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists news_images_read on storage.objects;
drop policy if exists news_images_insert on storage.objects;
drop policy if exists news_images_update on storage.objects;
drop policy if exists news_images_delete on storage.objects;

create policy news_images_read
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'news-images');

create policy news_images_insert
on storage.objects
for insert
to authenticated
with check (bucket_id = 'news-images' and public.ln_is_admin());

create policy news_images_update
on storage.objects
for update
to authenticated
using (bucket_id = 'news-images' and public.ln_is_admin())
with check (bucket_id = 'news-images' and public.ln_is_admin());

create policy news_images_delete
on storage.objects
for delete
to authenticated
using (bucket_id = 'news-images' and public.ln_is_admin());
