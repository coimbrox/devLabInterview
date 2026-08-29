-- devterview — schema de conteúdo (temas, stacks, perguntas, simuladores, trilhas).
-- Espelha packages/data/src/types.ts. Tudo é conteúdo público de leitura;
-- escrita só pelo service_role (o seed em packages/data/src/seed.ts).
--
-- `sort_order` preserva a ordem em que os itens apareciam nos arrays TypeScript
-- originais (a ordem importa na exibição).

create table if not exists themes (
  slug              text primary key,
  name              text not null,
  short_description text not null,
  intro             text not null,
  icon              text not null,
  related_stacks    text[] not null default '{}',
  sort_order        int  not null default 0
);

create table if not exists stacks (
  slug              text primary key,
  name              text not null,
  category          text not null check (category in ('linguagem','frontend','backend','banco-de-dados','infra')),
  short_description text not null,
  intro             text not null,
  icon              text not null,
  related_themes    text[] not null default '{}',
  sort_order        int  not null default 0
);

create table if not exists questions (
  slug                 text primary key,
  title                text not null,
  question             text not null,
  expected_answer      text not null,
  short_answer         text not null,
  explanation          text not null,
  category             text not null,
  theme                text not null references themes(slug),
  stack                text references stacks(slug),
  difficulty           text not null check (difficulty in ('facil','medio','dificil')),
  seniority            text not null check (seniority in ('junior','pleno','senior')),
  tags                 text[] not null default '{}',
  answer_type          text not null check (answer_type in ('multiple_choice','open_text','flashcard','scenario')),
  estimated_time       int  not null,
  options              jsonb,
  follow_up_questions  text[] not null default '{}',
  related_questions    text[] not null default '{}',
  sort_order           int  not null default 0
);

create index if not exists questions_theme_idx     on questions (theme);
create index if not exists questions_stack_idx     on questions (stack);
create index if not exists questions_seniority_idx on questions (seniority);

create table if not exists simulators (
  slug              text primary key,
  title             text not null,
  short_description text not null,
  intro             text not null,
  theme             text references themes(slug),
  stack             text references stacks(slug),
  seniority         text not null check (seniority in ('junior','pleno','senior')),
  question_count    int  not null,
  estimated_minutes int  not null,
  question_slugs    text[] not null,
  sort_order        int  not null default 0
);

create table if not exists tracks (
  slug        text primary key,
  title       text not null,
  description text not null,
  seniority   text not null check (seniority in ('junior','pleno','senior')),
  steps       jsonb not null,
  sort_order  int  not null default 0
);

-- ---------- Row Level Security: leitura pública, escrita só service_role ----------
alter table themes     enable row level security;
alter table stacks     enable row level security;
alter table questions  enable row level security;
alter table simulators enable row level security;
alter table tracks     enable row level security;

create policy "public read themes"     on themes     for select using (true);
create policy "public read stacks"     on stacks     for select using (true);
create policy "public read questions"  on questions  for select using (true);
create policy "public read simulators" on simulators for select using (true);
create policy "public read tracks"     on tracks     for select using (true);

-- Grants para os roles do PostgREST (leitura pública via anon; escrita do seed via service_role).
grant usage on schema public to anon, authenticated, service_role;
grant select on themes, stacks, questions, simulators, tracks to anon, authenticated;
grant all    on themes, stacks, questions, simulators, tracks to service_role;
