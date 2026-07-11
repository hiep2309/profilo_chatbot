import type { KnowledgeSourceId } from "./types";
import { KNOWLEDGE_SOURCE_IDS } from "./types";

import about from "@/data/about.json";
import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import education from "@/data/education.json";
import experience from "@/data/experience.json";
import contact from "@/data/contact.json";
import gallery from "@/data/gallery.json";
import faq from "@/data/faq.json";
import blog from "@/data/blog.json";
import certificates from "@/data/certificates.json";
import manifest from "@/data/manifest.json";

/** Allowed knowledge files — chatbot must not use anything outside this set */
export const KNOWLEDGE_REGISTRY: Record<KnowledgeSourceId, unknown> = {
  "about.json": about,
  "skills.json": skills,
  "projects.json": projects,
  "education.json": education,
  "experience.json": experience,
  "contact.json": contact,
  "gallery.json": gallery,
  "faq.json": faq,
  "blog.json": blog,
  "certificates.json": certificates,
};

export function listKnowledgeSources(): KnowledgeSourceId[] {
  return [...KNOWLEDGE_SOURCE_IDS];
}

export function getKnowledgeManifest() {
  return manifest;
}

export function getRawKnowledge(source: KnowledgeSourceId): unknown {
  return KNOWLEDGE_REGISTRY[source];
}

export function isKnowledgeSource(value: string): value is KnowledgeSourceId {
  return (KNOWLEDGE_SOURCE_IDS as readonly string[]).includes(value);
}
