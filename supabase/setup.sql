-- 한김에 저장 공간 만들기 (Supabase SQL Editor에 통째로 붙여넣고 Run)
-- 여러 번 실행해도 괜찮아요.

-- 1) 부탁(심부름)을 적어 두는 표
create table if not exists public.errands (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nickname    text check (char_length(nickname) <= 20),
  mode        text not null default '사는 김에' check (char_length(mode) <= 20),
  title       text not null check (char_length(title) between 1 and 200),
  from_place  text check (char_length(from_place) <= 100),
  to_place    text check (char_length(to_place) <= 100),
  due         text check (char_length(due) <= 30),
  fee         integer not null default 3000 check (fee between 0 and 100000),
  lat         double precision check (lat between -90 and 90),
  lng         double precision check (lng between -180 and 180),
  status      text not null default 'open' check (status in ('open','matched','done','canceled'))
);

create index if not exists errands_created_at_idx on public.errands (created_at desc);

-- 2) 보안 규칙: 아무나 함부로 지우거나 바꾸지 못하게
alter table public.errands enable row level security;

-- 누구나 '모집 중' 부탁은 볼 수 있어요. 내가 올린 건 상태와 상관없이 보여요.
drop policy if exists "errands_select" on public.errands;
create policy "errands_select" on public.errands
  for select to anon, authenticated
  using (status = 'open' or (select auth.uid()) = user_id);

-- 로그인한 사람만, 자기 이름으로만 올릴 수 있어요.
drop policy if exists "errands_insert" on public.errands;
create policy "errands_insert" on public.errands
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- 내가 올린 부탁만 고칠 수 있어요.
drop policy if exists "errands_update" on public.errands;
create policy "errands_update" on public.errands
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 내가 올린 부탁만 지울 수 있어요.
drop policy if exists "errands_delete" on public.errands;
create policy "errands_delete" on public.errands
  for delete to authenticated
  using ((select auth.uid()) = user_id);
