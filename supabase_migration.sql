-- LN1HUB profile customization and moderation schema
-- Apply once in Supabase SQL Editor, then reload the site.

alter table public.profiles
  add column if not exists title text,
  add column if not exists country_code varchar(2),
  add column if not exists name_color varchar(7),
  add column if not exists username_color varchar(7),
  add column if not exists card_style text not null default 'default',
  add column if not exists banner_gradient jsonb,
  add column if not exists display_font text not null default 'oswald',
  add column if not exists sticker_1 text,
  add column if not exists sticker_2 text,
  add column if not exists profile_animation text not null default 'none',
  add column if not exists particle_effect text not null default 'none';

create or replace function public.ln_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select lower(coalesce(p.role, '')) = 'admin'
        or lower(coalesce(p.badges::text, '[]')) like '%"admin"%'
    from public.profiles p
    where p.id = auth.uid()
  ), false);
$$;

create or replace function public.ln_profile_locked_fields_unchanged(target_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select p.role is not distinct from old.role
       and p.badges is not distinct from old.badges
       and p.title is not distinct from old.title
    from public.profiles p
    join public.profiles old on old.id = p.id
    where p.id = target_id
  ), false);
$$;

alter table public.profiles enable row level security;

-- Restrictive policies remain enforced even if an older permissive policy exists.
drop policy if exists ln_profiles_public_select on public.profiles;
create policy ln_profiles_public_select
on public.profiles
as restrictive
for select
to anon, authenticated
using (true);

drop policy if exists ln_profiles_safe_insert on public.profiles;
create policy ln_profiles_safe_insert
on public.profiles
as restrictive
for insert
to authenticated
with check (
  auth.uid() = id
  and lower(coalesce(role, 'user')) = 'user'
  and lower(coalesce(badges::text, '[]')) not like '%"admin"%'
);

drop policy if exists ln_profiles_safe_update on public.profiles;
create policy ln_profiles_safe_update
on public.profiles
as restrictive
for update
to authenticated
using (
  (auth.uid() = id and public.ln_profile_locked_fields_unchanged(id))
  or public.ln_is_admin()
)
with check (
  (auth.uid() = id and public.ln_profile_locked_fields_unchanged(id))
  or public.ln_is_admin()
);

drop policy if exists ln_profiles_admin_delete on public.profiles;
create policy ln_profiles_admin_delete
on public.profiles
as restrictive
for delete
to authenticated
using (public.ln_is_admin());

comment on column public.profiles.title is 'Admin-granted player title';
comment on column public.profiles.country_code is 'Two-letter ISO country code used for profile flags';
