-- Esquema do banco online gratuito (Supabase / PostgreSQL)
-- Execute este arquivo no SQL Editor do seu projeto Supabase antes do seed.sql.

create table if not exists public.questions (
  id text primary key,
  topic text not null,
  difficulty text not null,
  question text not null,
  options jsonb not null default '[]'::jsonb,
  answer integer not null,
  explanation text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.flashcards (
  id text primary key,
  topic text not null,
  front text not null,
  back text not null,
  created_at timestamptz not null default now()
);

-- Leitura pública (o app usa a chave anon e apenas lê os conteúdos).
alter table public.questions enable row level security;
alter table public.flashcards enable row level security;

drop policy if exists "questions are publicly readable" on public.questions;
create policy "questions are publicly readable"
  on public.questions for select
  using (true);

drop policy if exists "flashcards are publicly readable" on public.flashcards;
create policy "flashcards are publicly readable"
  on public.flashcards for select
  using (true);
