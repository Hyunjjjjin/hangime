-- 한김에 5단계: 지도에서 장소 고르기 + 사진 (SQL Editor에 통째로 붙여넣고 Run)
-- 04_notify.sql 을 먼저 실행한 뒤에 실행하세요. 여러 번 실행해도 괜찮아요.

-- 1) 전달할 곳 좌표와 사진 주소 칸 추가 (받는 곳 좌표는 원래 있던 lat, lng)
alter table public.errands add column if not exists to_lat double precision check (to_lat between -90 and 90);
alter table public.errands add column if not exists to_lng double precision check (to_lng between -180 and 180);
alter table public.errands add column if not exists photo_url text check (char_length(photo_url) <= 500);

-- 2) 사진 보관함 만들기 (누구나 볼 수 있고, 5MB 이하 사진만)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('errand-photos', 'errand-photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

-- 3) 사진 올리기 규칙: 로그인한 사람이 '내 이름 폴더'에만 올리고 지울 수 있어요
drop policy if exists "errand_photos_insert" on storage.objects;
create policy "errand_photos_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'errand-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "errand_photos_delete" on storage.objects;
create policy "errand_photos_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'errand-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
