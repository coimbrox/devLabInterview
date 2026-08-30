# Especificação de produto — devterview

> Adaptado do brief original ("DevInterview Lab" / projeto batizado inicialmente como "MyGenda").
> Nome final do produto: **devterview** — ver justificativa em [`../README.md`](../README.md#nome).

## Visão do produto

O devterview é um portal de **preparação para entrevistas técnicas de desenvolvedores**: simuladores,
banco de perguntas comentadas, trilhas de estudo e conteúdo indexável por tema, stack e senioridade.

O modelo de negócio principal **não é assinatura** — é tráfego orgânico + anúncios, com o produto
pensado como conteúdo interativo altamente escalável (muitas páginas indexáveis, sessões longas). Isso
está deliberadamente em tensão com a ideia original de "SaaS": aqui, grátis e sem cadastro obrigatório
*é* a estratégia, não uma limitação do MVP.

## Objetivo principal

- Atrair tráfego orgânico (SEO técnico, long tail)
- Aumentar pageviews e duração de sessão
- Gerar páginas indexáveis por tema × stack × senioridade
- Monetizar com anúncios sem destruir a experiência
- (Fase futura, fora do MVP) monetização direta — ver [`roadmap.md`](./roadmap.md)

## Público-alvo

Devs júnior, pleno e sênior se preparando para entrevistas técnicas — frontend, backend, full stack,
mobile, dados e QA — incluindo quem quer treinar comunicação/inglês técnico para entrevista.

## Arquitetura de conteúdo

**Temas** (15 implementados, alinhado ao brief original): SQL e banco de dados, System design,
Frontend, Backend, Comportamental/RH, Inglês para entrevista, Algoritmos e estruturas de dados,
Testes automatizados, Segurança de aplicação, Orientação a objetos, Cloud e DevOps, Debugging,
Arquitetura de software, Código limpo, Design de APIs. Novos temas continuam sendo só conteúdo —
nenhuma mudança de código (ver [`data-model.md`](./data-model.md)).

**Stacks** (24 implementadas, alinhado ao brief original): React, Node.js, TypeScript, PostgreSQL,
Docker, JavaScript, Python, Next.js, Java, Go, AWS, Angular, Vue, Svelte, C#/.NET, Kotlin, Rust,
Flutter/Dart, Express, GraphQL, Kubernetes, MongoDB, MySQL, Redis — mesmo raciocínio de extensão
incremental.

**Senioridades**: júnior, pleno, sênior — todas implementadas.

**Formatos de conteúdo** implementados no MVP: simulador de entrevista, quiz técnico, flashcards,
perguntas e respostas comentadas, trilhas de estudo. **Não implementado no MVP** (ver roadmap):
desafios práticos com editor de código, páginas de comparação dedicadas tipo "React vs Angular",
artigos de blog/SEO hub separados — o essencial de SEO já está coberto pelas páginas de tema/stack em
si, que têm texto útil, FAQ e interlinking.

## Estrutura do site (implementada)

1. **Home** (`/`) — hero com demo real do produto (não mockup genérico), busca, acesso por tema,
   stack e senioridade, simuladores populares, trilhas, perguntas em alta, bloco de SEO, CTA final.
2. **Página de tema** (`/temas/:slug`) — introdução, principais perguntas, simuladores relacionados,
   FAQ, stacks relacionadas.
3. **Página de stack** (`/stacks/:slug`) — visão geral, perguntas mais cobradas, tópicos por
   senioridade, desafios práticos (cenários abertos), temas relacionados.
4. **Página de simulador** (`/simulador/:slug`) — intro, configuração (perguntas/nível/tempo
   estimado), fluxo em etapas com temporizador, resultado com score e recomendação.
5. **Biblioteca de perguntas** (`/perguntas`) — filtros por tema/stack/senioridade, paginação.
6. **Página de pergunta individual** (`/perguntas/:slug`) — resposta esperada, explicação,
   follow-ups e relacionadas.

Não implementado nesta fase: blog/SEO hub como área separada, páginas de comparação dedicadas,
páginas por cargo/empresa dedicadas — o formato tema+stack já cobre a intenção de SEO dessas páginas.

## Modelo de pergunta

Ver [`data-model.md`](./data-model.md) para o schema completo (`Question`, `Theme`, `Stack`,
`Simulator`, `Track`) e a fórmula de scoring.

## Tipos de experiência implementados

1. **Quiz objetivo** (`multiple_choice`) — correção imediata, explicação curta.
2. **Pergunta aberta** (`open_text`) — mostra resposta esperada, autoavaliação (acertei/não acertei).
3. **Cenário** (`scenario`) — mesmo fluxo de autoavaliação, usado para desafios práticos e system
   design.
4. **Flashcard** (`flashcard`) — vira o card, autoavaliação (sabia/não sabia).

## Lógica de scoring

Peso por dificuldade (fácil=1, médio=2, difícil=3), score total ponderado, score por categoria,
pontos fortes (≥70%) e fracos (<40%), recomendação:

- **< 40%** → "precisa reforçar a base"
- **40–70%** → "nível intermediário"
- **> 70%** → "pronto para entrevistas desse nível"

Implementação: [`packages/data/src/scoring.ts`](../packages/data/src/scoring.ts).

## SEO e monetização

- URLs amigáveis por tema/stack/pergunta/simulador (já implementado)
- Meta title/description por página via `head()` do TanStack Router (já implementado)
- Interlinking entre tema ↔ stack ↔ pergunta ↔ simulador (já implementado)
- Texto útil além da interação (intros, FAQ) em toda página de tema/stack (já implementado)
- Slots de anúncio (`<AdSlot />`) posicionados fora do fluxo principal de conteúdo, nunca entre
  pergunta e resposta de um quiz (já implementado, placeholder — trocar por AdSense/similar em prod)
- Schema markup (JSON-LD para `Question`/`FAQPage`) — **pendente**, ver roadmap
- Sitemap.xml dinâmico — **pendente**, ver roadmap

## Fora do escopo do MVP (deliberado)

Login obrigatório, IA em tempo real, editor de código avançado, videochamada, multiplayer, pagamento,
painel admin complexo, geração automática de conteúdo por LLM em produção. Banco de dados é
**in-memory** nesta fase (ver [`architecture.md`](./architecture.md)) — sem persistência de progresso
do usuário entre sessões.
