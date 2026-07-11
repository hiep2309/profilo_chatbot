import { embed } from "ai";
import { openai } from "@/lib/openai";
import { buildDocumentChunks } from "./chunker";
import { embedChunks, cosineSimilarity } from "./embeddings";
import type { DocumentChunk, RAGIndex, RetrievedChunk } from "./types";

const globalForRag = globalThis as unknown as { ragIndex?: RAGIndex };

function keywordScore(query: string, chunk: DocumentChunk): number {
  const q = query.toLowerCase().split(/\s+/).filter(Boolean);
  const text = `${chunk.content} ${chunk.section} ${chunk.source}`.toLowerCase();
  let score = 0;
  for (const term of q) {
    if (term.length < 2) continue;
    const count = (text.match(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
    score += count * (term.length > 4 ? 2 : 1);
  }
  if (text.includes(query.toLowerCase())) score += 5;
  return score;
}

async function ensureIndex(): Promise<RAGIndex> {
  if (globalForRag.ragIndex?.ready) {
    return globalForRag.ragIndex;
  }

  const chunks = buildDocumentChunks();
  const embeddings = await embedChunks(chunks);

  globalForRag.ragIndex = {
    chunks,
    embeddings,
    ready: true,
  };

  return globalForRag.ragIndex;
}

export async function retrieveContext(
  query: string,
  topK = 6
): Promise<{ context: string; sources: string[]; chunks: RetrievedChunk[] }> {
  const index = await ensureIndex();
  const scored: RetrievedChunk[] = [];

  let queryEmbedding: number[] | null = null;
  if (process.env.OPENAI_API_KEY && index.embeddings.size > 0) {
    try {
      const { embedding } = await embed({
        model: openai.embedding("text-embedding-3-small"),
        value: query,
      });
      queryEmbedding = embedding;
    } catch {
      queryEmbedding = null;
    }
  }

  for (const chunk of index.chunks) {
    let score = keywordScore(query, chunk);

    if (queryEmbedding) {
      const chunkEmb = index.embeddings.get(chunk.id);
      if (chunkEmb) {
        score += cosineSimilarity(queryEmbedding, chunkEmb) * 10;
      }
    }

    if (score > 0) {
      scored.push({ ...chunk, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, topK);

  if (top.length === 0) {
    const fallback = index.chunks
      .filter((c) => ["profile", "contact", "overview"].includes(c.section))
      .slice(0, 3)
      .map((c) => ({ ...c, score: 0 }));
    if (fallback.length > 0) return formatResult(fallback);
    const first = index.chunks.slice(0, 3).map((c) => ({ ...c, score: 0 }));
    return formatResult(first);
  }

  return formatResult(top);
}

function formatResult(chunks: RetrievedChunk[]) {
  const sources = [...new Set(chunks.map((c) => c.source))];
  const context = chunks
    .map(
      (c, i) =>
        `[${i + 1}] (${c.source} / ${c.section})\n${c.content}`
    )
    .join("\n\n");

  return { context, sources, chunks };
}

export async function searchPortfolio(query: string, topK = 5) {
  const result = await retrieveContext(query, topK);
  return {
    found: result.chunks.length,
    sources: result.sources,
    results: result.chunks.map((c) => ({
      source: c.source,
      section: c.section,
      content: c.content,
      score: Number(c.score.toFixed(3)),
    })),
  };
}
