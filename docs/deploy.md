# Deploy

Site no ar: **https://devlabinterview.vercel.app** (projeto Vercel `devlabinterview`, conectado a
este repo — push na `main` publica produção; push em branch publica preview).

O conteúdo é bundlado no `apps/web` (ver [`architecture.md`](./architecture.md)) — sem banco, sem
segredo. O SSR do TanStack Start roda numa função serverless.

## Como está montado

- **`vercel.json`** (raiz): `installCommand`/`buildCommand` rodam da raiz do monorepo, `bun run build`
  gera `apps/web/dist/{client,server}`, o `dist/client` é servido estático e todo o resto é
  reescrito pra `/api`.
- **`api/index.ts`** (raiz — a Vercel exige `api/` na raiz do deploy): função Node que adapta
  `req`/`res` para `Request`/`Response` e chama o handler `fetch` de
  `apps/web/dist/server/server.js` (`import()` dinâmico porque a função é empacotada como CJS).
- Variáveis de ambiente (Production **e** Preview):
  ```
  VITE_SITE_URL = https://devlabinterview.vercel.app
  SITE_URL      = https://devlabinterview.vercel.app
  ```
  Só afetam URLs absolutas no JSON-LD e no `sitemap.xml` (gerado no build por
  `scripts/generate-sitemap.ts`).

## Recriar do zero

```bash
vercel link --project devlabinterview          # da raiz do repo
printf 'https://devlabinterview.vercel.app' | vercel env add VITE_SITE_URL production
printf 'https://devlabinterview.vercel.app' | vercel env add SITE_URL production
# (repita pra preview)
vercel deploy --prod
```

## Checagem pós-deploy

- `/` carrega com dados (15 temas, stacks, perguntas em alta)
- `/temas/algoritmos`, `/stacks/rust`, `/perguntas/rust-ownership` renderizam via SSR
- um simulador completo mostra score no fim (pontuação client-side)
- `/sitemap.xml` e `/robots.txt` com o domínio certo
- `/temas/nao-existe` → 404

## Editar conteúdo

`packages/data/src/{themes,stacks,questions,simulators,tracks}.ts`, validado por `content.test.ts`.
Como o conteúdo é bundlado, **toda mudança exige redeploy** (automático no push). Edição em runtime
volta na Fase 5, com banco.

## Nota sobre o SSR

TanStack Start 1.168 não tem adaptador de hospedagem, então `vite build` só emite
`dist/server/server.js` (um handler `fetch`) e `dist/client`. O `api/index.ts` faz a ponte. Quando
o projeto subir de versão do TanStack Start (que passou a ter presets de deploy / prerender), dá pra
trocar por prerender total (site 100% estático) ou pelo adaptador oficial da Vercel e aposentar o
`api/index.ts`.

## CI

`.github/workflows/ci.yml` roda `typecheck` + `test` + `build` em PR e push. Deploy é a Vercel.
