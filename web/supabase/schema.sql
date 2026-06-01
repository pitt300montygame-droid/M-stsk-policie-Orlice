create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  discord_id text unique,
  discord_name text,
  full_name text,
  rank text,
  rank_sort int default 99,
  call_sign text,
  departments text[] default '{}',
  active boolean default true,
  punishments int default 0,
  trainings int default 0,
  interventions int default 0,
  created_at timestamptz default now()
);

create table if not exists records (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  member_discord_id text,
  member_name text,
  raw_text text,
  channel_id text,
  message_id text unique,
  created_at timestamptz default now()
);

create table if not exists departments (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  leader text,
  deputy text,
  created_at timestamptz default now()
);

insert into departments (name, leader, deputy) values
('Dopravní družstvo','Petr Roubal','David Ondrej'),
('Pořádková jednotka','Mgr. PhDr. Petr Slončík MBA',null),
('Operační důstojníci','František Dohnal',null)
on conflict (name) do nothing;
