# devterview

Portal de preparação para entrevistas técnicas de desenvolvedores: simuladores, banco de perguntas
comentadas e trilhas de estudo, organizados por tema, stack e senioridade. Monetizado por tráfego
orgânico + ads — não é um SaaS de assinatura (ver [`docs/product-spec.md`](docs/product-spec.md)
para o porquê dessa escolha).

## Nome

O projeto começou como "MyGenda", depois "DevInterview Lab" — nenhum dos dois ficou. `devterview`
(dev + interview) foi escolhido por ser curto, fácil de falar/lembrar, e por não colidir com produtos
existentes (`devinterview.io` já existe com um conceito parecido; `Interviewly` já é um app na App
Store; `devterview` estava livre na checagem feita).

## Stack

Bun + Turborepo (monorepo) · **Supabase** (Postgres gerenciado) · TanStack Start (SSR) ·
Tailwind CSS v4 · Elysia (`apps/api`, REST opcional). Detalhes e porquês em
[`docs/architecture.md`](docs/architecture.md).

## Rodando localmente

Precisa de **Docker** (Supabase local) e da CLI do Supabase.

```bash
bun install

supabase start            # portas remapeadas p/ 553xx em supabase/config.toml
supabase db reset         # aplica supabase/migrations/

cp apps/web/.env.example apps/web/.env    # preencha VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
cp apps/api/.env.example apps/api/.env    # (`supabase status` mostra os valores)

SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... bun run --cwd packages/data seed

bun run dev               # web (3000) + api (4000) — ou `bun run dev:web` só o site
```

Comandos úteis: `bun run typecheck` · `bun run test` · `bun run build` ·
`bun run dev:api` / `bun run dev:web`.

## Estrutura

```
apps/
  api/     Elysia — REST em /api/* + `type App` pro Eden Treaty. Opcional (o site não depende dela).
  web/     TanStack Start — SSR, file-based routing. Loaders chamam packages/data direto.
packages/
  data/        queries.ts (Supabase, tipado) + scoring.ts (puro) + tipos.
               Conteúdo-fonte em src/{themes,stacks,questions,simulators,tracks}.ts; seed.ts grava no banco.
  api-client/  Cliente Eden Treaty tipado — só pra quem consome a REST.
supabase/      config.toml + migrations/ (schema + RLS + grants).
docs/          Especificação de produto, arquitetura, modelo de dados, roadmap, deploy.
.claude/skills/  Ferramentas do agente — ver docs/skills.md.
```

## Docs

- [`docs/product-spec.md`](docs/product-spec.md) — visão de produto, escopo do MVP, o que ficou de fora.
- [`docs/architecture.md`](docs/architecture.md) — decisões técnicas e como rodar.
- [`docs/data-model.md`](docs/data-model.md) — schema de `Question`/`Simulator`/etc e a fórmula de scoring.
- [`docs/roadmap.md`](docs/roadmap.md) — plano de desenvolvimento por fases.
- [`docs/deploy.md`](docs/deploy.md) — como publicar (Supabase + um deploy só na Vercel) e as variáveis de ambiente.
- [`docs/skills.md`](docs/skills.md) — as skills do projeto e quando cada uma deve disparar.

## Skills

Este repositório carrega skills próprias em `.claude/skills/` — não são do usuário, são do projeto:
qualquer agente que trabalhar neste código deve carregá-las automaticamente conforme a tarefa (design
de UI, animação, revisão de conversão, expansão de plano). Lista completa e gatilho de cada uma em
[`docs/skills.md`](docs/skills.md).
