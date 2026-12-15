-- LN1HUB migration v11: social links on player profiles
--
-- Добавляет profiles.socials — объект вида:
--   { "twitch":   "https://twitch.tv/nick",
--     "youtube":  "https://www.youtube.com/@nick",
--     "bilibili": "https://space.bilibili.com/12345",
--     "discord":  "nick" }
--
-- Значения пишет сам игрок (только свою строку) или администратор —
-- это уже покрыто политикой profiles_update_own_or_admin,
-- отдельные RLS-политики для колонки не нужны.
--
-- Применение: Supabase Dashboard → SQL Editor → выполнить целиком.
-- Идемпотентно: можно выполнять повторно.

alter table public.profiles
  add column if not exists socials jsonb not null default '{}'::jsonb;

alter table public.profiles drop constraint if exists profiles_socials_object;
alter table public.profiles
  add constraint profiles_socials_object
  check (jsonb_typeof(socials) = 'object');

comment on column public.profiles.socials is 'Social links: { twitch, youtube, bilibili, discord }';
