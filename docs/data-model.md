# Modelo de dados

Tipos: [`packages/data/src/types.ts`](../packages/data/src/types.ts). O conteúdo vive no **Supabase**
(schema em [`supabase/migrations/0001_content_schema.sql`](../supabase/migrations/0001_content_schema.sql)),
consultado por `queries.ts`. A **fonte da verdade editável** continua sendo os arrays em
`packages/data/src/{themes,stacks,questions,simulators,tracks}.ts` — `seed.ts` os grava no banco e
`content.test.ts` valida a integridade referencial deles. Ver [`architecture.md`](./architecture.md).

## `Question`

```ts
interface Question {
  id: string;
  slug: string;
  title: string;
  question: string;
  expected_answer: string;
  short_answer: string;
  explanation: string;
  category: string;
  theme: string;              // slug de um ThemeMeta
  stack: string | null;       // slug de um StackMeta, ou null (pergunta agnóstica de stack)
  difficulty: "facil" | "medio" | "dificil";
  seniority: "junior" | "pleno" | "senior";
  tags: string[];
  answer_type: "multiple_choice" | "open_text" | "flashcard" | "scenario";
  estimated_time: number;      // segundos
  options?: QuestionOption[];  // só quando answer_type === "multiple_choice"
  follow_up_questions: string[]; // slugs
  related_questions: string[];   // slugs
}
```

`options` (multiple choice) carrega `correct: boolean` em cada alternativa — a API devolve isso
direto pro cliente hoje (não há esconder/revelar server-side). É uma simplificação aceitável pro MVP:
não há login nem ranking competitivo, então não existe "trapaça" a se proteger — ver
`product-spec.md`. Se um ranking público ou modo competitivo entrar no roadmap, isso muda (gabarito
sai da resposta inicial e vai para uma rota de correção separada).

## `ThemeMeta` / `StackMeta`

Metadados de página (nome, intro, descrição curta, ícone) + `relatedStacks`/`relatedThemes` para o
interlinking nas páginas de tema/stack (SEO). 306 perguntas cobrem 15 temas × 24 stacks hoje — adicionar
um tema ou stack novo é só adicionar um item em `themes.ts`/`stacks.ts` e perguntas com o `theme`/
`stack` correspondente; nada no `apps/api` ou `apps/web` precisa mudar.

## `Simulator`

Um simulador é literalmente uma lista ordenada de `questionSlugs` + metadados de exibição
(`questionCount`, `estimatedMinutes`, `seniority`). Não há lógica especial — `apps/api` resolve os
slugs pra perguntas completas na hora de servir `/api/simulators/:slug`.

## `Track` (trilha)

Uma trilha é uma sequência de `{ label, simulatorSlug }` — pensada como um "próximo passo" guiado
(ex: júnior → simulador de fundamentos → simulador de backend básico). Puramente de apresentação;
não há estado de progresso salvo (sem login no MVP).

## Scoring (`packages/data/src/scoring.ts`)

```
peso(dificuldade) = fácil:1, médio:2, difícil:3

scoreTotal% = Σ peso(pergunta correta) / Σ peso(todas as perguntas) × 100
scorePorCategoria% = mesma fórmula, agrupado por Question.category

pontos fortes  = categorias com score ≥ 70%
pontos fracos  = categorias com score < 70%... na verdade < 40%   (ver nota abaixo)

recomendação:
  < 40%   → "reforcar-base"
  40–70%  → "intermediario"
  > 70%   → "pronto"
```

> Nota: "pontos fortes" usa o corte de 70% (fiel ao brief); "pontos fracos" usa o corte de 40%
> (também fiel ao brief) — uma categoria entre 40% e 70% aparece nas duas listas como "nem forte nem
> fraca" (não aparece em nenhuma), o que é intencional: é a zona onde ainda não há sinal forte o
> suficiente pra recomendar nada.

A correção de `multiple_choice` é automática (comparação com `options[].correct`). `open_text`,
`scenario` e `flashcard` são **autoavaliados** pelo usuário ("acertei" / "não acertei") — não há como
validar automaticamente uma resposta livre sem um modelo de linguagem em produção, o que está fora do
escopo do MVP (ver `product-spec.md`).

`scoreSimulation` é uma **função pura**: `scoreSimulation(answers, questions)` — o chamador resolve as
perguntas (o loader do simulador já as traz). Respostas cujo slug não está em `questions` são
ignoradas. O submit do simulador no `apps/web` pontua no cliente, sem ir ao banco.
