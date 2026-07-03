import { embedMany } from "ai";
import { openai } from "@/lib/openai";
import type { DocumentChunk } from "./types";

const EMBEDDING_MODEL = "text-embedding-3-small";

export async function embedChunks(
  chunks: DocumentChunk[]
): Promise<Map<string, number[]>> {
  const embeddings = new Map<string, number[]>();

  if (!process.env.OPENAI_API_KEY || chunks.length === 0) {
    return embeddings;
  }

  const batchSize = 32;
  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    const { embeddings: vectors } = await embedMany({
      model: openai.embedding(EMBEDDING_MODEL),
      values: batch.map((c) => c.content),
    });

    batch.forEach((chunk, idx) => {
      embeddings.set(chunk.id, vectors[idx]);
    });
  }

  return embeddings;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
}
