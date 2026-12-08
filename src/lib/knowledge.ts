import "server-only";
import { siteConfig } from "@/content/site";
import { primaryExperience } from "@/content/experience";
import { projects } from "@/content/projects";
import { teachingPhilosophy, teachingRoles, curricula, teachingSubjects } from "@/content/teaching";
import { hackathons } from "@/content/hackathons";
import { publication } from "@/content/publication";
import { skillGroups } from "@/content/skills";

/**
 * The portfolio chatbot's knowledge base: every passage is built from the same
 * typed content files the site renders, so the bot can only know what the site
 * says. Retrieval is BM25 (no embeddings, no external calls, no cost).
 */
export type Chunk = {
  id: string;
  title: string;
  href: string;
  kind: "profile" | "experience" | "project" | "teaching" | "hackathon" | "publication" | "skills";
  text: string;
};

function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];

  chunks.push({
    id: "profile",
    title: "About Abdullah Wagih",
    href: "/about",
    kind: "profile",
    text: [
      siteConfig.description,
      siteConfig.supportingMessage,
      `Current roles: ${siteConfig.roleLine}.`,
      `He has trained ${siteConfig.learnersTrained} engineers and students as an AI instructor.`,
      `Location: ${siteConfig.location}. Email: ${siteConfig.email}. LinkedIn: ${siteConfig.linkedinLabel}. GitHub: ${siteConfig.githubLabel}.`,
      `He is open to: ${siteConfig.contactReasons.join(", ")}.`,
    ].join(" "),
  });

  const current = primaryExperience.filter((e) => /present/i.test(e.period));
  const currentTeaching = teachingRoles.filter((t) => /present/i.test(t.period));
  chunks.push({
    id: "current-roles",
    title: "Where he works now",
    href: "/about",
    kind: "experience",
    text: `At present he works as: ${current
      .map((e) => `${e.role} at ${e.org} in ${e.location} since ${e.period.split(" ")[0]} ${e.period.split(" ")[1]} (${e.employment})`)
      .join("; ")}. He also currently teaches as ${currentTeaching.map((t) => `${t.role} at ${t.org}`).join(" and ")}.`,
  });

  const domains = new Map<string, string[]>();
  for (const p of projects) domains.set(p.domain, [...(domains.get(p.domain) ?? []), p.name]);
  chunks.push({
    id: "industries",
    title: "Industries and domains",
    href: "/work",
    kind: "project",
    text: `Industries and domains he has built AI systems for: ${Array.from(domains.entries())
      .map(([d, names]) => `${d} (${names.join(", ")})`)
      .join("; ")}. His logistics experience also includes data science at Sahwah.`,
  });

  for (const e of primaryExperience) {
    chunks.push({
      id: `exp-${e.org.toLowerCase()}`,
      title: `${e.role} at ${e.org}`,
      href: "/about",
      kind: "experience",
      text: `${e.role} at ${e.org}, ${e.location}, ${e.period}, ${e.employment}. ${e.scope} ${e.responsibility} Capabilities: ${e.capabilities.join(", ")}.`,
    });
  }

  for (const p of projects) {
    chunks.push({
      id: `project-${p.slug}`,
      title: p.title,
      href: `/work/${p.slug}`,
      kind: "project",
      text: `${p.name}: ${p.subtitle}. Domain: ${p.domain}. Role: ${p.role}. ${p.statusLabel}. ${p.summary} ${p.problem.join(" ")} ${p.responsibilities.join(" ")}`,
    });
    chunks.push({
      id: `project-${p.slug}-design`,
      title: `${p.name}: architecture and AI design`,
      href: `/work/${p.slug}`,
      kind: "project",
      text: `${p.name} capabilities: ${p.capabilities.join(", ")}. Architecture: ${p.architecture
        .map((a) => `${a.label} (${a.description})`)
        .join("; ")}. AI design: ${p.aiDesign.join(" ")} Security: ${p.security.join(" ")} Outcomes: ${p.outcomes.join(" ")} Technologies: ${p.technologies.join(", ")}.`,
    });
  }

  chunks.push({
    id: "teaching-philosophy",
    title: "Teaching philosophy",
    href: "/teaching",
    kind: "teaching",
    text: `${teachingPhilosophy} He has trained ${siteConfig.learnersTrained} learners across DEPI, Instant Software Solutions, and AMIT Learning.`,
  });
  for (const t of teachingRoles) {
    chunks.push({
      id: `teaching-${t.org.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      title: `${t.role} at ${t.org}`,
      href: "/teaching",
      kind: "teaching",
      text: `${t.role} at ${t.org}, ${t.location}, ${t.period}, ${t.employment}. ${t.summary} Highlights: ${t.highlights.join("; ")}.`,
    });
  }
  chunks.push({
    id: "teaching-curricula",
    title: "Curricula and subjects taught",
    href: "/teaching",
    kind: "teaching",
    text: `Curricula designed: ${curricula
      .map((c) => `${c.title} (${c.detail}, ${c.org})`)
      .join("; ")}. Subjects taught: ${teachingSubjects.join(", ")}.`,
  });

  for (const h of hackathons) {
    chunks.push({
      id: `hackathon-${h.slug}`,
      title: h.title,
      href: "/hackathons",
      kind: "hackathon",
      text: `${h.roleTitle}, ${h.title} (${h.domain}). ${h.summary} ${h.details.join("; ")}. Partners: ${h.partners.join(", ")}.`,
    });
  }

  chunks.push({
    id: "publication",
    title: publication.title,
    href: "/publication",
    kind: "publication",
    text: `Peer-reviewed publication: "${publication.title}", ${publication.journal}, ${publication.year}${
      publication.doi ? `, DOI ${publication.doi}` : ""
    }. ${publication.summary}`,
  });

  for (const g of skillGroups) {
    chunks.push({
      id: `skills-${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      title: `Skills: ${g.title}`,
      href: "/about",
      kind: "skills",
      text: `${g.title}: ${g.items.join(", ")}.`,
    });
  }

  return chunks;
}

// --- BM25 -------------------------------------------------------------------

const STOP = new Set(
  "a an and are as at be by can did do does for from has have he his how i in is it its me my of on or our she so that the their them they this to was we what when where which who why will with you your about tell abdullah wagih built build builds work worked done use used using ever any also more most know".split(
    " "
  )
);

function stem(t: string) {
  if (t.length > 5 && t.endsWith("ing")) return t.slice(0, -3);
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 4 && t.endsWith("ed")) return t.slice(0, -2);
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
  return t;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9+]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem);
}

type Indexed = { chunk: Chunk; tf: Map<string, number>; len: number };

const K1 = 1.4;
const B = 0.5;

const chunks = buildChunks();
const indexed: Indexed[] = chunks.map((chunk) => {
  // Titles count twice: they name the thing the passage is about.
  const tokens = [...tokenize(chunk.title), ...tokenize(chunk.title), ...tokenize(chunk.text)];
  const tf = new Map<string, number>();
  for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { chunk, tf, len: tokens.length };
});
const avgLen = indexed.reduce((s, d) => s + d.len, 0) / indexed.length;
const df = new Map<string, number>();
for (const d of indexed) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);

export const corpusSize = chunks.length;

/** Inverse document frequency of a token across the corpus (rarer = higher). */
export function idf(term: string): number {
  const n = df.get(term) ?? 0;
  return Math.log(1 + (indexed.length - n + 0.5) / (n + 0.5));
}

export type Hit = { chunk: Chunk; score: number };

// Small query expansion so everyday wording finds the site's vocabulary.
const EXPAND: Record<string, string[]> = {
  now: ["present", "current"],
  current: ["present"],
  currently: ["present", "current"],
  today: ["present"],
  job: ["role", "present"],
  employer: ["role", "present"],
  company: ["role"],
  industry: ["domain", "industri"],
  industri: ["domain"],
  sector: ["domain", "industri"],
  learner: ["trained", "teach"],
  student: ["trained", "teach"],
  trainee: ["trained", "teach"],
  course: ["teach", "curricula"],
  class: ["teach"],
  hackathon: ["mentor"],
  paper: ["publication"],
  research: ["publication"],
  contact: ["email", "linkedin"],
  hire: ["open", "email"],
};

/** Query tokens plus their expansions. */
export function queryTerms(query: string): string[] {
  const base = tokenize(query);
  return Array.from(new Set([...base, ...base.flatMap((t) => EXPAND[t] ?? [])]));
}

export function search(query: string, k = 4, boostKinds: Chunk["kind"][] = []): Hit[] {
  const q = queryTerms(query);
  if (q.length === 0) return [];
  const N = indexed.length;
  const hits: Hit[] = [];
  for (const d of indexed) {
    let score = 0;
    for (const t of q) {
      const f = d.tf.get(t);
      if (!f) continue;
      const n = df.get(t) ?? 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      score += idf * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.len) / avgLen)));
    }
    if (score > 0) {
      if (boostKinds.includes(d.chunk.kind)) score *= 1.2;
      hits.push({ chunk: d.chunk, score });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  // Drop weak tail matches so a single shared word doesn't pull in noise.
  const floor = (hits[0]?.score ?? 0) * 0.3;
  return hits.filter((h) => h.score >= floor).slice(0, k);
}
