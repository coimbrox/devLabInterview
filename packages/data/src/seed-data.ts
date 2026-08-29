/**
 * Fonte do SEED: os arrays de conteúdo originais, em TypeScript.
 *
 * Em runtime o app lê do Supabase (ver `queries.ts`). Estes arrays são a fonte
 * da verdade editável do conteúdo e o insumo de `seed.ts`, que os grava no banco.
 * `content.test.ts` valida a integridade referencial deles antes de qualquer seed.
 *
 * Importe por `@devterview/data/seed` (não pelo entry principal).
 */
export { themes } from "./themes";
export { stacks } from "./stacks";
export { questions } from "./questions";
export { simulators } from "./simulators";
export { tracks } from "./tracks";
