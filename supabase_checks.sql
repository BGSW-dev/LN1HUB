-- LN1HUB: проверка RLS после применения supabase_migration_v2.sql
--
-- Как пользоваться: Supabase Dashboard → SQL Editor.
-- Блоки с BEGIN/ROLLBACK ничего не сохраняют — только проверяют.
-- Подставьте реальные UUID вместо <USER_UUID> (обычный пользователь)
-- и <ADMIN_UUID> (администратор). UUID можно посмотреть:
--   select id, username, role from public.profiles;

-- ---------------------------------------------------------------------------
-- 1. Какие политики реально существуют (включая старые, о которых мы не знаем)
-- ---------------------------------------------------------------------------
-- Ожидание: ровно 4 политики v2 (profiles_read_all, profiles_insert_own,
-- profiles_update_own_or_admin, profiles_delete_admin), все PERMISSIVE.
-- Если видны другие политики — их нужно удалить вручную:
--   drop policy if exists "<имя>" on public.profiles;
select policyname, cmd, permissive, roles, qual, with_check
from pg_policies
where schemaname = 'public' and tablename = 'profiles'
order by policyname;

-- RLS включён?
select relname, relrowsecurity, relforcerowsecurity
from pg_class
where relname = 'profiles' and relnamespace = 'public'::regnamespace;

-- ---------------------------------------------------------------------------
-- 2. Обычный пользователь НЕ может повысить себе роль (главный тест)
-- ---------------------------------------------------------------------------
-- Ожидание: ERROR 42501 "Protected profile fields..."
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<USER_UUID>"}';
update public.profiles set role = 'admin' where id = '<USER_UUID>';
rollback;

-- То же через badges:
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<USER_UUID>"}';
update public.profiles set badges = '["admin"]' where id = '<USER_UUID>';
rollback;

-- И через title:
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<USER_UUID>"}';
update public.profiles set title = 'Hacker' where id = '<USER_UUID>';
rollback;

-- ---------------------------------------------------------------------------
-- 3. Обычный пользователь МОЖЕТ менять свой профиль
-- ---------------------------------------------------------------------------
-- Ожидание: UPDATE 1
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<USER_UUID>"}';
update public.profiles set bio = 'rls test' where id = '<USER_UUID>';
rollback;

-- ...но НЕ чужой профиль. Ожидание: UPDATE 0 (RLS молча фильтрует строку)
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<USER_UUID>"}';
update public.profiles set bio = 'hack' where id = '<ADMIN_UUID>';
rollback;

-- ---------------------------------------------------------------------------
-- 4. Админ МОЖЕТ менять чужие защищённые поля
-- ---------------------------------------------------------------------------
-- Ожидание: UPDATE 1
begin;
set local role authenticated;
set local request.jwt.claims = '{"sub":"<ADMIN_UUID>"}';
update public.profiles set title = 'RLS test title' where id = '<USER_UUID>';
rollback;

-- ---------------------------------------------------------------------------
-- 5. Анонимное чтение работает, анонимная запись — нет
-- ---------------------------------------------------------------------------
-- Ожидание: список строк
begin;
set local role anon;
select id, username from public.profiles limit 5;
rollback;

-- Ожидание: ERROR 42501 (нарушение политики)
begin;
set local role anon;
update public.profiles set bio = 'anon' where id = '<USER_UUID>';
rollback;

-- ---------------------------------------------------------------------------
-- 6. Триггер регистрации на месте
-- ---------------------------------------------------------------------------
select tgname, tgrelid::regclass
from pg_trigger
where tgname in ('on_auth_user_created', 'ln_profiles_guard');
