import about from "@/data/about.json";
import skills from "@/data/skills.json";
import education from "@/data/education.json";
import experience from "@/data/experience.json";
import projects from "@/data/projects.json";
import certificates from "@/data/certificates.json";
import contact from "@/data/contact.json";
import faq from "@/data/faq.json";
import gallery from "@/data/gallery.json";
import blog from "@/data/blog.json";
import type { DocumentChunk } from "./types";

let chunkSeq = 0;

function chunk(
  source: string,
  section: string,
  content: string,
  metadata?: Record<string, string>
): DocumentChunk {
  chunkSeq += 1;
  return {
    id: `${source}:${section}:${chunkSeq}`,
    source,
    section,
    content,
    metadata,
  };
}

export function buildDocumentChunks(): DocumentChunk[] {
  chunkSeq = 0;
  const chunks: DocumentChunk[] = [];

  chunks.push(
    chunk("about.json", "profile", `${about.fullName} — ${about.title}. ${about.summary}`, {
      name: about.name,
    })
  );
  chunks.push(chunk("about.json", "cv", `CV/resume download URL: ${about.cvUrl}`));
  about.highlights.forEach((h) =>
    chunks.push(chunk("about.json", "highlights", `${h.label}: ${h.value}`))
  );
  about.strengths.forEach((s) => chunks.push(chunk("about.json", "strengths", s)));

  Object.entries(skills.technical).forEach(([cat, items]) => {
    (items as { name: string; level: string }[]).forEach((item) =>
      chunks.push(
        chunk("skills.json", `technical.${cat}`, `${item.name} — ${item.level}`, { category: cat })
      )
    );
  });
  Object.entries(skills.ai).forEach(([cat, items]) => {
    (items as string[]).forEach((item) =>
      chunks.push(chunk("skills.json", `ai.${cat}`, item, { category: cat }))
    );
  });

  chunks.push(
    chunk(
      "education.json",
      "degree",
      `${education.institution}: ${education.degree}, ${education.location}, ${education.period}`
    )
  );
  education.activities.forEach((a) => chunks.push(chunk("education.json", "activities", a)));

  experience.items.forEach((exp) => {
    chunks.push(
      chunk(
        "experience.json",
        exp.title,
        `${exp.title} at ${exp.company} (${exp.period}). ${exp.highlights.join(". ")}`
      )
    );
  });

  projects.items.forEach((p) => {
    chunks.push(
      chunk(
        "projects.json",
        p.id,
        `${p.title}: ${p.description} Tech: ${p.tech.join(", ")}. URL: ${p.url}. ${p.highlights.join(". ")}`,
        { url: p.url }
      )
    );
  });

  certificates.items.forEach((c) =>
    chunks.push(
      chunk("certificates.json", c.name, `${c.name} — ${c.issuer}, ${c.year}, score ${c.score}`)
    )
  );

  chunks.push(
    chunk(
      "contact.json",
      "contact",
      `Email: ${contact.email}. Facebook: ${contact.facebook}. GitHub: ${contact.github}. LinkedIn: ${contact.linkedin}. Phone: ${contact.phone ?? "unavailable"}. Instagram: ${contact.instagram ?? "unavailable"}`
    )
  );

  faq.items.forEach((f) =>
    chunks.push(chunk("faq.json", "faq", `Q: ${f.q} A: ${f.a}`))
  );

  chunks.push(
    chunk(
      "gallery.json",
      "overview",
      `${gallery.title}. Tools: ${gallery.tools.join(", ")}. Section id: ${gallery.sectionId}`
    )
  );
  gallery.items.forEach((g) =>
    chunks.push(chunk("gallery.json", g.id, `${g.title}: ${g.description} (${g.type})`))
  );

  chunks.push(chunk("blog.json", "status", blog.note));

  return chunks;
}
