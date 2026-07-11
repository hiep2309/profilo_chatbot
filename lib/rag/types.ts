import type { KnowledgeChunk, RetrievedKnowledgeChunk } from "@/lib/knowledge";

/** @deprecated Prefer KnowledgeChunk from @/lib/knowledge — kept for RAG callers */
export type DocumentChunk = KnowledgeChunk;
export type RetrievedChunk = RetrievedKnowledgeChunk;

/**
 * In-memory keyword index (current).
 * Future: replace with VectorRAGIndex when a vector DB is added.
 */
export interface RAGIndex {
  chunks: KnowledgeChunk[];
  /** Reserved for future embeddings — always empty until vector DB is enabled */
  embeddings: Map<string, number[]>;
  ready: boolean;
  mode: "keyword" | "hybrid" | "vector";
}

/**
 * Future vector store seam — not implemented.
 * Example adapters later: Pinecone, pgvector, Chroma, Qdrant.
 */
export interface FutureVectorStore {
  enabled: false;
  provider: null;
  note: string;
}

export const VECTOR_STORE_PLAN: FutureVectorStore = {
  enabled: false,
  provider: null,
  note: "Vector database not implemented. Use keyword retrieval via lib/rag/retriever.ts.",
};
