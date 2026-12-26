-- Run this once in Supabase: SQL Editor, New query, paste, Run.
-- It stores each student's progress and makes sure they can only reach their own.

create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null check (octet_length(data::text) < 3000000),
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;
revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;

drop policy if exists "Students reach only their own progress" on public.progress;
create policy "Students reach only their own progress" on public.progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Lets a student delete their own account. Their progress is removed with it.
create or replace function public.delete_my_account() returns void
  language sql security definer set search_path = ''
  as $$ delete from auth.users where id = (select auth.uid()); $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Counts each student's AI requests per day (UTC), so the daily limit is exact.
-- Students can't read or change the table. They only reach it through the function.
create table if not exists public.ai_use (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  n integer not null default 0,
  primary key (user_id, day)
);
create index if not exists ai_use_day on public.ai_use (day);
alter table public.ai_use enable row level security;
revoke all on public.ai_use from anon, authenticated;

create or replace function public.count_ai(spend boolean) returns json
  language plpgsql security definer set search_path = ''
  as $$
declare
  me uuid := (select auth.uid());
  today date := (now() at time zone 'utc')::date;
begin
  if me is null then raise exception 'not logged in'; end if;
  if spend then
    insert into public.ai_use as u (user_id, day, n) values (me, today, 1)
      on conflict (user_id, day) do update set n = u.n + 1;
    delete from public.ai_use where user_id = me and day < today - 30;
  end if;
  return json_build_object(
    'mine', coalesce((select n from public.ai_use where user_id = me and day = today), 0),
    -- Capped per student, so one person can't use up the whole site's limit.
    'everyone', coalesce((select sum(least(n, 50)) from public.ai_use where day = today), 0));
end $$;
revoke all on function public.count_ai(boolean) from public, anon;
grant execute on function public.count_ai(boolean) to authenticated;
