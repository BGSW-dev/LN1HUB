-- Speedrun.com Rules: текст правил, редактируемый админами.
-- Одна строка на раздел: global (общие правила) и ils (правила IL).
create table if not exists public.kb_rules (
  id text primary key,
  body text not null default '',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.kb_rules enable row level security;

drop policy if exists kb_rules_read_all on public.kb_rules;
drop policy if exists kb_rules_admin_insert on public.kb_rules;
drop policy if exists kb_rules_admin_update on public.kb_rules;

create policy kb_rules_read_all
on public.kb_rules
for select
to anon, authenticated
using (true);

create policy kb_rules_admin_insert
on public.kb_rules
for insert
to authenticated
with check (public.ln_is_admin());

create policy kb_rules_admin_update
on public.kb_rules
for update
to authenticated
using (public.ln_is_admin())
with check (public.ln_is_admin());

grant select on public.kb_rules to anon, authenticated;
grant insert, update on public.kb_rules to authenticated;
