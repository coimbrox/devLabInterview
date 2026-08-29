import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente Supabase de LEITURA. Usa a anon key + RLS (política de select público
 * nas tabelas de conteúdo — ver supabase/migrations). Seguro no browser.
 *
 * As variáveis vêm de `import.meta.env.VITE_*` (acesso ESTÁTICO literal — o que o
 * Vite/TanStack Start exige e substitui em build; no Bun `import.meta.env` mapeia
 * pro ambiente) com fallback pra `process.env` (seed, scripts). Em produção
 * (Vercel) defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.
 */
const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;

// @ts-ignore — import.meta.env não é tipado de forma uniforme fora do Vite
const viteUrl: string | undefined = import.meta.env.VITE_SUPABASE_URL;
// @ts-ignore
const viteAnonKey: string | undefined = import.meta.env.VITE_SUPABASE_ANON_KEY;

const SUPABASE_URL =
  viteUrl ?? proc?.env?.VITE_SUPABASE_URL ?? proc?.env?.SUPABASE_URL;
const SUPABASE_ANON_KEY =
  viteAnonKey ?? proc?.env?.VITE_SUPABASE_ANON_KEY ?? proc?.env?.SUPABASE_ANON_KEY;

let cached: SupabaseClient | null = null;

export function getDb(): SupabaseClient {
  if (cached) return cached;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
      "Supabase não configurado: defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY " +
        "(veja apps/web/.env.example e docs/deploy.md).",
    );
  }

  cached = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
  });
  return cached;
}
