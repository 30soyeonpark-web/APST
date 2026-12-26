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
