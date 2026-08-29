import type { Track } from "./types";

export const tracks: Track[] = [
  {
    slug: "primeiro-emprego-frontend",
    title: "Trilha: primeiro emprego como dev frontend",
    description:
      "Sequência pensada para quem está indo para a primeira entrevista frontend: comece pelos fundamentos de React/JS antes de simular a entrevista completa.",
    seniority: "junior",
    steps: [
      { label: "Aqueça com fundamentos de React", simulatorSlug: "react-junior" },
      { label: "Feche com backend básico (toda entrevista frontend toca API)", simulatorSlug: "backend-junior" },
    ],
  },
  {
    slug: "salto-para-pleno",
    title: "Trilha: do júnior para o pleno",
    description:
      "Para quem já trabalha mas está sentindo o teto do júnior nas entrevistas — foco em profundidade de SQL e decisões de performance em frontend.",
    seniority: "pleno",
    steps: [
      { label: "Teste sua profundidade em SQL", simulatorSlug: "sql-pleno" },
      { label: "Valide decisões de performance em frontend", simulatorSlug: "frontend-pleno" },
    ],
  },
  {
    slug: "preparacao-senior",
    title: "Trilha: preparação para vaga sênior",
    description:
      "System design é onde a maioria das entrevistas sênior é decidida. Essa trilha assume que os fundamentos já estão sólidos.",
    seniority: "senior",
    steps: [{ label: "Simule os cenários abertos de system design", simulatorSlug: "system-design-senior" }],
  },
];

export function getTrackBySlug(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}
