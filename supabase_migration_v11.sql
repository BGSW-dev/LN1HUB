alter table public.profiles
  add column if not exists socials jsonb not null default '{}'::jsonb;

alter table public.profiles drop constraint if exists profiles_socials_object;
alter table public.profiles
  add constraint profiles_socials_object
  check (jsonb_typeof(socials) = 'object');

comment on column public.profiles.socials is 'Social links: { twitch, youtube, bilibili, discord }';
