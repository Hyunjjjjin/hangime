-- 한김에 6단계: 후기·별점 (SQL Editor에 통째로 붙여넣고 Run)
-- 05_map_photo.sql 을 먼저 실행한 뒤에 실행하세요. 여러 번 실행해도 괜찮아요.

-- 1) 후기를 적는 표 (부탁 하나에 한 사람이 후기 하나)
create table if not exists public.reviews (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  errand_id    bigint not null references public.errands(id) on delete cascade,
  reviewer_id  uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reviewee_id  uuid not null references auth.users(id) on delete cascade,
  stars        smallint not null check (stars between 1 and 5),
  tags         text[] not null default '{}' check (cardinality(tags) <= 6),
  body         text check (char_length(body) <= 300),
  unique (errand_id, reviewer_id)
);
create index if not exists reviews_reviewee_idx on public.reviews (reviewee_id);

-- 2) 보안 규칙: 후기는 누구나 볼 수 있고, 완료된 부탁의 두 사람만 서로에게 남길 수 있어요
alter table public.reviews enable row level security;

drop policy if exists "reviews_select" on public.reviews;
create policy "reviews_select" on public.reviews
  for select to anon, authenticated using (true);

drop policy if exists "reviews_insert" on public.reviews;
create policy "reviews_insert" on public.reviews
  for insert to authenticated
  with check (
    (select auth.uid()) = reviewer_id
    and reviewer_id <> reviewee_id
    and exists (
      select 1 from public.errands e
       where e.id = errand_id and e.status = 'done'
         and ((e.user_id = reviewer_id and e.helper_id = reviewee_id)
           or (e.helper_id = reviewer_id and e.user_id = reviewee_id))));

-- 3) 사람별 평균 별점 (예: ★4.8, 후기 12개)
create or replace view public.user_ratings with (security_invoker = on) as
  select reviewee_id as user_id, round(avg(stars)::numeric, 1) as avg_stars, count(*)::int as review_count
    from public.reviews group by reviewee_id;
grant select on public.user_ratings to anon, authenticated;
