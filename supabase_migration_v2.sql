-- LN1HUB migration v2: RLS fix, protected admin fields, profile bootstrap
--
-- Зачем: в supabase_migration.sql функция ln_profile_locked_fields_unchanged()
-- сравнивала строку саму с собой (два алиаса одной таблицы), поэтому любой
-- авторизованный пользователь мог изменить себе role/badges/title через
-- прямой запрос к PostgREST. Кроме того, все политики были RESTRICTIVE и
-- зависели от неизвестных старых permissive-политик.
--
-- Что делает этот файл:
--   1. Гарантирует наличие всех колонок profiles (идемпотентно).
--   2. Исправляет ln_is_admin() (фиксированный search_path, явные grants).
--   3. Заменяет сломанную проверку защищённых полей триггером BEFORE UPDATE.
--   4. Пересоздаёт политики как permissive (публичное чтение, запись только
--      своей строки, удаление только админом).
--   5. Добавляет триггер создания профиля при регистрации через Discord
--      и разовый backfill для уже существующих пользователей.
--
-- Применение: Supabase Dashboard → SQL Editor → выполнить целиком.
-- Идемпотентно: можно выполнять повторно.
-- После применения прогнать supabase_checks.sql.

-- ---------------------------------------------------------------------------
-- 1. Схема: базовая таблица и все колонки, которые использует frontend
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists username text,
  add column if not exists display_name text,
  add column if not exists bio text,
  add column if not exists src_name text,
  add column if not exists role text not null default 'user',
  add column if not exists badges jsonb not null default '[]'::jsonb,
  add column if not exists accent text,
  add column if not exists banner_preset text not null default 'dark',
  add column if not exists banner_url text,
  add column if not exists avatar_url text,
  add column if not exists frame text not null default 'none',
  add column if not exists show_records boolean not null default true,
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

create unique index if not exists profiles_username_key on public.profiles (username);

-- ---------------------------------------------------------------------------
-- 2. Проверка прав администратора
-- ---------------------------------------------------------------------------

create or replace function public.ln_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select lower(coalesce(p.role, '')) = 'admin'
        or lower(coalesce(p.badges::text, '[]')) like '%"admin"%'
    from public.profiles p
    where p.id = auth.uid()
  ), false);
$$;

revoke all on function public.ln_is_admin() from public;
grant execute on function public.ln_is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- 3. Защита полей role/badges/title триггером
--    Срабатывает на реальных OLD/NEW — в отличие от сломанной функции.
--    auth.uid() is null → запрос от service role / SQL Editor, пропускаем.
-- ---------------------------------------------------------------------------

create or replace function public.ln_profiles_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is not null
     and not public.ln_is_admin()
     and (new.role is distinct from old.role
          or new.badges is distinct from old.badges
          or new.title is distinct from old.title) then
    raise exception 'Protected profile fields can only be changed by an admin'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists ln_profiles_guard on public.profiles;
create trigger ln_profiles_guard
  before update on public.profiles
  for each row execute function public.ln_profiles_guard();

-- Старая функция удаляется ниже, после политик, которые на неё ссылаются.

-- ---------------------------------------------------------------------------
-- 4. RLS: permissive-политики вместо restrictive
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;

-- Убираем политики из v1 (restrictive) и возможные старые варианты.
drop policy if exists ln_profiles_public_select on public.profiles;
drop policy if exists ln_profiles_safe_insert on public.profiles;
drop policy if exists ln_profiles_safe_update on public.profiles;
drop policy if exists ln_profiles_admin_delete on public.profiles;
drop policy if exists profiles_read_all on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own_or_admin on public.profiles;
drop policy if exists profiles_delete_admin on public.profiles;

-- Теперь старую функцию ничто не использует — удаляем её.
drop function if exists public.ln_profile_locked_fields_unchanged(uuid);

-- Чтение профилей публичное (профили — публичные страницы сайта).
create policy profiles_read_all
on public.profiles
for select
to anon, authenticated
using (true);

-- Создать можно только свой профиль, без повышенных прав.
create policy profiles_insert_own
on public.profiles
for insert
to authenticated
with check (
  auth.uid() = id
  and lower(coalesce(role, 'user')) = 'user'
  and lower(coalesce(badges::text, '[]')) not like '%"admin"%'
  and coalesce(title, '') = ''
);

-- Менять можно свою строку; админ — любую.
-- Защита role/badges/title при обновлении — в триггере ln_profiles_guard.
create policy profiles_update_own_or_admin
on public.profiles
for update
to authenticated
using (auth.uid() = id or public.ln_is_admin())
with check (auth.uid() = id or public.ln_is_admin());

-- Удалять профили может только админ.
create policy profiles_delete_admin
on public.profiles
for delete
to authenticated
using (public.ln_is_admin());

grant select on public.profiles to anon, authenticated;
grant insert, update, delete on public.profiles to authenticated;

-- ---------------------------------------------------------------------------
-- 5. Автосоздание профиля при регистрации через Discord OAuth
-- ---------------------------------------------------------------------------

create or replace function public.ln_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  base text;
  uname text;
  n int := 0;
begin
  base := lower(regexp_replace(
    coalesce(new.raw_user_meta_data->>'preferred_username',
             new.raw_user_meta_data->>'full_name',
             new.raw_user_meta_data->>'name', 'user'),
    '[^a-z0-9_.-]+', '', 'g'));
  base := left(base, 20);
  if length(base) < 3 then
    base := 'user_' || substr(new.id::text, 1, 6);
  end if;

  uname := base;
  while exists (select 1 from public.profiles where username = uname) loop
    n := n + 1;
    uname := left(base, 20) || '_' || n;
  end loop;

  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    uname,
    left(coalesce(new.raw_user_meta_data->>'full_name',
                  new.raw_user_meta_data->>'name', uname), 40),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke all on function public.ln_handle_new_user() from public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.ln_handle_new_user();

-- Разовый backfill: профили для уже зарегистрированных пользователей.
insert into public.profiles (id, username, display_name, avatar_url)
select
  u.id,
  'user_' || substr(u.id::text, 1, 8),
  left(coalesce(u.raw_user_meta_data->>'full_name',
                u.raw_user_meta_data->>'name', 'user'), 40),
  u.raw_user_meta_data->>'avatar_url'
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null
on conflict (id) do nothing;
