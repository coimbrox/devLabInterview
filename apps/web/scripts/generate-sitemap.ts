/**
 * Gera public/sitemap.xml e public/robots.txt a partir de @devterview/data.
 * Roda no build (ver package.json → "build"). Conteúdo é in-memory e só muda
 * entre deploys, então gerar em build-time é o suficiente — não precisa de rota
 * dinâmica no servidor.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { themes, stacks, questions, simulators } from "@devterview/data/seed";

const SITE_URL = (process.env.SITE_URL ?? "https://devterview.app").replace(/\/$/, "");
const PUBLIC_DIR = join(import.meta.dirname, "..", "public");

type Entry = { path: string; changefreq: string; priority: string };

const staticEntries: Entry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/perguntas", changefreq: "weekly", priority: "0.8" },
  { path: "/desafios", changefreq: "weekly", priority: "0.8" },
  { path: "/apoie", changefreq: "yearly", priority: "0.3" },
];

const dynamicEntries: Entry[] = [
  ...themes.map((t) => ({ path: `/temas/${t.slug}`, changefreq: "weekly", priority: "0.9" })),
  ...stacks.map((s) => ({ path: `/stacks/${s.slug}`, changefreq: "weekly", priority: "0.9" })),
  ...simulators.map((s) => ({ path: `/simulador/${s.slug}`, changefreq: "monthly", priority: "0.7" })),
  ...questions.map((q) => ({ path: `/perguntas/${q.slug}`, changefreq: "monthly", priority: "0.6" })),
];

const entries = [...staticEntries, ...dynamicEntries];
const lastmod = new Date().toISOString().slice(0, 10);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `  <url>\n    <loc>${SITE_URL}${e.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;

const robots = `# devterview
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

mkdirSync(PUBLIC_DIR, { recursive: true });
writeFileSync(join(PUBLIC_DIR, "sitemap.xml"), sitemap);
writeFileSync(join(PUBLIC_DIR, "robots.txt"), robots);

console.log(
  `[sitemap] ${entries.length} URLs → public/sitemap.xml + robots.txt (base: ${SITE_URL})`,
);
