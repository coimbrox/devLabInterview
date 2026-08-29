# Roadmap de desenvolvimento

## Onde estamos

MVP funcional rodando ponta a ponta: Elysia (API) ↔ Eden Treaty ↔ TanStack Start (SSR) ↔ Tailwind v4,
com `packages/data` in-memory. Home, tema, stack, simulador (fluxo completo com scoring), biblioteca
de perguntas e página de pergunta individual — todos testados com `bun run typecheck` limpo em todos
os pacotes e smoke test manual dos servidores (`/api/health`, submit de simulação, SSR das 6 rotas).

15 temas, 24 stacks, 245 perguntas, 24 simuladores, 4 trilhas — cobertura crescente, ainda não completa
(o brief original pedia 15 temas × 24 stacks). O modelo de dados já suporta a expansão sem mudança de
código — é trabalho de conteúdo, não de engenharia. `packages/data/src/content.test.ts` valida a
integridade referencial (slugs de simulador/trilha/relacionadas, options de multiple_choice, etc.).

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
- [x] Stacks mais buscadas aprofundadas: React (8), Node.js (9), TypeScript (8), Python (7);
      as outras 20 stacks têm 3 perguntas dedicadas cada — próximas a engrossar.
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

## Fase 3 — Persistência real

- [ ] Trocar `packages/data` de arrays in-memory para um banco de verdade (Postgres é o candidato
      natural, dado o resto da stack) sem quebrar o contrato de `apps/api` — ver `architecture.md`.
- [ ] Decidir ORM (Drizzle é o que mais combina com o resto da stack tipada) — **usar a skill
      `grill-me` antes de comprometer essa decisão**, é cara de reverter depois.
- [ ] Migração de seed a partir dos arrays atuais (viram o seed inicial do banco).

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
