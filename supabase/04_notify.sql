-- 한김에 4단계: 알림 (SQL Editor에 통째로 붙여넣고 Run)
-- 03_chat.sql 을 먼저 실행한 뒤에 실행하세요. 여러 번 실행해도 괜찮아요.
-- 새 부탁이 올라오거나, 내 부탁을 누가 맡으면 앱에 바로 알려 주도록 '실시간'을 켜요.
do $$
begin
  if not exists (select 1 from pg_publication_tables
                  where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'errands') then
    alter publication supabase_realtime add table public.errands;
  end if;
end $$;
