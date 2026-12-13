alter table public.profiles
  add column if not exists src_id text,
  add column if not exists src_verified boolean not null default false;

create unique index if not exists profiles_src_id_key
  on public.profiles (src_id)
  where src_id is not null;

create or replace function public.ln_profiles_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is not null and not public.ln_is_admin() then
    if new.role is distinct from old.role
       or new.badges is distinct from old.badges
       or new.title is distinct from old.title
       or new.src_verified is distinct from old.src_verified then
      raise exception 'Protected profile fields can only be changed by an admin'
        using errcode = '42501';
    end if;
    if new.src_name is distinct from old.src_name
       or new.src_id is distinct from old.src_id then
      new.src_verified := false;
    end if;
  end if;
  return new;
end;
$$;
