-- 한김에 2단계: 부탁 '맡기' 기능 (SQL Editor에 통째로 붙여넣고 Run)
-- setup.sql 을 먼저 실행한 뒤에 실행하세요. 여러 번 실행해도 괜찮아요.

-- 1) 누가 맡았는지 적을 칸 추가
alter table public.errands add column if not exists helper_id uuid references auth.users(id) on delete set null;
alter table public.errands add column if not exists helper_nickname text check (char_length(helper_nickname) <= 20);
alter table public.errands add column if not exists matched_at timestamptz;

-- 2) 보기 규칙: 모집 중인 부탁 + 내가 올린 부탁 + 내가 맡은 부탁
drop policy if exists "errands_select" on public.errands;
create policy "errands_select" on public.errands
  for select to anon, authenticated
  using (status = 'open' or (select auth.uid()) = user_id or (select auth.uid()) = helper_id);

-- 3) "제가 할게요": 모집 중인 남의 부탁을 내 이름으로 맡아요 (먼저 누른 한 사람만)
create or replace function public.accept_errand(p_id bigint, p_nickname text default null)
returns public.errands
language plpgsql security definer set search_path = public
as $$
declare r public.errands;
begin
  if auth.uid() is null then raise exception '로그인이 필요해요'; end if;
  update public.errands
     set helper_id = auth.uid(), helper_nickname = left(p_nickname, 20),
         status = 'matched', matched_at = now()
   where id = p_id and status = 'open' and user_id <> auth.uid()
  returning * into r;
  if r.id is null then raise exception '이미 다른 이웃이 맡았거나 맡을 수 없는 부탁이에요'; end if;
  return r;
end $$;

-- 4) "못 하게 됐어요": 맡은 사람이 내려놓으면 다시 모집 중으로
create or replace function public.give_up_errand(p_id bigint)
returns public.errands
language plpgsql security definer set search_path = public
as $$
declare r public.errands;
begin
  update public.errands
     set helper_id = null, helper_nickname = null, status = 'open', matched_at = null
   where id = p_id and status = 'matched' and helper_id = auth.uid()
  returning * into r;
  if r.id is null then raise exception '내려놓을 수 없는 부탁이에요'; end if;
  return r;
end $$;

-- 5) "전달 완료": 맡은 사람이나 올린 사람이 끝났다고 표시
create or replace function public.finish_errand(p_id bigint)
returns public.errands
language plpgsql security definer set search_path = public
as $$
declare r public.errands;
begin
  update public.errands set status = 'done'
   where id = p_id and status = 'matched' and auth.uid() in (helper_id, user_id)
  returning * into r;
  if r.id is null then raise exception '완료로 바꿀 수 없는 부탁이에요'; end if;
  return r;
end $$;

-- 6) 로그인한 사람만 위 기능을 쓸 수 있게
revoke all on function public.accept_errand(bigint, text) from public, anon;
revoke all on function public.give_up_errand(bigint) from public, anon;
revoke all on function public.finish_errand(bigint) from public, anon;
grant execute on function public.accept_errand(bigint, text) to authenticated;
grant execute on function public.give_up_errand(bigint) to authenticated;
grant execute on function public.finish_errand(bigint) to authenticated;
