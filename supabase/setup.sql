-- =====================================================================
--  Appachchi's Box — Supabase setup
--  Run this ONCE in Supabase: SQL Editor -> New query -> paste -> Run.
--
--  BEFORE running: create the two users first
--  (Authentication -> Users -> Add user -> "Create new user", tick "Auto Confirm User"),
--  then put their e-mail addresses in the two lines marked  <<< CHANGE ME  at the bottom.
--  It is safe to run this file again.
-- =====================================================================

-- ---------- tables ----------
create table if not exists public.members (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  role       text not null check (role in ('appachchi', 'kids')),
  is_owner   boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.members add column if not exists is_owner boolean not null default false;

create table if not exists public.boxes (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  data        jsonb not null check (pg_column_size(data) < 20000),
  opened_at   timestamptz,
  finished_at timestamptz,
  earned      int not null default 0
);
create index if not exists boxes_created_idx on public.boxes (created_at desc);

-- slot 0,1,2 = each kid, 3 = team card, 4 = the group video at the end
create table if not exists public.replies (
  id         uuid primary key default gen_random_uuid(),
  box_id     uuid not null references public.boxes(id) on delete cascade,
  slot       int  not null check (slot between 0 and 7),   -- each child (up to 6), then the team card, then the group video
  kind       text not null check (kind in ('drawing', 'photo', 'voice', 'text', 'quiz', 'done', 'skip', 'video')),
  body       text check (char_length(body) <= 1000),
  file_path  text check (char_length(file_path) <= 300),
  reaction   text check (char_length(reaction) <= 16),
  created_at timestamptz not null default now()
);
create index if not exists replies_box_idx on public.replies (box_id);

-- one row only: the team's stars, the prize and the next meeting day
create table if not exists public.family (
  id         int primary key default 1 check (id = 1),
  stars      int not null default 0 check (stars >= 0),
  reward     jsonb,
  meet       date,
  updated_at timestamptz not null default now()
);
insert into public.family (id) values (1) on conflict (id) do nothing;
-- the kids' world (theme) that Appachchi picks; added later, so older projects get it here too
alter table public.family add column if not exists theme text check (theme ~ '^[a-z0-9-]{1,24}$');
alter table public.family add column if not exists theme_stack jsonb;
alter table public.family add column if not exists language text check (language in ('en','si','ta'));
alter table public.family add column if not exists research_consent boolean not null default false;

-- ---------- who is who ----------
create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.members where user_id = auth.uid()
$$;

create or replace function public.my_owner()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_owner from public.members where user_id = auth.uid()), false)
$$;

create or replace function public.family_elder_list()
returns table(email text, role text, is_owner boolean) language sql stable security definer set search_path = public as $$
  select u.email::text, m.role, m.is_owner
  from public.members m join auth.users u on u.id = m.user_id
  where m.role = 'appachchi' and public.my_owner()
  order by m.created_at
$$;

create or replace function public.invite_elder(p_email text)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if not public.my_owner() then raise exception 'only the family owner can authorize elders'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then raise exception 'create this Supabase user first, then authorize it here'; end if;
  insert into public.members(user_id, role, is_owner) values(uid, 'appachchi', false)
  on conflict(user_id) do update set role = 'appachchi', is_owner = false;
end $$;

create or replace function public.remove_elder(p_email text)
returns void language plpgsql security definer set search_path = public as $$
declare target uuid;
begin
  if not public.my_owner() then raise exception 'only the family owner can remove elders'; end if;
  select id into target from auth.users where lower(email) = lower(trim(p_email));
  if target is null then return; end if;
  if target = auth.uid() then raise exception 'the owner cannot remove their own account'; end if;
  delete from public.members where user_id = target and role = 'appachchi' and is_owner = false;
end $$;

-- ---------- row level security: only our two family accounts can see anything ----------
alter table public.members enable row level security;
alter table public.boxes   enable row level security;
alter table public.replies enable row level security;
alter table public.family  enable row level security;

drop policy if exists "members: family reads"  on public.members;
create policy "members: family reads" on public.members for select to authenticated using (public.my_role() is not null);

drop policy if exists "boxes: family reads"      on public.boxes;
drop policy if exists "boxes: appachchi adds"    on public.boxes;
drop policy if exists "boxes: appachchi edits"   on public.boxes;
drop policy if exists "boxes: appachchi deletes" on public.boxes;
create policy "boxes: family reads"      on public.boxes for select to authenticated using (public.my_role() is not null);
create policy "boxes: appachchi adds"    on public.boxes for insert to authenticated with check (public.my_role() = 'appachchi');
create policy "boxes: appachchi edits"   on public.boxes for update to authenticated using (public.my_role() = 'appachchi') with check (public.my_role() = 'appachchi');
create policy "boxes: appachchi deletes" on public.boxes for delete to authenticated using (public.my_role() = 'appachchi');

drop policy if exists "replies: family reads"      on public.replies;
drop policy if exists "replies: family adds"       on public.replies;
drop policy if exists "replies: appachchi reacts"  on public.replies;
drop policy if exists "replies: appachchi deletes" on public.replies;
create policy "replies: family reads"      on public.replies for select to authenticated using (public.my_role() is not null);
create policy "replies: family adds"       on public.replies for insert to authenticated with check (public.my_role() is not null);
create policy "replies: appachchi reacts"  on public.replies for update to authenticated using (public.my_role() = 'appachchi') with check (public.my_role() = 'appachchi');
create policy "replies: appachchi deletes" on public.replies for delete to authenticated using (public.my_role() = 'appachchi');

drop policy if exists "family: family reads"     on public.family;
drop policy if exists "family: appachchi edits"  on public.family;
create policy "family: family reads"    on public.family for select to authenticated using (public.my_role() is not null);
create policy "family: appachchi edits" on public.family for update to authenticated using (public.my_role() = 'appachchi') with check (public.my_role() = 'appachchi');

-- ---------- table access for logged-in accounts ----------
-- Newer Supabase projects do not give the app access to new tables by itself.
-- Row level security above still decides what each family account may do; logged-out visitors get nothing.
grant usage on schema public to authenticated;
grant select on public.members to authenticated;
grant select, insert, update, delete on public.boxes to authenticated;
grant select, insert, update, delete on public.replies to authenticated;
grant select, update on public.family to authenticated;

-- ---------- actions the kids' tab may do ----------
-- mark a box as opened
create or replace function public.open_box(p_box uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if public.my_role() is null then raise exception 'not a family member'; end if;
  update public.boxes set opened_at = coalesce(opened_at, now()) where id = p_box;
end $$;

-- finish a box and add its stars (only once per box); returns the new star total
create or replace function public.finish_box(p_box uuid, p_earned int)
returns int language plpgsql security definer set search_path = public as $$
declare n int := least(greatest(coalesce(p_earned, 0), 0), 40);   -- up to 6 children, each card with a bonus
        total int;
begin
  if public.my_role() is null then raise exception 'not a family member'; end if;
  update public.boxes set finished_at = now(), earned = n
   where id = p_box and finished_at is null;
  if found then
    update public.family set stars = stars + n, updated_at = now() where id = 1;
  end if;
  select stars into total from public.family where id = 1;
  return total;
end $$;

revoke all on function public.my_role()               from public, anon;
revoke all on function public.my_owner()              from public, anon;
revoke all on function public.family_elder_list()     from public, anon;
revoke all on function public.invite_elder(text)      from public, anon;
revoke all on function public.remove_elder(text)      from public, anon;
revoke all on function public.open_box(uuid)          from public, anon;
revoke all on function public.finish_box(uuid, int)   from public, anon;
grant execute on function public.my_role()             to authenticated;
grant execute on function public.my_owner()            to authenticated;
grant execute on function public.family_elder_list()   to authenticated;
grant execute on function public.invite_elder(text)    to authenticated;
grant execute on function public.remove_elder(text)    to authenticated;
grant execute on function public.open_box(uuid)        to authenticated;
grant execute on function public.finish_box(uuid, int) to authenticated;

-- ---------- private file storage for drawings, photos, voice and video ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pettiya', 'pettiya', false, 52428800, array['image/*', 'audio/*', 'video/*'])
on conflict (id) do update set public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "pettiya: family reads"      on storage.objects;
drop policy if exists "pettiya: family uploads"    on storage.objects;
drop policy if exists "pettiya: appachchi deletes" on storage.objects;
create policy "pettiya: family reads"      on storage.objects for select to authenticated using (bucket_id = 'pettiya' and public.my_role() is not null);
create policy "pettiya: family uploads"    on storage.objects for insert to authenticated with check (bucket_id = 'pettiya' and public.my_role() is not null);
create policy "pettiya: appachchi deletes" on storage.objects for delete to authenticated using (bucket_id = 'pettiya' and public.my_role() = 'appachchi');

-- ---------- live updates (new box appears on the tab by itself) ----------
do $$
begin
  begin alter publication supabase_realtime add table public.boxes;   exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.replies; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.family;  exception when duplicate_object then null; end;
end $$;

-- ---------- the two family accounts ----------
insert into public.members (user_id, role)
select id, 'appachchi' from auth.users where lower(email) = lower('appachchi@example.com')   -- <<< CHANGE ME
on conflict (user_id) do update set role = excluded.role, is_owner = true;

insert into public.members (user_id, role)
select id, 'kids' from auth.users where lower(email) = lower('kids@example.com')             -- <<< CHANGE ME
on conflict (user_id) do update set role = excluded.role;

-- You should see 2 rows here: one 'appachchi' and one 'kids'. If not, check the e-mails above.
select u.email, m.role, m.is_owner from public.members m join auth.users u on u.id = m.user_id;

-- ---------------------------------------------------------------
-- Update for families made before "any number of children" (safe to run again):
-- lets replies come from up to 6 children, the team card and the group video.
alter table public.replies drop constraint if exists replies_slot_check;
alter table public.replies add constraint replies_slot_check check (slot between 0 and 7);
