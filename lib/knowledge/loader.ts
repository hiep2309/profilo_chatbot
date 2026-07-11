import { KNOWLEDGE_REGISTRY, getKnowledgeManifest } from "./registry";
import type {
  KnowledgeDocument,
  KnowledgeSection,
  KnowledgeSourceId,
} from "./types";
import { KNOWLEDGE_SOURCE_IDS } from "./types";

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" ? (value as JsonRecord) : {};
}

function keywordsOf(raw: unknown): string[] {
  const k = asRecord(raw).keywords;
  return Array.isArray(k) ? k.filter((x): x is string => typeof x === "string") : [];
}

function section(
  id: string,
  heading: string,
  content: string,
  metadata?: Record<string, string>
): KnowledgeSection {
  return { id, heading, content: content.trim(), metadata };
}

function buildAbout(raw: unknown): KnowledgeSection[] {
  const a = asRecord(raw);
  const sections: KnowledgeSection[] = [
    section(
      "profile",
      "Profile",
      `${String(a.fullName ?? "")} — ${String(a.title ?? "")}. ${String(a.summary ?? "")}`
    ),
    section(
      "details",
      "Details",
      `School: ${String(a.school ?? "")}. Major: ${String(a.major ?? "")}. Location: ${String(a.location ?? "")}. Objective: ${String(a.objective ?? "")}.`
    ),
    section("cv", "CV", `CV/resume download URL: ${String(a.cvUrl ?? "/cv.pdf")}`),
  ];

  const highlights = Array.isArray(a.highlights) ? a.highlights : [];
  highlights.forEach((h, i) => {
    const item = asRecord(h);
    sections.push(
      section(
        `highlight-${i}`,
        "Highlight",
        `${String(item.label ?? "")}: ${String(item.value ?? "")}`
      )
    );
  });

  const strengths = Array.isArray(a.strengths) ? a.strengths : [];
  strengths.forEach((s, i) => {
    if (typeof s === "string") {
      sections.push(section(`strength-${i}`, "Strength", s));
    }
  });

  const langs = Array.isArray(a.languagesSpoken) ? a.languagesSpoken : [];
  if (langs.length) {
    sections.push(
      section(
        "languages",
        "Spoken languages",
        `Spoken languages: ${langs.filter((x) => typeof x === "string").join(", ")}`
      )
    );
  }

  return sections;
}

function buildSkills(raw: unknown): KnowledgeSection[] {
  const s = asRecord(raw);
  const sections: KnowledgeSection[] = [];
  const technical = asRecord(s.technical);

  for (const [cat, items] of Object.entries(technical)) {
    if (!Array.isArray(items)) continue;
    items.forEach((item, i) => {
      const row = asRecord(item);
      sections.push(
        section(
          `tech-${cat}-${i}`,
          `Technical · ${cat}`,
          `${String(row.name ?? "")} — ${String(row.level ?? "")}`,
          { category: cat }
        )
      );
    });
  }

  const ai = asRecord(s.ai);
  for (const [cat, items] of Object.entries(ai)) {
    if (!Array.isArray(items)) continue;
    items.forEach((item, i) => {
      if (typeof item === "string") {
        sections.push(
          section(`ai-${cat}-${i}`, `AI · ${cat}`, item, { category: cat })
        );
      }
    });
  }

  return sections;
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function buildProjects(raw: unknown): KnowledgeSection[] {
  const items = asArray(asRecord(raw).items);
  return items.map((p, i) => {
    const project = asRecord(p);
    const tech = asArray(project.tech)
      .filter((t): t is string => typeof t === "string")
      .join(", ");
    const highlights = asArray(project.highlights)
      .filter((h): h is string => typeof h === "string")
      .join(". ");
    return section(
      String(project.id ?? `project-${i}`),
      String(project.title ?? "Project"),
      `${String(project.title ?? "")}: ${String(project.description ?? "")} Tech: ${tech}. URL: ${String(project.url ?? "")}. ${highlights}`,
      { url: String(project.url ?? "") }
    );
  });
}

function buildEducation(raw: unknown): KnowledgeSection[] {
  const e = asRecord(raw);
  const sections = [
    section(
      "degree",
      "Education",
      `${String(e.institution ?? "")}: ${String(e.degree ?? "")}, ${String(e.location ?? "")}, ${String(e.period ?? "")}`
    ),
  ];
  const activities = Array.isArray(e.activities) ? e.activities : [];
  activities.forEach((a, i) => {
    if (typeof a === "string") {
      sections.push(section(`activity-${i}`, "Activity", a));
    }
  });
  return sections;
}

function buildExperience(raw: unknown): KnowledgeSection[] {
  const items = asArray(asRecord(raw).items);
  return items.map((exp, i) => {
    const row = asRecord(exp);
    const highlights = asArray(row.highlights)
      .filter((h): h is string => typeof h === "string")
      .join(". ");
    return section(
      String(row.id ?? `exp-${i}`),
      String(row.title ?? "Experience"),
      `${String(row.title ?? "")} at ${String(row.company ?? "")} (${String(row.period ?? "")}). ${highlights}`
    );
  });
}

function buildContact(raw: unknown): KnowledgeSection[] {
  const c = asRecord(raw);
  return [
    section(
      "contact",
      "Contact",
      [
        `Email: ${String(c.email ?? "unavailable")}`,
        `Facebook: ${String(c.facebook ?? "unavailable")}`,
        `GitHub: ${String(c.github ?? "unavailable")}`,
        `LinkedIn: ${String(c.linkedin ?? "unavailable")}`,
        `Phone: ${c.phone == null ? "unavailable" : String(c.phone)}`,
        `Instagram: ${c.instagram == null ? "unavailable" : String(c.instagram)}`,
      ].join(". ")
    ),
  ];
}

function buildGallery(raw: unknown): KnowledgeSection[] {
  const g = asRecord(raw);
  const tools = Array.isArray(g.tools)
    ? g.tools.filter((t) => typeof t === "string").join(", ")
    : "";
  const sections = [
    section(
      "overview",
      "Gallery overview",
      `${String(g.title ?? "")}. Tools: ${tools}. Section id: ${String(g.sectionId ?? "")}`
    ),
  ];
  const items = Array.isArray(g.items) ? g.items : [];
  items.forEach((item, i) => {
    const row = asRecord(item);
    sections.push(
      section(
        String(row.id ?? `gallery-${i}`),
        String(row.title ?? "Creative"),
        `${String(row.title ?? "")}: ${String(row.description ?? "")} (${String(row.type ?? "")})`
      )
    );
  });
  return sections;
}

function buildFaq(raw: unknown): KnowledgeSection[] {
  const items = asArray(asRecord(raw).items);
  return items.map((f, i) => {
    const row = asRecord(f);
    return section(
      String(row.id ?? `faq-${i}`),
      "FAQ",
      `Q: ${String(row.q ?? "")} A: ${String(row.a ?? "")}`
    );
  });
}

function buildBlog(raw: unknown): KnowledgeSection[] {
  const b = asRecord(raw);
  const sections = [
    section("status", "Blog status", String(b.note ?? "Blog unavailable.")),
  ];
  const items = Array.isArray(b.items) ? b.items : [];
  items.forEach((post, i) => {
    const row = asRecord(post);
    sections.push(
      section(
        String(row.id ?? `post-${i}`),
        String(row.title ?? "Post"),
        `${String(row.title ?? "")}: ${String(row.summary ?? row.content ?? "")}`
      )
    );
  });
  return sections;
}

function buildCertificates(raw: unknown): KnowledgeSection[] {
  const items = asArray(asRecord(raw).items);
  return items.map((c, i) => {
    const row = asRecord(c);
    return section(
      `cert-${i}`,
      String(row.name ?? "Certificate"),
      `${String(row.name ?? "")} — ${String(row.issuer ?? "")}, ${String(row.year ?? "")}, score ${String(row.score ?? "")}`
    );
  });
}

const BUILDERS: Record<KnowledgeSourceId, (raw: unknown) => KnowledgeSection[]> = {
  "about.json": buildAbout,
  "skills.json": buildSkills,
  "projects.json": buildProjects,
  "education.json": buildEducation,
  "experience.json": buildExperience,
  "contact.json": buildContact,
  "gallery.json": buildGallery,
  "faq.json": buildFaq,
  "blog.json": buildBlog,
  "certificates.json": buildCertificates,
};

const TITLES: Record<KnowledgeSourceId, string> = {
  "about.json": "About",
  "skills.json": "Skills",
  "projects.json": "Projects",
  "education.json": "Education",
  "experience.json": "Experience",
  "contact.json": "Contact",
  "gallery.json": "Gallery",
  "faq.json": "FAQ",
  "blog.json": "Blog",
  "certificates.json": "Certificates",
};

export function loadKnowledgeDocument(
  source: KnowledgeSourceId
): KnowledgeDocument {
  const raw = KNOWLEDGE_REGISTRY[source];
  return {
    id: source,
    title: TITLES[source],
    sections: BUILDERS[source](raw).filter((s) => s.content.length > 0),
    keywords: keywordsOf(raw),
    raw,
  };
}

export function loadAllKnowledge(): KnowledgeDocument[] {
  return KNOWLEDGE_SOURCE_IDS.map(loadKnowledgeDocument);
}

export function getMissingDataReply(): string {
  return (
    getKnowledgeManifest().policy.missingDataReply ||
    "That information is not in the portfolio knowledge base yet."
  );
}
