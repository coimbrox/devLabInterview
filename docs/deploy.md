# Deploy

O conteúdo é bundlado no `apps/web` (ver [`architecture.md`](./architecture.md)), então publicar o
site é **um projeto Vercel e nada mais** — sem banco, sem API separada pra hospedar.

## Vercel (`apps/web`)

| Campo | Valor |
| --- | --- |
| Nome do projeto | `devlabinterview` |
| Root Directory | `apps/web` |
| Framework Preset | TanStack Start (auto-detectado) |
| Install Command | `bun install` (rodado da raiz — resolve o workspace pelo `bun.lock`) |
| Build Command | `bun run build` (roda `generate-sitemap.ts` + `vite build`) |

Variáveis de ambiente (Production **e** Preview):

```
VITE_SITE_URL = https://<seu-dominio>      # sem barra no final
SITE_URL      = https://<seu-dominio>      # usado pelo generate-sitemap no build
```

Só isso — não há segredo nem URL de banco. `bun run build` gera `public/sitemap.xml` e
`public/robots.txt` a partir dos arrays de `@devterview/data` usando `SITE_URL`.

### Via CLI

```bash
vercel link --project devlabinterview       # da raiz do repo; aponte Root Directory = apps/web
vercel env add VITE_SITE_URL production
vercel env add SITE_URL production
vercel deploy --prod
```

## Checagem pós-deploy

- `https://<dominio>/` carrega com dados (temas, stacks, perguntas em alta)
- `https://<dominio>/temas/algoritmos` e `/stacks/rust` renderizam a lista de perguntas
- um simulador completo mostra score no fim (pontuação client-side, função pura)
- `https://<dominio>/sitemap.xml` e `/robots.txt` com o domínio certo
- `curl -s https://<dominio>/perguntas/rust-ownership | grep ld+json` → JSON-LD presente

## Editar conteúdo

O conteúdo vive em `packages/data/src/{themes,stacks,questions,simulators,tracks}.ts`, versionado e
validado por `content.test.ts`. Depois de mudar:

```bash
bun run test          # valida integridade referencial (slugs, options de multiple_choice, ...)
git commit && git push
```

A Vercel redeploya sozinha no push (integração com o GitHub). Como o conteúdo é bundlado, **toda
mudança de conteúdo exige um redeploy** — não há edição em runtime (isso volta na Fase 5, com banco).

## CI

`.github/workflows/ci.yml` roda `typecheck` + `test` + `build` em PR e push na `main`. Não faz
deploy — a Vercel cuida disso pela integração com o GitHub.
