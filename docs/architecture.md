# Arquitetura técnica

## Stack

| Camada | Tecnologia | Motivo |
| --- | --- | --- |
| Monorepo | Turborepo + Bun workspaces | Cache de build/typecheck por pacote, `--filter` pra rodar só o que mudou. |
| Runtime | Bun | Runtime + package manager único, `bun --watch` sem ferramenta extra em dev. |
| Banco de dados | [Supabase](https://supabase.com) (Postgres gerenciado) | Conteúdo em tabelas com RLS de leitura pública; um deploy só na Vercel (o `apps/web` lê o Supabase direto). Migrations em `supabase/migrations/`. |
| Acesso a dados | `@supabase/supabase-js` em `packages/data/src/queries.ts` | Funções assíncronas tipadas que devolvem exatamente as formas que cada página/rota precisa. |
| API (opcional) | [Elysia](https://elysiajs.com) em `apps/api` | Mesmas queries expostas como REST em `/api/*` + `type App` pro Eden Treaty. Não é necessária pra rodar o site — o `apps/web` não depende dela. |
| Frontend | [TanStack Start](https://tanstack.com/start) (React, SSR, file-based routing) | SSR real (bom pra SEO) + roteamento tipado + loaders por rota que chamam `packages/data` direto. |
| Estilo | Tailwind CSS v4 (`@tailwindcss/vite`, tokens via `@theme` em `styles.css`) | Sem `tailwind.config.js` — tokens de design (cor, fonte) viram utilities automaticamente. |
| Pagamento | Stripe (**ainda não adicionado ao código**) | Ver [`product-spec.md`](./product-spec.md) — o modelo de negócio do MVP é ads, não assinatura. Entra como `apps/api` + `packages/payments` só quando uma fase de monetização direta for decidida (ver `roadmap.md`). |

## Layout do monorepo

```
devterview/
├── apps/
│   ├── api/             # Elysia — porta 4000, opcional (REST + `type App`). Lê o Supabase.
│   └── web/             # TanStack Start SSR — porta 3000. Loaders chamam packages/data direto.
├── packages/
│   ├── data/            # queries.ts (Supabase, tipado) + scoring.ts (puro) + tipos.
│   │                    # `@devterview/data/seed` expõe os arrays-fonte + seed.ts (grava no banco).
│   └── api-client/      # `createApiClient(baseUrl)` — Eden Treaty tipado com `App` do apps/api.
│                        # Só pra quem quer consumir a REST; o apps/web não usa mais.
├── supabase/
│   ├── config.toml      # portas locais remapeadas p/ 553xx (coexiste com outros projetos)
│   └── migrations/      # 0001_content_schema.sql — tabelas + RLS + grants
├── .claude/skills/      # Ver docs/skills.md
└── docs/
```

Cada pacote/app declara sua própria dependência de workspace via `"workspace:*"` no `package.json` —
`bun install` resolve os symlinks (`node_modules/@devterview/*` dentro de cada pacote que depende de
outro do monorepo).

## Fluxo de dados

```
Supabase (Postgres gerenciado) — tabelas com RLS de leitura pública
        │
        ▼  @supabase/supabase-js (anon key)
packages/data/src/queries.ts — getThemePage(), getQuestions(), submitSimulation(), ...
        │                       (scoreSimulation é PURO: recebe as perguntas já resolvidas)
        ├────────────────────────────────► apps/web (TanStack Start)
        │                                    - loaders de rota (SSR e navegação client-side)
        │                                    - submit do simulador pontua no cliente (função pura)
        │
        └──► apps/api (Elysia, opcional) — reexpõe como REST /api/* + exporta `type App`
```

O `apps/web` fala com o Supabase **direto** (SSR e cliente), então **um deploy só na Vercel**
publica o site inteiro — sem processo de API separado pra hospedar. O `apps/api` continua no repo
pra quem quiser a REST tipada localmente (`bun run dev:api`), mas o site não depende dele.

## Por que Supabase

- **Um serviço só.** O `apps/web` lê o banco direto; publicar = 1 projeto Vercel + o Supabase.
- **Postgres de verdade** desde já: prepara a Fase 5 (login/progresso via Supabase Auth) sem outra
  migração, e conteúdo pode ser editado sem redeploy.
- **RLS**: as tabelas de conteúdo têm política de `select` público; escrita só com a service role
  (o `packages/data/src/seed.ts`). A anon key vai no bundle do cliente — é o design do Supabase.
- **A fonte da verdade do conteúdo continua sendo código** (`packages/data/src/{themes,stacks,
  questions,simulators,tracks}.ts`), versionado e validado por `content.test.ts`. O `seed.ts` grava
  esses arrays no banco (upsert idempotente).

`scoreSimulation` foi separado do acesso a dados (agora é uma função pura `(answers, questions)`),
então o submit do simulador nem precisa ir ao banco — as perguntas já vieram no loader.

## Rodando localmente

```bash
bun install

# 1. Supabase local (precisa de Docker). Portas remapeadas p/ 553xx em supabase/config.toml.
supabase start
supabase db reset            # aplica supabase/migrations/

# 2. Envs — `supabase start`/`supabase status` mostram API URL, anon key e service role key
cp apps/web/.env.example apps/web/.env    # preencha VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
cp apps/api/.env.example apps/api/.env

# 3. Seed (service role key)
SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... bun run --cwd packages/data seed

# 4. Subir
bun run dev            # web (3000) + api (4000) em paralelo — ou `bun run dev:web` só o site
```

## Decisões que ficaram de fora do MVP (de propósito)

- **Autenticação/progresso salvo** — o site não tem login; scoring é calculado no cliente e não
  persiste. O Supabase já está no lugar pra a Fase 5 (Supabase Auth + tabelas de progresso).
- **Schema markup / sitemap dinâmico** — meta tags por página já existem via `head()`; JSON-LD e
  sitemap ficam pro roadmap (baixo esforço, alto valor de SEO — bom próximo passo).
- **Stripe** — fazia parte da stack original decidida pro projeto, mas não entra no código até
  existir uma decisão real de monetização direta (ver roadmap). O MVP é 100% grátis.
