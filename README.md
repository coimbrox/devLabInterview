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

Bun + Turborepo (monorepo) · Elysia (API) · Eden Treaty (cliente HTTP tipado, zero codegen) ·
TanStack Start (SSR) · Tailwind CSS v4. Detalhes e porquês em
[`docs/architecture.md`](docs/architecture.md).

## Rodando localmente

```bash
bun install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
bun run dev
```

- API: http://localhost:4000 (`/api/health` pra checar que subiu)
- Web: http://localhost:3000

Comandos úteis: `bun run typecheck` (todos os pacotes via Turborepo), `bun run build`,
`bun run dev:api` / `bun run dev:web` (só um dos dois).

## Estrutura

```
apps/
  api/     Elysia — rotas REST em /api/*, exporta o tipo da API pro Eden Treaty
  web/     TanStack Start — SSR, file-based routing, consome a API via packages/api-client
packages/
  data/        Conteúdo (temas, stacks, perguntas, simuladores, trilhas) + lógica de scoring.
               In-memory por enquanto — ver docs/architecture.md.
  api-client/  Cliente Eden Treaty tipado, único ponto de acesso à API a partir do frontend.
docs/          Especificação de produto, arquitetura, modelo de dados, roadmap.
.claude/skills/  Ferramentas do agente — ver docs/skills.md.
```

## Docs

- [`docs/product-spec.md`](docs/product-spec.md) — visão de produto, escopo do MVP, o que ficou de fora.
- [`docs/architecture.md`](docs/architecture.md) — decisões técnicas e como rodar.
- [`docs/data-model.md`](docs/data-model.md) — schema de `Question`/`Simulator`/etc e a fórmula de scoring.
- [`docs/roadmap.md`](docs/roadmap.md) — plano de desenvolvimento por fases.
- [`docs/deploy.md`](docs/deploy.md) — como publicar (web na Vercel + API num host Bun) e as variáveis de ambiente.
- [`docs/skills.md`](docs/skills.md) — as skills do projeto e quando cada uma deve disparar.

## Skills

Este repositório carrega skills próprias em `.claude/skills/` — não são do usuário, são do projeto:
qualquer agente que trabalhar neste código deve carregá-las automaticamente conforme a tarefa (design
de UI, animação, revisão de conversão, expansão de plano). Lista completa e gatilho de cada uma em
[`docs/skills.md`](docs/skills.md).
