# Deploy

## O ponto que decide tudo: são dois serviços

O devterview roda como **dois processos separados** (ver [`architecture.md`](./architecture.md)):

- `apps/web` — TanStack Start (SSR). É o que o usuário acessa.
- `apps/api` — Elysia. Serve `/api/*` a partir de `packages/data` (in-memory).

O `apps/web` **não** embute os dados — os loaders de rota chamam a API por HTTP
(`VITE_API_URL`). Então publicar só o `apps/web` na Vercel **não é suficiente**: a
API precisa estar hospedada em algum lugar acessível, e `VITE_API_URL` apontando
pra ela.

## Opção recomendada: web na Vercel + API num host Bun

### 1. API (`apps/api`)

Elysia roda melhor em Bun. Hosts que servem Bun com `bun run start` sem config
extra: Railway, Render, Fly.io. O comando é `bun run start` (já existe em
`apps/api/package.json`), porta via `PORT`.

CORS já está ligado (`@elysiajs/cors` em `apps/api/src/index.ts`), então o
`apps/web` em outro domínio consegue chamar.

> Alternativa: um segundo projeto Vercel com runtime Bun apontando pra
> `apps/api`. Funciona, mas o host Bun dedicado é mais previsível hoje.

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
