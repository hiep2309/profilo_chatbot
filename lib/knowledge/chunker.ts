import { loadAllKnowledge } from "./loader";
import type { KnowledgeChunk } from "./types";

/**
 * Flatten knowledge documents into retrieval chunks.
 * Future: each chunk can be embedded and stored in a vector DB.
 */
export function buildKnowledgeChunks(): KnowledgeChunk[] {
  const docs = loadAllKnowledge();
  const chunks: KnowledgeChunk[] = [];
  let seq = 0;

  for (const doc of docs) {
    for (const section of doc.sections) {
      seq += 1;
      const keywordHint =
        doc.keywords.length > 0
          ? `\nKeywords: ${doc.keywords.join(", ")}`
          : "";

      chunks.push({
        id: `${doc.id}:${section.id}:${seq}`,
        source: doc.id,
        section: section.heading || section.id,
        content: `${section.content}${keywordHint}`,
        metadata: {
          document: doc.id,
          sectionId: section.id,
          ...section.metadata,
        },
      });
    }
  }

  return chunks;
}
