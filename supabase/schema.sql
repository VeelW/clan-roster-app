-- Run this script in Supabase SQL editor
-- Date: 2026-03-14

create extension if not exists pgcrypto;

create table if not exists public.clan_members (
  id uuid primary key default gen_random_uuid(),
  nickname text not null unique,
  discord_tag text,
  game_uid text,
  rank text not null default 'member' check (rank in ('leader', 'officer', 'veteran', 'member', 'recruit')),
  joined_at date not null default current_date,
  timezone text,
  active boolean not null default true,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.clan_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  event_type text not null default 'raid' check (event_type in ('raid', 'training', 'pvp', 'meeting', 'other')),
  description text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.clan_attendance (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.clan_members(id) on delete cascade,
  event_id uuid not null references public.clan_events(id) on delete cascade,
  status text not null default 'planned' check (status in ('planned', 'attended', 'late', 'absent')),
  note text,
  created_at timestamptz not null default timezone('utc', now()),
  unique(member_id, event_id)
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists clan_members_set_updated_at on public.clan_members;
create trigger clan_members_set_updated_at
before update on public.clan_members
for each row
execute function public.set_updated_at();

alter table public.clan_members enable row level security;
alter table public.clan_events enable row level security;
alter table public.clan_attendance enable row level security;

-- Policies are open for demo/admin panel use.
-- Tighten them with auth.uid() checks if you add user accounts.
drop policy if exists "members_full_access" on public.clan_members;
create policy "members_full_access"
on public.clan_members
for all
using (true)
with check (true);

drop policy if exists "events_full_access" on public.clan_events;
create policy "events_full_access"
on public.clan_events
for all
using (true)
with check (true);

drop policy if exists "attendance_full_access" on public.clan_attendance;
create policy "attendance_full_access"
on public.clan_attendance
for all
using (true)
with check (true);
