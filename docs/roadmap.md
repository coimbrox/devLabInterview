# Roadmap de desenvolvimento

## Onde estamos

Site rodando ponta a ponta em **Supabase** (Postgres gerenciado) ↔ `packages/data/src/queries.ts`
↔ TanStack Start (SSR) ↔ Tailwind v4. O `apps/web` lê o Supabase direto (SSR e cliente), então é
**um deploy só na Vercel**; o `apps/api` (Elysia + `type App`) continua no repo como REST opcional.
`scoreSimulation` virou função pura. Home, tema, stack, simulador (fluxo completo verificado no
browser), biblioteca e pergunta individual — `typecheck` + `test` + `build` limpos.

15 temas, 24 stacks, 306 perguntas, 24 simuladores, 4 trilhas — todos os 15 temas com 10-14
perguntas, todas as 24 stacks com 6-9. A fonte da verdade continua sendo os arrays em
`packages/data/src/*.ts` (validados por `content.test.ts`); `seed.ts` grava no Supabase.

O tema **`ingles`** (Inglês para entrevista) + a rota `/desafios` já entraram: 7 desafios em inglês
(explicar projeto, defender trade-offs, system design em voz alta, STAR, vocabulário de incidente),
o simulador `ingles-tecnico` e a trilha `entrevista-em-ingles`. `/desafios` também reúne todos os
cenários abertos (`answer_type: "scenario"`) num hub só — antecipa parte da Fase 7.

## Fase 1 — Expansão de conteúdo (maior alavanca de SEO agora)

- [x] **15 temas** implementados (os 5 do MVP + inglês, algoritmos, testes, segurança, OO,
      cloud/DevOps, debugging, arquitetura, clean-code, apis).
- [x] **24 stacks** implementadas (React, Node.js, TypeScript, PostgreSQL, Docker, JavaScript,
      Python, Next.js, Java, Go, AWS, Angular, Vue, Svelte, C#/.NET, Kotlin, Rust, Flutter, Express,
      GraphQL, Kubernetes, MongoDB, MySQL, Redis).
- [x] **24 simuladores**, incluindo os do brief: JavaScript, TypeScript, Algoritmos, Testes, OO,
      Cloud/DevOps, Debugging, APIs, Arquitetura, Clean Code, Angular, C#/.NET, Flutter, Junior SQL,
      Senior Full Stack (o "Mid Frontend" do brief = `frontend-pleno`, que já existia).
- [x] Meta de ~13-15 perguntas por tema atingida: todos os 15 temas têm entre 10 e 14
      (frontend/backend passam de 30 contando as stack-scoped). 245 perguntas no total.
- [x] Todas as 24 stacks aprofundadas: 6-9 perguntas dedicadas cada (React 8, Node.js 9, TS 8, Postgres 8, resto 6-7).
- [ ] Revisar cada bloco novo de copy com a skill **marclou-review** antes de publicar (clareza,
      headline memorável, nada de "adjetivo em vez de número").

## Fase 2 — SEO técnico

- [x] JSON-LD via `head().scripts`: `QAPage` na página de pergunta, `FAQPage` na página de tema
      (`apps/web/src/lib/seo.ts` + as rotas `perguntas/$slug` e `temas/$slug`).
- [x] `sitemap.xml` + `robots.txt` gerados de `packages/data` em build-time
      (`apps/web/scripts/generate-sitemap.ts`, roda no `build`). Origem via `SITE_URL`.
- [ ] OG image dinâmica por página (tema/stack/pergunta) — tratar como thumbnail de YouTube, não
      decoração (ver skill **marclou-review**, princípio 5).
- [ ] Auditoria de Core Web Vitals (LCP/CLS) antes de ligar ads de verdade.
- [ ] Estender JSON-LD para a página de stack e para o simulador (`Quiz`/`LearningResource`).

## Fase 3 — Persistência real ✅

- [x] `packages/data` deixou de ser in-memory: agora consulta **Supabase** (Postgres gerenciado)
      via `@supabase/supabase-js` em `queries.ts`. Sem ORM — as queries são finas e tipadas na mão.
- [x] Schema em `supabase/migrations/0001_content_schema.sql` (tabelas + RLS de leitura pública +
      grants). `scoreSimulation` virou função pura.
- [x] `packages/data/src/seed.ts` grava os arrays-fonte no banco (upsert idempotente por `slug`).
- [x] `apps/web` lê o Supabase direto (SSR e cliente) → **um deploy só na Vercel**. `apps/api`
      (Elysia + `type App`) fica como REST opcional.
- [ ] Migrar de anon key + RLS pública para um esquema com policies mais finas quando entrar login
      (Fase 5) e escrita de progresso.

## Fase 4 — Monetização com ads

- [ ] Trocar `<AdSlot />` (placeholder) pela integração real (AdSense ou rede equivalente), lazy
      loaded, sem CLS.
- [ ] Analytics (pageviews, tempo de sessão, funil simulador iniciado → completado).
- [ ] Painel simples de quais páginas/temas geram mais sessão longa — para priorizar a Fase 1.

## Fase 5 — Conta e progresso (opcional, avaliar demanda antes)

- [ ] Login opcional (nunca obrigatório pra usar o simulador — ver `product-spec.md`).
- [ ] Progresso salvo entre simulações, histórico de score por tema/stack ao longo do tempo.

## Fase 6 — Decisão de monetização direta (checkpoint, não compromisso)

Antes de qualquer trabalho de Stripe: rodar a skill **revenue-centric-design** para avaliar se faz
sentido introduzir um tier pago (ex: simulados ilimitados, histórico avançado) sem canibalizar o
tráfego orgânico que sustenta o modelo de ads. Só then decidir se `apps/api` ganha rotas de billing.

## Fase 7 — Crescimento de conteúdo

- [ ] Blog/SEO hub como área própria (hoje as páginas de tema/stack já cobrem parte da intenção).
- [ ] Páginas de comparação dedicadas ("React interview questions vs Angular interview questions").
- [~] Variante em inglês do conteúdo — tema `ingles` + rota `/desafios` já entregam os desafios
      falados em inglês. Falta a variante *bilíngue das páginas de conteúdo existentes* (tema/stack
      em EN para SEO internacional).

## Item técnico transversal (fazer cedo, custa pouco)

- [x] Testes automatizados de `packages/data/src/scoring.ts` — Vitest, 15 casos cobrindo
      ponderação por dificuldade, score por categoria, pontos fortes/fracos, fronteiras de
      recomendação e slugs inexistentes (`packages/data/src/scoring.test.ts`). `bun run test`.
- [x] CI (GitHub Actions) rodando `typecheck` + `test` + `build` em push na `main` e em PRs
      (`.github/workflows/ci.yml`).
- [ ] Sempre que uma animação nova entrar na Fase 2 (OG image, transições de quiz), rodar
      **animate** pra implementar e **review-animations** pra revisar antes de mergear.
