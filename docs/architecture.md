# Arquitetura técnica

## Stack

| Camada | Tecnologia | Motivo |
| --- | --- | --- |
| Monorepo | Turborepo + Bun workspaces | Cache de build/typecheck por pacote, `--filter` pra rodar só o que mudou. |
| Runtime | Bun | Runtime + package manager único, `bun --watch` sem ferramenta extra em dev. |
| API | [Elysia](https://elysiajs.com) | Type-safe end-to-end sem gerar nada — o tipo da API é o próprio código. |
| Cliente da API | [Eden Treaty](https://elysiajs.com/eden/overview) (`@elysiajs/eden`) | Client HTTP tipado a partir do `type App = typeof app` do Elysia — zero codegen, autocomplete de rota e payload. |
| Frontend | [TanStack Start](https://tanstack.com/start) (React, SSR, file-based routing) | SSR real (bom pra SEO) + roteamento tipado + loaders por rota. |
| Estilo | Tailwind CSS v4 (`@tailwindcss/vite`, tokens via `@theme` em `styles.css`) | Sem `tailwind.config.js` — tokens de design (cor, fonte) viram utilities automaticamente. |
| Pagamento | Stripe (**ainda não adicionado ao código**) | Ver [`product-spec.md`](./product-spec.md) — o modelo de negócio do MVP é ads, não assinatura. Entra como `apps/api` + `packages/payments` só quando uma fase de monetização direta for decidida (ver `roadmap.md`). |

## Layout do monorepo

```
devterview/
├── apps/
│   ├── api/            # Elysia — porta 4000, exporta `type App`
│   └── web/             # TanStack Start SSR — porta 3000, consome a API via Eden Treaty
├── packages/
│   ├── data/             # Fonte da verdade do conteúdo: temas, stacks, perguntas, simuladores,
│   │                     # trilhas e a lógica de scoring. In-memory nesta fase.
│   └── api-client/       # `createApiClient(baseUrl)` — wrapper fino sobre Eden Treaty tipado
│                         # com `App` do apps/api. Todo consumo de API no `apps/web` passa por aqui.
├── .claude/skills/       # Ver docs/skills.md
└── docs/
```

Cada pacote/app declara sua própria dependência de workspace via `"workspace:*"` no `package.json` —
`bun install` resolve os symlinks (`node_modules/@devterview/*` dentro de cada pacote que depende de
outro do monorepo).

## Fluxo de dados

```
packages/data (in-memory)
        │
        ▼
apps/api (Elysia)  ──── expõe rotas REST sob /api/*, exporta `type App`
        │
        ▼  (Eden Treaty, tipado)
packages/api-client
        │
        ▼
apps/web (TanStack Start)
    - loaders de rota chamam a API durante o SSR (Node/Bun, servidor)
    - componentes cliente (ex: submit do simulador) chamam a mesma API do browser
```

A API e o frontend rodam como **dois processos separados** (`turbo run dev` sobe os dois em
paralelo, ver `turbo.json`). Isso é proposital: no futuro, `packages/data` pode virar uma camada de
banco de verdade (Postgres, provavelmente — ver roadmap) trocando só o `apps/api`, sem tocar no
frontend, porque o contrato tipado (`App`) não muda.

## Por que in-memory agora

O MVP usa arrays TypeScript em `packages/data/src/*.ts` como banco de dados. Isso é uma escolha
deliberada de velocidade de execução, não uma limitação técnica descoberta depois:

- Zero setup de infra pra rodar o projeto localmente (`bun install && bun run dev` e pronto).
- O contrato da API (`apps/api/src/index.ts`) já é a interface real que um banco de verdade
  implementaria — trocar `packages/data` por queries Postgres/Drizzle não muda `apps/web` em nada,
  porque tudo passa pelo tipo `App` do Elysia via Eden Treaty.
- Custo: nada persiste entre reinícios do processo (progresso de simulação, por exemplo) — aceitável
  porque o MVP explicitamente não tem login nem progresso salvo (ver `product-spec.md`).

## Rodando localmente

```bash
bun install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
bun run dev            # sobe api (porta 4000) + web (porta 3000) em paralelo via turbo
```

Ou individualmente: `bun run dev:api` / `bun run dev:web`.

## Decisões que ficaram de fora do MVP (de propósito)

- **Banco de dados real** — ver acima.
- **Autenticação/progresso salvo** — o MVP não tem login; scoring é calculado e devolvido na hora,
  sem persistir.
- **Schema markup / sitemap dinâmico** — meta tags por página já existem via `head()`; JSON-LD e
  sitemap ficam pro roadmap (baixo esforço, alto valor de SEO — bom próximo passo).
- **Stripe** — fazia parte da stack original decidida pro projeto, mas não entra no código até
  existir uma decisão real de monetização direta (ver roadmap). O MVP é 100% grátis.
