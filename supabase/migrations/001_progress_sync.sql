create table public.oficina_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  ticket_id integer not null check (ticket_id between -1 and 10000),
  revision bigint not null default 1 check (revision >= 1),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (user_id, ticket_id)
);

alter table public.oficina_progress enable row level security;
revoke all on public.oficina_progress from anon, authenticated;
grant select, insert, update on public.oficina_progress to authenticated;

create policy oficina_progress_select_own on public.oficina_progress
for select to authenticated
using ((select auth.uid()) = user_id);

create policy oficina_progress_insert_own on public.oficina_progress
for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy oficina_progress_update_own on public.oficina_progress
for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create function public.oficina_set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger oficina_progress_updated_at
before update on public.oficina_progress
for each row execute function public.oficina_set_updated_at();
