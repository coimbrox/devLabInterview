export type Seniority = "junior" | "pleno" | "senior";

export type Difficulty = "facil" | "medio" | "dificil";

export type AnswerType = "multiple_choice" | "open_text" | "flashcard" | "scenario";

export interface ThemeMeta {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
  icon: string;
  relatedStacks: string[];
}

export interface StackMeta {
  slug: string;
  name: string;
  category: "linguagem" | "frontend" | "backend" | "banco-de-dados" | "infra";
  shortDescription: string;
  intro: string;
  icon: string;
  relatedThemes: string[];
}

export interface QuestionOption {
  id: string;
  label: string;
  correct: boolean;
}

export interface Question {
  id: string;
  slug: string;
  title: string;
  question: string;
  expected_answer: string;
  short_answer: string;
  explanation: string;
  category: string;
  theme: string; // theme slug
  stack: string | null; // stack slug, null for theme-only questions (system design, behavioral...)
  difficulty: Difficulty;
  seniority: Seniority;
  tags: string[];
  answer_type: AnswerType;
  estimated_time: number; // seconds
  options?: QuestionOption[]; // only for multiple_choice
  follow_up_questions: string[]; // question slugs
  related_questions: string[]; // question slugs
}

export interface Simulator {
  slug: string;
  title: string;
  shortDescription: string;
  intro: string;
  theme: string | null;
  stack: string | null;
  seniority: Seniority;
  questionCount: number;
  estimatedMinutes: number;
  questionSlugs: string[];
}

export interface Track {
  slug: string;
  title: string;
  description: string;
  seniority: Seniority;
  steps: { label: string; simulatorSlug: string }[];
}
