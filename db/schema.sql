-- 캐릭터 투두리스트 DB 구조
-- 표 구조를 바꾸면 이 파일도 같이 수정해서 PR로 올리기

create table tasks (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  due_at timestamptz,
  importance int default 2,
  is_done boolean default false,
  postpone_count int default 0,
  created_at timestamptz default now()
);

create table characters (
  id bigint generated always as identity primary key,
  name text not null,
  affection int default 0,
  created_at timestamptz default now()
);

-- 할 일은 로그인한 사용자만 자신의 행에 접근할 수 있어요.
alter table public.tasks enable row level security;

revoke all on public.tasks from anon, public;
grant select, insert, update, delete on public.tasks to authenticated;

create policy "tasks_select_own" on public.tasks
for select to authenticated
using ((select auth.uid()) = user_id);

create policy "tasks_insert_own" on public.tasks
for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "tasks_update_own" on public.tasks
for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "tasks_delete_own" on public.tasks
for delete to authenticated
using ((select auth.uid()) = user_id);