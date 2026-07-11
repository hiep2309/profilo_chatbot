/**
 * Embedding helpers reserved for a future vector DB.
 * Currently a no-op so the chatbot never depends on a vector store.
 */

import type { KnowledgeChunk } from "@/lib/knowledge";

export async function embedChunks(
  _chunks: KnowledgeChunk[]
): Promise<Map<string, number[]>> {
  // Vector DB / embeddings intentionally not implemented yet.
  return new Map();
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    dot += a[i]! * b[i]!;
    normA += a[i]! * a[i]!;
    normB += b[i]! * b[i]!;
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
}
