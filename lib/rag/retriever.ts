import { buildKnowledgeChunks, getMissingDataReply } from "@/lib/knowledge";
import type { KnowledgeChunk, RetrievedKnowledgeChunk } from "@/lib/knowledge";
import type { RAGIndex } from "./types";
import { VECTOR_STORE_PLAN } from "./types";

const globalForRag = globalThis as unknown as { ragIndex?: RAGIndex };

function keywordScore(query: string, chunk: KnowledgeChunk): number {
  const qTerms = query
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length >= 2);

  const text =
    `${chunk.content} ${chunk.section} ${chunk.source} ${chunk.metadata?.document ?? ""}`.toLowerCase();

  let score = 0;
  for (const term of qTerms) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const count = (text.match(new RegExp(escaped, "g")) || []).length;
    if (count > 0) score += count * (term.length > 4 ? 2 : 1);
  }

  const q = query.toLowerCase().trim();
  if (q && text.includes(q)) score += 5;

  return score;
}

function ensureIndex(): RAGIndex {
  if (globalForRag.ragIndex?.ready) {
    return globalForRag.ragIndex;
  }

  const chunks = buildKnowledgeChunks();

  globalForRag.ragIndex = {
    chunks,
    embeddings: new Map(),
    ready: true,
    mode: "keyword",
  };

  // Future: if VECTOR_STORE_PLAN.enabled, embed + upsert here.
  void VECTOR_STORE_PLAN;

  return globalForRag.ragIndex;
}

/** Force rebuild after knowledge JSON changes (dev / hot reload helpers) */
export function resetKnowledgeIndex(): void {
  globalForRag.ragIndex = undefined;
}

function formatResult(chunks: RetrievedKnowledgeChunk[]) {
  const sources = [...new Set(chunks.map((c) => c.source))];
  const context = chunks
    .map((c, i) => `[${i + 1}] (${c.source} / ${c.section})\n${c.content}`)
    .join("\n\n");

  return { context, sources, chunks };
}

/**
 * Retrieve portfolio context from /data knowledge files only.
 * Keyword scoring today — vector similarity later via VectorStoreAdapter.
 */
export async function retrieveContext(
  query: string,
  topK = 6
): Promise<{
  context: string;
  sources: string[];
  chunks: RetrievedKnowledgeChunk[];
  mode: "keyword";
}> {
  const index = ensureIndex();
  const scored: RetrievedKnowledgeChunk[] = [];

  for (const chunk of index.chunks) {
    const score = keywordScore(query, chunk);
    if (score > 0) scored.push({ ...chunk, score });
  }

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, topK);

  if (top.length === 0) {
    // Prefer profile/contact/faq so the model can still refuse inventing facts
    const fallback = index.chunks
      .filter((c) =>
        ["about.json", "contact.json", "faq.json"].includes(String(c.source))
      )
      .slice(0, 3)
      .map((c) => ({ ...c, score: 0 }));

    const result = formatResult(
      fallback.length > 0
        ? fallback
        : index.chunks.slice(0, 3).map((c) => ({ ...c, score: 0 }))
    );

    return {
      ...result,
      context:
        result.context +
        `\n\n[policy] ${getMissingDataReply()} Do not invent facts outside the chunks above.`,
      mode: "keyword",
    };
  }

  return { ...formatResult(top), mode: "keyword" };
}

export async function searchPortfolio(query: string, topK = 5) {
  const result = await retrieveContext(query, topK);
  return {
    found: result.chunks.length,
    sources: result.sources,
    mode: result.mode,
    missingDataReply: getMissingDataReply(),
    results: result.chunks.map((c) => ({
      source: c.source,
      section: c.section,
      content: c.content,
      score: Number(c.score.toFixed(3)),
    })),
  };
}
