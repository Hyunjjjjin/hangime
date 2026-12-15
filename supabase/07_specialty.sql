-- 한김에 7단계: 오늘의 명물 부탁 (SQL Editor에 통째로 붙여넣고 Run)
-- 06_reviews.sql 을 먼저 실행한 뒤에 실행하세요. 여러 번 실행해도 괜찮아요.
--
-- ★ 딱 한 군데만 고쳐 주세요: 맨 아래 '여기에_내_이메일@example.com' 을
--   형님이 한김에 앱에 가입한 이메일로 바꾼 뒤 Run 하세요.
--   (그래야 앱에서 명물을 올리고 고칠 수 있는 '관리자'가 돼요)

-- 1) 관리자 명단 (여기 적힌 사람만 명물을 올리고 고칠 수 있어요)
create table if not exists public.admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- 앱에서는 '내가 관리자인지'만 볼 수 있어요. 명단을 바꾸는 건 이 SQL Editor에서만 돼요.
drop policy if exists "admins_select_self" on public.admins;
create policy "admins_select_self" on public.admins
  for select to authenticated using ((select auth.uid()) = user_id);

-- 지금 로그인한 사람이 관리자인지 알려 주는 함수
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins a where a.user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2) 명물 목록 표 (가게, 메뉴, 대략 가격, 지역, 한 줄 소개, 사진)
create table if not exists public.specialties (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  region      text not null check (char_length(region) between 1 and 30),
  shop        text not null check (char_length(shop) between 1 and 50),
  menu        text not null check (char_length(menu) between 1 and 80),
  price       integer check (price between 0 and 1000000),
  note        text check (char_length(note) <= 120),
  photo_url   text check (char_length(photo_url) <= 500),
  sort        integer not null default 0,
  active      boolean not null default true
);
create index if not exists specialties_sort_idx on public.specialties (active, sort, id);

-- 3) 보안 규칙: 보이기로 한 명물은 누구나 보고, 관리자만 올리고 고치고 지워요
alter table public.specialties enable row level security;

drop policy if exists "specialties_select" on public.specialties;
create policy "specialties_select" on public.specialties
  for select to anon, authenticated using (active or (select public.is_admin()));

drop policy if exists "specialties_insert" on public.specialties;
create policy "specialties_insert" on public.specialties
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "specialties_update" on public.specialties;
create policy "specialties_update" on public.specialties
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "specialties_delete" on public.specialties;
create policy "specialties_delete" on public.specialties
  for delete to authenticated using ((select public.is_admin()));

-- 4) 부탁이 어떤 명물을 부탁한 건지 적는 칸 (몇 명이 부탁했는지 세려고)
alter table public.errands add column if not exists specialty_id bigint
  references public.specialties(id) on delete set null;
create index if not exists errands_specialty_idx on public.errands (specialty_id) where specialty_id is not null;

-- 5) ★ 나를 관리자로 등록하기: 아래 이메일을 내 가입 이메일로 바꾸세요
insert into public.admins (user_id)
  select id from auth.users where email = '여기에_내_이메일@example.com'
on conflict (user_id) do nothing;

-- 잘 됐는지 확인: 아래 결과에 내 이메일이 한 줄 보이면 성공이에요
select u.email as "관리자" from public.admins a join auth.users u on u.id = a.user_id;
