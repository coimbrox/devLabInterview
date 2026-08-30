# Deploy

**Um serviço só:** o `apps/web` lê o Supabase direto (SSR e cliente), então publicar o site =
1 projeto Vercel + 1 projeto Supabase. O `apps/api` (Elysia) **não precisa ser hospedado** — fica
no repo só pra quem quiser a REST tipada localmente.

## 1. Supabase (banco)

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Linke o repo e aplique as migrations:
   ```bash
   supabase link --project-ref <ref-do-projeto>
   supabase db push        # aplica supabase/migrations/0001_content_schema.sql
   ```
3. Rode o seed uma vez (pega a **service role key** em Settings → API):
   ```bash
   SUPABASE_URL=https://<ref>.supabase.co \
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key> \
   bun run --cwd packages/data seed
   ```
   É idempotente (upsert por `slug`) — rode de novo sempre que o conteúdo em `packages/data` mudar.
4. Anote a **Project URL** e a **anon key** (Settings → API) pro passo 2.

> As tabelas têm RLS com `select` público; escrita só com a service role. A anon key é segura no
> bundle do cliente — é assim que o Supabase foi desenhado.

## 2. Web (`apps/web`) na Vercel

| Campo | Valor |
| --- | --- |
| Nome do projeto | `devlabinterview` |
| Root Directory | `apps/web` |
| Framework Preset | TanStack Start (auto-detectado) |
| Install Command | `bun install` (da raiz — resolve o workspace pelo `bun.lock`) |
| Build Command | `bun run build` (roda `generate-sitemap.ts` + `vite build`) |

Variáveis de ambiente (Production **e** Preview):

```
VITE_SUPABASE_URL       = https://<ref>.supabase.co
VITE_SUPABASE_ANON_KEY  = <anon-key>
VITE_SITE_URL           = https://<seu-dominio>      # sem barra no final
SITE_URL                = https://<seu-dominio>      # usado pelo generate-sitemap no build
```

`bun run build` gera `public/sitemap.xml` e `public/robots.txt` a partir dos arrays de
`@devterview/data/seed` usando `SITE_URL` — por isso ele precisa estar no ambiente de build.

## 3. Checagem pós-deploy

- `https://<dominio>/` carrega com dados (temas, stacks, perguntas em alta)
- `https://<dominio>/temas/algoritmos` e `/stacks/rust` renderizam a lista de perguntas
- um simulador completo mostra score no fim (a pontuação é client-side, função pura)
- `https://<dominio>/sitemap.xml` e `/robots.txt` com o domínio certo
- `curl -s https://<dominio>/perguntas/rust-ownership | grep ld+json` → JSON-LD presente

## Editar conteúdo depois

O conteúdo é editado em `packages/data/src/{themes,stacks,questions,simulators,tracks}.ts`
(fonte da verdade, versionada, validada por `content.test.ts`). Depois de mudar:

```bash
bun run test                      # valida integridade referencial
SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... bun run --cwd packages/data seed
```

O site reflete na hora (não precisa redeploy da Vercel), mas o `sitemap.xml` só atualiza no
próximo build — então vale um redeploy quando adicionar/remover páginas.

## CI

`.github/workflows/ci.yml` roda `typecheck` + `test` + `build` em PR e push na `main`. Não faz
deploy — a Vercel cuida disso pela integração com o GitHub.
