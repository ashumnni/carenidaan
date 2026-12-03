-- Carenidaan.ai / CareOS — Supabase schema
-- Run once in the Supabase SQL Editor.
-- All tables enable Row Level Security (RLS) with NO public policies, so only
-- the Edge Function (using the service role key) can insert or read records.

create extension if not exists pgcrypto;

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  city text not null,
  role text not null,
  preferred_language text not null,
  updates boolean not null default false,
  lang text not null default 'en'
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  org text not null,
  partner_type text not null,
  name text not null,
  role text not null,
  email text not null,
  phone text,
  city text not null,
  message text not null,
  lang text not null default 'en'
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  topic text not null,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  lang text not null default 'en'
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  role_slug text not null,
  role text not null,
  name text not null,
  email text not null,
  phone text,
  city text,
  link text,
  note text not null,
  resume_path text not null,
  lang text not null default 'en'
);

create table if not exists public.newsletter (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  lang text not null default 'en'
);

alter table public.waitlist enable row level security;
alter table public.partners enable row level security;
alter table public.contacts enable row level security;
alter table public.applications enable row level security;
alter table public.newsletter enable row level security;

-- Create a PRIVATE Storage bucket named `resumes` in the Supabase dashboard
-- (Storage -> New bucket -> name: "resumes", Public: OFF).
