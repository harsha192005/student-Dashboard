-- Run this in the Supabase SQL Editor for your project.

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;

drop policy if exists "Allow public read access on courses" on public.courses;
create policy "Allow public read access on courses"
  on public.courses
  for select
  using (true);

insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('TypeScript Mastery', 42, 'Braces'),
  ('Node.js Backend Design', 18, 'Server'),
  ('UI Motion Design', 91, 'Sparkles');
