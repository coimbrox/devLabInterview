/**
 * Popula o Supabase a partir dos arrays de `seed-data.ts`.
 *
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... bun run packages/data/src/seed.ts
 *
 * Local (com `supabase start` rodando), o wrapper `bun run seed` no
 * package.json já funciona se as envs estiverem no ambiente. É idempotente
 * (upsert por chave primária).
 */
import { createClient } from "@supabase/supabase-js";
import { themes, stacks, questions, simulators, tracks } from "./seed-data";

const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Faltam envs: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.\n" +
      "Local: `supabase start` mostra a Service Role key e a API URL.",
  );
  process.exit(1);
}

const db = createClient(url, serviceKey, { auth: { persistSession: false } });

async function upsert(table: string, rows: Record<string, unknown>[]) {
  const { error } = await db.from(table).upsert(rows, { onConflict: "slug" });
  if (error) {
    console.error(`✗ ${table}: ${error.message}`);
    process.exit(1);
  }
  console.log(`✓ ${table}: ${rows.length}`);
}

async function main() {
  await upsert(
    "themes",
    themes.map((t, i) => ({
      slug: t.slug,
      name: t.name,
      short_description: t.shortDescription,
      intro: t.intro,
      icon: t.icon,
      related_stacks: t.relatedStacks,
      sort_order: i,
    })),
  );

  await upsert(
    "stacks",
    stacks.map((s, i) => ({
      slug: s.slug,
      name: s.name,
      category: s.category,
      short_description: s.shortDescription,
      intro: s.intro,
      icon: s.icon,
      related_themes: s.relatedThemes,
      sort_order: i,
    })),
  );

  await upsert(
    "questions",
    questions.map((q, i) => ({
      slug: q.slug,
      title: q.title,
      question: q.question,
      expected_answer: q.expected_answer,
      short_answer: q.short_answer,
      explanation: q.explanation,
      category: q.category,
      theme: q.theme,
      stack: q.stack,
      difficulty: q.difficulty,
      seniority: q.seniority,
      tags: q.tags,
      answer_type: q.answer_type,
      estimated_time: q.estimated_time,
      options: q.options ?? null,
      follow_up_questions: q.follow_up_questions,
      related_questions: q.related_questions,
      sort_order: i,
    })),
  );

  await upsert(
    "simulators",
    simulators.map((s, i) => ({
      slug: s.slug,
      title: s.title,
      short_description: s.shortDescription,
      intro: s.intro,
      theme: s.theme,
      stack: s.stack,
      seniority: s.seniority,
      question_count: s.questionCount,
      estimated_minutes: s.estimatedMinutes,
      question_slugs: s.questionSlugs,
      sort_order: i,
    })),
  );

  await upsert(
    "tracks",
    tracks.map((t, i) => ({
      slug: t.slug,
      title: t.title,
      description: t.description,
      seniority: t.seniority,
      steps: t.steps,
      sort_order: i,
    })),
  );

  console.log("seed completo.");
}

main();
