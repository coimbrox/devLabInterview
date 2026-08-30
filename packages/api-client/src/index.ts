import { treaty } from "@elysiajs/eden";
import type { App } from "@devterview/api";

/**
 * Cliente tipado da API do Devterview via Eden Treaty.
 * O tipo `App` vem direto do Elysia (apps/api) — qualquer rota nova lá
 * aparece aqui com autocomplete e checagem de tipo, sem gerar nada.
 */
export function createApiClient(baseUrl: string) {
  return treaty<App>(baseUrl);
}

export type ApiClient = ReturnType<typeof createApiClient>;
