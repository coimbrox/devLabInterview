# Arquitetura técnica

## Stack

| Camada | Tecnologia | Motivo |
| --- | --- | --- |
| Monorepo | Turborepo + Bun workspaces | Cache de build/typecheck por pacote, `--filter` pra rodar só o que mudou. |
| Runtime | Bun | Runtime + package manager único, `bun --watch` sem ferramenta extra em dev. |
| Conteúdo | Arrays TypeScript em `packages/data` (bundlados no app) | Conteúdo estático (muda só via PR). Zero infra, latência zero, um deploy só na Vercel. Ver "Por que bundlado". |
| Acesso a dados | `packages/data/src/queries.ts` | Funções síncronas tipadas que filtram os arrays e devolvem exatamente a forma que cada página/rota precisa. Se um dia virar banco, só este arquivo muda. |
| API (opcional) | [Elysia](https://elysiajs.com) em `apps/api` | As mesmas queries expostas como REST em `/api/*` + `type App` pro Eden Treaty. O site **não depende dela** — o `apps/web` importa `packages/data` direto. |
| Frontend | [TanStack Start](https://tanstack.com/start) (React, SSR, file-based routing) | SSR real (bom pra SEO) + roteamento tipado + loaders por rota que chamam `packages/data` direto. |
| Estilo | Tailwind CSS v4 (`@tailwindcss/vite`, tokens via `@theme` em `styles.css`) | Sem `tailwind.config.js` — tokens de design (cor, fonte) viram utilities automaticamente. |
| Pagamento | Stripe (**ainda não adicionado ao código**) | Ver [`product-spec.md`](./product-spec.md) — o modelo de negócio é ads, não assinatura. Entra só quando uma fase de monetização direta for decidida (ver `roadmap.md`). |

## Layout do monorepo

```
devterview/
├── apps/
│   ├── api/             # Elysia — porta 4000, OPCIONAL (REST /api/* + `type App`). O site não usa.
│   └── web/             # TanStack Start SSR — porta 3000. Loaders chamam packages/data direto.
├── packages/
│   ├── data/            # Conteúdo em src/{themes,stacks,questions,simulators,tracks}.ts
│   │                    # + queries.ts (filtra os arrays) + scoring.ts (puro) + tipos.
│   └── api-client/      # `createApiClient(baseUrl)` — Eden Treaty tipado com `App` do apps/api.
│                        # Só pra quem quer consumir a REST; o apps/web não usa.
├── .claude/skills/      # Ver docs/skills.md
└── docs/
```

Cada pacote/app declara sua dependência de workspace via `"workspace:*"` no `package.json` —
`bun install` resolve os symlinks.

## Fluxo de dados

```
packages/data/src/{themes,stacks,questions,simulators,tracks}.ts   (arrays TypeScript)
        │
        ▼
packages/data/src/queries.ts — getThemePage(), getQuestions(), submitSimulation(), ...
        │                       (scoreSimulation é PURO: recebe as perguntas já resolvidas)
        ├────────────────────────────────► apps/web (TanStack Start)
        │                                    - loaders de rota (SSR e navegação client-side)
        │                                    - submit do simulador pontua no cliente (função pura)
        │
        └──► apps/api (Elysia, opcional) — reexpõe as mesmas funções como REST + exporta `type App`
```

O `apps/web` importa `@devterview/data` direto (o conteúdo entra no bundle), então **um deploy só na
Vercel** publica o site inteiro — sem processo separado pra hospedar. O `apps/api` fica no repo pra
quem quiser a REST tipada localmente (`bun run dev:api`), mas o site não depende dele.

## Por que bundlado (e não um banco)

O conteúdo é **estático**: 15 temas, 24 stacks, ~306 perguntas que só mudam quando alguém edita
`packages/data/src/*.ts` e abre um PR. Botar isso num banco adicionaria um hop de rede, uma conta e
um ponto de falha pra resolver um problema (deploy) que o bundle resolve com menos:

- **Zero infra.** `bun install && bun run dev` e pronto; publicar = 1 projeto Vercel.
- **Latência zero** no SSR (sem round-trip a um banco por request).
- **`content.test.ts`** valida a integridade referencial dos arrays no CI.

`scoreSimulation` é uma função pura `(answers, questions)` — o submit do simulador nem toca dado
externo, as perguntas já vieram no loader.

**Quando um banco fizer sentido:** Fase 5 (login + progresso salvo). Aí `packages/data/src/queries.ts`
é o único arquivo que muda de implementação; as assinaturas (e os callers) ficam iguais.

## Rodando localmente

```bash
bun install
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
bun run dev            # web (3000) + api (4000) — ou `bun run dev:web` só o site
```

## Decisões que ficaram de fora (de propósito)

- **Banco de dados** — ver "Por que bundlado". Entra na Fase 5.
- **Autenticação/progresso salvo** — o site não tem login; scoring é calculado no cliente e não
  persiste.
- **Stripe** — não entra no código até existir uma decisão real de monetização direta (ver roadmap).
