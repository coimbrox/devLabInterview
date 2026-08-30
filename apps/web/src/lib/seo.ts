import type { Question } from "@devterview/data";

/**
 * Origem pública do site, usada em URLs absolutas de JSON-LD e no sitemap.
 * Sobrescreva com VITE_SITE_URL em produção.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? "https://devterview.app"
).replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Empacota um objeto JSON-LD no formato que o `head().scripts` do router espera. */
export function ldScript(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

/** schema.org QAPage para uma página de pergunta individual. */
export function qaPageJsonLd(question: Question) {
  return {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: question.title,
      text: question.question,
      url: absoluteUrl(`/perguntas/${question.slug}`),
      answerCount: 1,
      acceptedAnswer: {
        "@type": "Answer",
        text: question.expected_answer,
      },
    },
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

/** schema.org FAQPage a partir de uma lista de perguntas/respostas. */
export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
