create table if not exists public.channel_verifications (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references public.profiles(id) on delete cascade,
  platform          text not null
                      check (platform in ('instagram','youtube','tiktok')),
  username          text not null,
  verification_code text not null unique,
  status            text not null default 'pending'
                      check (status in ('pending','verified','rejected')),
  rejection_reason  text,
  verified_by       uuid references public.profiles(id),
  verified_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- 2. Indexes
create index if not exists cv_user_idx    on public.channel_verifications(user_id);
create index if not exists cv_status_idx  on public.channel_verifications(status);
create index if not exists cv_created_idx on public.channel_verifications(created_at desc);

-- Prevent more than one *pending* request per (user, platform).
-- Verified/rejected rows are unaffected, so a clipper can verify
-- all three platforms over time and can retry after a rejection.
create unique index if not exists cv_one_pending_per_user_platform
  on public.channel_verifications(user_id, platform)
  where status = 'pending';

-- 3. updated_at trigger (reuses the function from your main schema)
drop trigger if exists set_updated_at_channel_verifications
  on public.channel_verifications;
create trigger set_updated_at_channel_verifications
  before update on public.channel_verifications
  for each row execute function public.tg_set_updated_at();

-- 4. Row Level Security
alter table public.channel_verifications enable row level security;

drop policy if exists "cv read"         on public.channel_verifications;
drop policy if exists "cv self insert"  on public.channel_verifications;
drop policy if exists "cv admin update" on public.channel_verifications;
drop policy if exists "cv no delete"    on public.channel_verifications;

-- Clippers read only their own; admins read all
create policy "cv read"
  on public.channel_verifications for select
  using (auth.uid() = user_id or public.is_admin());

-- A clipper can insert only their own request, only when active,
-- forced to pending, with all admin-only fields empty.
create policy "cv self insert"
  on public.channel_verifications for insert
  with check (
    auth.uid() = user_id
    and public.is_active_user()
    and status = 'pending'
    and verified_by is null
    and verified_at is null
    and rejection_reason is null
  );

-- Only admins can update (verify / reject)
create policy "cv admin update"
  on public.channel_verifications for update
  using (public.is_admin())
  with check (public.is_admin());

-- Nobody can delete — history is preserved
create policy "cv no delete"
  on public.channel_verifications for delete
  using (false);

-- 5. Enable Supabase Realtime for live admin updates (idempotent).
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'channel_verifications'
  ) then
    execute 'alter publication supabase_realtime add table public.channel_verifications';
  end if;
exception
  when undefined_object then
    -- Realtime publication may not exist in a non-Supabase PostgreSQL environment.
    null;
end $$;

-- 6. Guard trigger — belt and braces; even if a policy slipped,
--    a non-admin cannot change any row.
create or replace function public.tg_cv_guard()
returns trigger language plpgsql as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can modify verification status.';
  end if;
  return new;
end $$;

drop trigger if exists cv_guard on public.channel_verifications;
create trigger cv_guard
  before update on public.channel_verifications
  for each row execute function public.tg_cv_guard();

-- ============================================================
-- Done. The table, RLS policies and guard trigger are live.
-- ============================================================
