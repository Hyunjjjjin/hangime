-- 한김에 3단계: 채팅 (SQL Editor에 통째로 붙여넣고 Run)
-- 02_accept.sql 을 먼저 실행한 뒤에 실행하세요. 여러 번 실행해도 괜찮아요.

-- 1) 대화 내용을 적는 표
create table if not exists public.messages (
  id              bigint generated always as identity primary key,
  created_at      timestamptz not null default now(),
  errand_id       bigint not null references public.errands(id) on delete cascade,
  sender_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sender_nickname text check (char_length(sender_nickname) <= 20),
  body            text not null check (char_length(body) between 1 and 500)
);
create index if not exists messages_errand_idx on public.messages (errand_id, created_at);

-- 2) 보안 규칙: 부탁한 사람과 맡은 사람, 두 사람만 보고 쓸 수 있어요
alter table public.messages enable row level security;

create or replace function public.is_errand_member(p_errand bigint)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.errands e
                  where e.id = p_errand and auth.uid() in (e.user_id, e.helper_id));
$$;
revoke all on function public.is_errand_member(bigint) from public, anon;
grant execute on function public.is_errand_member(bigint) to authenticated;

drop policy if exists "messages_select" on public.messages;
create policy "messages_select" on public.messages
  for select to authenticated
  using (public.is_errand_member(errand_id));

drop policy if exists "messages_insert" on public.messages;
create policy "messages_insert" on public.messages
  for insert to authenticated
  with check ((select auth.uid()) = sender_id and public.is_errand_member(errand_id));

-- 3) 새 메시지가 오면 바로 화면에 뜨게 (실시간)
do $$
begin
  if not exists (select 1 from pg_publication_tables
                  where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages') then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;
