# Deploy

## O ponto que decide tudo: são dois serviços

O devterview roda como **dois processos separados** (ver [`architecture.md`](./architecture.md)):

- `apps/web` — TanStack Start (SSR). É o que o usuário acessa.
- `apps/api` — Elysia. Serve `/api/*` a partir de `packages/data` (in-memory).

O `apps/web` **não** embute os dados — os loaders de rota chamam a API por HTTP
(`VITE_API_URL`). Então publicar só o `apps/web` na Vercel **não é suficiente**: a
API precisa estar hospedada em algum lugar acessível, e `VITE_API_URL` apontando
pra ela.

## Opção recomendada: web na Vercel + API no Render

### 1. API (`apps/api`) no Render

Há um `render.yaml` na raiz (Blueprint). No Render: **New → Blueprint**, aponta
pro repo, ele cria o Web Service `devterview-api` com:

- `buildCommand: bun install` — roda da raiz, então o workspace `@devterview/data` resolve
- `startCommand: bun apps/api/src/index.ts`
- `healthCheckPath: /api/health`
- `BUN_VERSION` fixado

Depois de criar, copie a URL pública (ex: `https://devterview-api.onrender.com`).

**Variáveis de ambiente no Render:**

```
WEB_ORIGIN = https://<seu-dominio-vercel>   # restringe o CORS ao web; sem ela, libera geral
```

`PORT` é injetado pelo Render — o Elysia já lê `process.env.PORT`.

> Sem `render.yaml`: qualquer host que rode Bun serve (Railway, Fly.io). Build
> `bun install`, start `bun apps/api/src/index.ts`.

### 2. Web (`apps/web`) na Vercel

Configuração do projeto Vercel:

| Campo | Valor |
| --- | --- |
| Root Directory | `apps/web` |
| Framework Preset | TanStack Start (auto-detectado) |
| Install Command | `bun install` (rodar da raiz — a Vercel resolve o workspace pelo `bun.lock` na raiz) |
| Build Command | `bun run build` (roda `generate-sitemap.ts` + `vite build`) |
| Output | detectado pelo preset |

Variáveis de ambiente (Production e Preview):

```
VITE_API_URL   = https://<sua-api>          # URL pública da API do passo 1
VITE_SITE_URL  = https://<seu-dominio>      # sem barra no final
SITE_URL       = https://<seu-dominio>      # usado pelo generate-sitemap no build
```

`bun run build` gera `public/sitemap.xml` e `public/robots.txt` com base em
`SITE_URL` — por isso ele precisa estar setado no ambiente de build da Vercel, não
só `VITE_SITE_URL`.

### 3. Checagem pós-deploy

- `https://<api>/api/health` → `{"ok":true,...}`
- `https://<dominio>/` carrega com dados (não só o esqueleto)
- `https://<dominio>/sitemap.xml` e `/robots.txt` com o domínio certo
- `curl -s https://<dominio>/perguntas/sql-joins-tipos | grep ld+json` → JSON-LD presente

## Alternativa: um serviço só (colapsar a API no web)

Como os dados são in-memory, dá pra o `apps/web` importar `@devterview/data`
direto nos loaders e dispensar o hop HTTP — um deploy só na Vercel, sem API
separada. Custo: perde a fronteira tipada que hoje deixa trocar `packages/data`
por um banco real sem tocar no front (decisão registrada em `architecture.md`).
Vale quando/ se a Fase 3 (Postgres) for adiada indefinidamente. Não está feito.

## CI

`.github/workflows/ci.yml` roda `typecheck` + `test` + `build` em PR e push na
`main`. Não faz deploy — a Vercel cuida disso pelo próprio GitHub integration.
