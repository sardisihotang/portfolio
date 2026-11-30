-- ============================================================================
-- Guestbook & Admin Moderation Schema for Supabase (Re-runnable)
-- Run this file inside Supabase Dashboard -> SQL Editor.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Admins Table (Owner user IDs inserted manually via SQL Editor)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Revoke direct table privileges from public roles; only is_admin() reads it.
revoke all on table public.admins from anon, authenticated;

-- 2. Security Definer Admin Check
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 3. Comments Table
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  message text not null,
  approved boolean not null default true,
  created_at timestamptz not null default now(),
  constraint comments_name_length check (char_length(btrim(name)) between 1 and 40),
  constraint comments_message_length check (char_length(btrim(message)) between 1 and 300)
);

alter table public.comments enable row level security;

-- Index for newest-first pagination
create index if not exists comments_created_at_idx
  on public.comments (created_at desc);

-- 4. Row Level Security Policies for comments
drop policy if exists "Public reads approved comments or admin reads all" on public.comments;
create policy "Public reads approved comments or admin reads all"
  on public.comments
  for select
  to anon, authenticated
  using (approved = true or public.is_admin());

drop policy if exists "Authenticated visitors insert own approved comment" on public.comments;
create policy "Authenticated visitors insert own approved comment"
  on public.comments
  for insert
  to authenticated
  with check (
    auth.uid() is not null
    and user_id = auth.uid()
    and approved = true
  );

drop policy if exists "Visitors delete own comment or admin deletes any" on public.comments;
create policy "Visitors delete own comment or admin deletes any"
  on public.comments
  for delete
  to authenticated
  using (
    user_id = auth.uid()
    or public.is_admin()
  );

drop policy if exists "Only admins can update comments (hide or unhide)" on public.comments;
create policy "Only admins can update comments (hide or unhide)"
  on public.comments
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Database-Level Rate Limit & Input Trimming Trigger
create or replace function public.enforce_comment_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.name := btrim(new.name);
  new.message := btrim(new.message);

  if new.user_id is null then
    raise exception 'AUTH_REQUIRED: Anonymous or authenticated session required.';
  end if;

  if exists (
    select 1
    from public.comments
    where user_id = new.user_id
      and created_at > now() - interval '30 seconds'
  ) then
    raise exception 'RATE_LIMIT_COOLDOWN: Please wait 30 seconds before posting again.';
  end if;

  if (
    select count(*)
    from public.comments
    where user_id = new.user_id
      and created_at > now() - interval '1 day'
  ) >= 10 then
    raise exception 'RATE_LIMIT_DAILY: Daily limit of 10 comments reached.';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_comment_rate_limit on public.comments;
create trigger trg_enforce_comment_rate_limit
  before insert on public.comments
  for each row
  execute function public.enforce_comment_rate_limit();

-- 6. Enable Supabase Realtime on comments (idempotent)
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'comments'
  ) then
    alter publication supabase_realtime add table public.comments;
  end if;
end
$$;
