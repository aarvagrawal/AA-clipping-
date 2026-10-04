-- =============================================================
-- AA CLIPPING — full database schema + Row Level Security
-- -------------------------------------------------------------
-- HOW TO USE:
--   1. Open your Supabase project dashboard
--   2. Left sidebar → SQL Editor → New query
--   3. Paste this ENTIRE file
--   4. Click "Run"  (bottom right)
-- You should see "Success. No rows returned."
-- =============================================================

-- =============================================================
-- TABLES
-- =============================================================

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text not null,
  username    text not null,
  email       text not null,
  role        text not null default 'clipper'
                check (role in ('clipper', 'admin')),
  status      text not null default 'active'
                check (status in ('active', 'suspended')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint profiles_full_name_len check (char_length(full_name) between 2 and 100),
  constraint profiles_username_format check (username ~ '^[a-z0-9_]{3,20}$')
);

create table if not exists public.clips (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references public.profiles(id) on delete cascade,
  title            text not null,
  url              text not null,
  platform         text not null default 'other'
                     check (platform in ('tiktok','instagram','youtube','x','other')),
  status           text not null default 'pending'
                     check (status in ('pending','verified','rejected')),
  rejection_reason text,
  verified_by      uuid references public.profiles(id),
  verified_at      timestamptz,
  rejected_by      uuid references public.profiles(id),
  rejected_at      timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint clips_title_len check (char_length(title) between 1 and 200),
  constraint clips_url_len check (char_length(url) between 1 and 2048)
);

-- Usernames are case-insensitive and stored normalized by the app.
alter table public.profiles drop constraint if exists profiles_username_key;
drop index if exists profiles_username_lower_idx;
create unique index profiles_username_lower_idx on public.profiles (lower(username));

create index if not exists clips_user_idx    on public.clips(user_id);
create index if not exists clips_status_idx  on public.clips(status);
create index if not exists clips_created_idx on public.clips(created_at desc);

-- =============================================================
-- TRIGGERS: auto-update updated_at
-- =============================================================

create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists set_updated_at_profiles on public.profiles;
create trigger set_updated_at_profiles
  before update on public.profiles
  for each row execute function public.tg_set_updated_at();

drop trigger if exists set_updated_at_clips on public.clips;
create trigger set_updated_at_clips
  before update on public.clips
  for each row execute function public.tg_set_updated_at();

-- =============================================================
-- HELPER FUNCTIONS
-- =============================================================

-- is the current user an active admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and status = 'active'
  );
$$;

-- is the current user an active (not suspended) profile?
create or replace function public.is_active_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.profiles
    where id = auth.uid()
      and status = 'active'
  );
$$;

-- =============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- =============================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, username, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'username',  ''),
    new.email,
    'clipper'
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================
-- ROW LEVEL SECURITY
-- =============================================================

alter table public.profiles enable row level security;
alter table public.clips    enable row level security;

-- ---------------- PROFILES POLICIES ----------------

drop policy if exists "profiles self read"   on public.profiles;
drop policy if exists "profiles admin read"  on public.profiles;
drop policy if exists "profiles self update" on public.profiles;
drop policy if exists "profiles admin write" on public.profiles;

create policy "profiles self read"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles admin read"
  on public.profiles for select
  using (public.is_admin());

create policy "profiles self update"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "profiles admin write"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- Guard: only admins can change role/status/email
create or replace function public.tg_profiles_guard()
returns trigger language plpgsql as $$
begin
  if not public.is_admin() then
    if new.role   is distinct from old.role   then
      raise exception 'Role cannot be changed.';
    end if;
    if new.status is distinct from old.status then
      raise exception 'Status cannot be changed.';
    end if;
    if new.email  is distinct from old.email  then
      raise exception 'Email cannot be changed here.';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard
  before update on public.profiles
  for each row execute function public.tg_profiles_guard();

-- ---------------- CLIPS POLICIES ----------------

drop policy if exists "clips read"        on public.clips;
drop policy if exists "clips self insert" on public.clips;
drop policy if exists "clips admin update" on public.clips;
drop policy if exists "clips no delete"   on public.clips;

-- Clipper reads own clips; admin reads all
create policy "clips read"
  on public.clips for select
  using (auth.uid() = user_id or public.is_admin());

-- Clipper inserts own clips, only if active, forced to pending & no review fields
create policy "clips self insert"
  on public.clips for insert
  with check (
    auth.uid() = user_id
    and public.is_active_user()
    and status = 'pending'
    and verified_by is null
    and verified_at is null
    and rejected_by is null
    and rejected_at is null
    and rejection_reason is null
  );

-- Only admins can update clips
create policy "clips admin update"
  on public.clips for update
  using (public.is_admin())
  with check (public.is_admin());

-- Nobody can delete clips (history is preserved)
create policy "clips no delete"
  on public.clips for delete
  using (false);

-- Guard: block non-admin updates even if a policy slips
create or replace function public.tg_clips_guard()
returns trigger language plpgsql as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can modify clip status.';
  end if;
  return new;
end $$;

drop trigger if exists clips_guard on public.clips;
create trigger clips_guard
  before update on public.clips
  for each row execute function public.tg_clips_guard();

-- =============================================================
-- DONE. You now have:
--   • profiles and clips tables
--   • Foreign keys and indexes
--   • RLS: clippers see only their own data
--   • RLS: only admins can verify / reject / suspend
--   • Auto-profile creation on signup
-- =============================================================
