import type { Project as ProjectRow } from "@prisma/client";
import { PROJECT_SEO } from "./content/seo-overrides";
import { isSafeUrl, parseJson, slugify, str } from "./json";

/** A measured outcome, e.g. { value: "+65%", label: "organic traffic in 6 months" }. Real numbers only. */
export type ProjectResult = { value: string; label: string };

export type Project = Omit<ProjectRow, "technologies" | "results" | "createdAt" | "updatedAt"> & {
  technologies: string[];
  results: ProjectResult[];
  createdAt: string;
  updatedAt: string;
};

export const PROJECT_CATEGORIES = ["Website Design", "Ecommerce", "WordPress", "Mobile Apps", "Branding", "Digital Marketing"];

export function toProject(row: ProjectRow): Project {
  return {
    ...row,
    technologies: parseJson<string[]>(row.technologies, []),
    results: parseJson<ProjectResult[]>(row.results, []).filter((r) => r && r.value && r.label),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** A project as visitors see it: the database row with any copy from lib/content/seo-overrides.ts on top. */
export function toPublicProject(row: ProjectRow): Project {
  return { ...toProject(row), ...PROJECT_SEO[row.slug] };
}

export type ProjectInput = {
  slug: string;
  title: string;
  category: string;
  clientName: string | null;
  summary: string;
  description: string;
  technologies: string;
  imageUrl: string | null;
  liveUrl: string | null;
  problem: string;
  solution: string;
  results: string; // JSON
  featured: boolean;
  concept: boolean;
  order: number;
};

/** Accepts an array of { value, label } or text with one result per line: "+65% | organic traffic in 6 months". */
export function parseResults(raw: unknown): ProjectResult[] {
  const rows: unknown[] = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(/\r?\n/) : [];
  return rows
    .map((r) => {
      if (typeof r === "string") {
        const [value, ...rest] = r.split("|");
        return { value: str(value, 24), label: str(rest.join("|"), 80) };
      }
      const o = (r ?? {}) as Record<string, unknown>;
      return { value: str(o.value, 24), label: str(o.label, 80) };
    })
    .filter((r) => r.value && r.label)
    .slice(0, 6);
}

/** Case-study fields still empty on a client project (shown in the admin so nothing is invented). */
export function missingCaseStudyFields(p: Pick<Project, "concept" | "clientName" | "problem" | "solution" | "results" | "liveUrl" | "imageUrl">) {
  if (p.concept) return [];
  return [
    !p.clientName && "[CLIENT NAME]",
    !p.problem && "[PROBLEM]",
    !p.solution && "[SOLUTION]",
    p.results.length === 0 && "[RESULT]",
    !p.liveUrl && "[LIVE LINK]",
    !p.imageUrl && "[SCREENSHOT]",
  ].filter(Boolean) as string[];
}

export function validateProjectInput(
  body: unknown
): { ok: true; data: ProjectInput } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const title = str(b.title, 200);
  const category = str(b.category, 80);
  const summary = str(b.summary, 400);
  const description = str(b.description, 20000);
  if (title.length < 3) return { ok: false, error: "Title must be at least 3 characters." };
  if (!category) return { ok: false, error: "Category is required." };
  if (summary.length < 10) return { ok: false, error: "Summary must be at least 10 characters." };
  if (description.length < 10) return { ok: false, error: "Description must be at least 10 characters." };

  const slug = slugify(str(b.slug, 200) || title);
  if (!slug) return { ok: false, error: "Slug is invalid." };

  const rawTech = Array.isArray(b.technologies) ? b.technologies : str(b.technologies).split(",");
  const technologies = rawTech.map((t) => str(t, 60)).filter(Boolean).slice(0, 20);

  const imageUrl = str(b.imageUrl, 1000);
  const liveUrl = str(b.liveUrl, 1000);
  if (imageUrl && !isSafeUrl(imageUrl)) return { ok: false, error: "Image must be an http(s) URL or a /path." };
  if (liveUrl && !/^https?:\/\//i.test(liveUrl)) return { ok: false, error: "Live URL must start with http:// or https://." };

  const order = Number(b.order);
  return {
    ok: true,
    data: {
      slug,
      title,
      category,
      clientName: str(b.clientName, 120) || null,
      summary,
      description,
      technologies: JSON.stringify(technologies),
      imageUrl: imageUrl || null,
      liveUrl: liveUrl || null,
      problem: str(b.problem, 3000),
      solution: str(b.solution, 5000),
      results: JSON.stringify(parseResults(b.results)),
      featured: b.featured === true,
      concept: b.concept === true,
      order: Number.isFinite(order) ? Math.trunc(order) : 0,
    },
  };
}

export const PROJECT_GRADIENTS = [
  "from-[#1D4ED8] via-[#2563EB] to-[#3B82F6]",
  "from-[#7E22CE] via-[#9333EA] to-[#A855F7]",
  "from-[#047857] via-[#059669] to-[#10B981]",
  "from-[#1E40AF] via-[#3730A3] to-[#4F46E5]",
  "from-[#B45309] via-[#D97706] to-[#EA580C]",
  "from-[#4338CA] via-[#5B21B6] to-[#7C3AED]",
];
