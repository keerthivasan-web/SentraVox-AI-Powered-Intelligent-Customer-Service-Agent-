-- ============================================================
-- SentraVox ACSE — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable extensions
create extension if not exists "uuid-ossp";
create extension if not exists "vector"; -- for pgvector RAG

-- ── Users / Agents ────────────────────────────────────────
create table if not exists agents (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  email       text unique not null,
  role        text check (role in ('admin', 'agent', 'viewer')) default 'agent',
  avatar_url  text,
  created_at  timestamptz default now()
);

-- ── Sessions ──────────────────────────────────────────────
create table if not exists sessions (
  id          uuid primary key default uuid_generate_v4(),
  user_id     text,
  user_name   text,
  channel     text check (channel in ('web', 'mobile', 'whatsapp')) default 'web',
  status      text check (status in ('active', 'resolved', 'escalated')) default 'active',
  intent      text,
  sentiment   text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── Messages ──────────────────────────────────────────────
create table if not exists messages (
  id            uuid primary key default uuid_generate_v4(),
  session_id    uuid references sessions(id) on delete cascade,
  role          text check (role in ('user', 'assistant', 'system')) not null,
  content       text not null,
  intent        text,
  sentiment     text,
  confidence    integer,
  action_type   text,
  action_label  text,
  action_success boolean,
  created_at    timestamptz default now()
);

create index if not exists messages_session_id_idx on messages(session_id);

-- ── Tickets ───────────────────────────────────────────────
create table if not exists tickets (
  id          text primary key,
  title       text not null,
  description text,
  user_name   text,
  user_email  text,
  channel     text default 'web',
  status      text check (status in ('open', 'ai_resolved', 'escalated', 'closed')) default 'open',
  priority    text check (priority in ('urgent', 'high', 'medium', 'low')) default 'medium',
  category    text,
  sentiment   text,
  ai_handled  boolean default false,
  agent_id    uuid references agents(id),
  session_id  uuid references sessions(id),
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── Knowledge Base ─────────────────────────────────────────
create table if not exists knowledge_articles (
  id          uuid primary key default uuid_generate_v4(),
  title       text not null,
  content     text not null,
  category    text,
  uses        integer default 0,
  accuracy    integer default 85,
  ai_updated  boolean default false,
  embedding   vector(1536),  -- OpenAI ada-002 embeddings for RAG
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- RAG vector similarity search function
create or replace function match_knowledge(
  query_embedding vector(1536),
  match_threshold float default 0.78,
  match_count int default 5
)
returns table (id uuid, title text, content text, similarity float)
language sql stable
as $$
  select id, title, content,
    1 - (embedding <=> query_embedding) as similarity
  from knowledge_articles
  where 1 - (embedding <=> query_embedding) > match_threshold
  order by (embedding <=> query_embedding)
  limit match_count;
$$;

-- ── Workflows ─────────────────────────────────────────────
create table if not exists workflows (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  description text,
  trigger_type text,
  active      boolean default true,
  run_count   integer default 0,
  avg_time_ms integer default 0,
  created_at  timestamptz default now()
);

-- ── Analytics events ──────────────────────────────────────
create table if not exists analytics_events (
  id          uuid primary key default uuid_generate_v4(),
  event_type  text not null,
  session_id  uuid,
  ticket_id   text,
  metadata    jsonb,
  created_at  timestamptz default now()
);

-- ── Enable Realtime ───────────────────────────────────────
alter publication supabase_realtime add table messages;
alter publication supabase_realtime add table tickets;
alter publication supabase_realtime add table sessions;

-- ── Row Level Security ────────────────────────────────────
alter table sessions enable row level security;
alter table messages enable row level security;
alter table tickets enable row level security;

-- Allow authenticated users to read/write
create policy "Authenticated access" on sessions for all using (auth.role() = 'authenticated');
create policy "Authenticated access" on messages for all using (auth.role() = 'authenticated');
create policy "Authenticated access" on tickets for all using (auth.role() = 'authenticated');
create policy "Public read knowledge" on knowledge_articles for select using (true);
