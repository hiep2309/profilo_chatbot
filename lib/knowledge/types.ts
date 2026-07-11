/**
 * Portfolio Knowledge Base types.
 * Designed so a future vector store can plug in without changing callers.
 */

export const KNOWLEDGE_SOURCE_IDS = [
  "about.json",
  "skills.json",
  "projects.json",
  "education.json",
  "experience.json",
  "contact.json",
  "gallery.json",
  "faq.json",
  "blog.json",
  "certificates.json",
] as const;

export type KnowledgeSourceId = (typeof KNOWLEDGE_SOURCE_IDS)[number];

export interface KnowledgeManifest {
  version: number;
  description: string;
  sources: KnowledgeSourceId[];
  policy: {
    answerOnlyFromSources: boolean;
    allowInvention: boolean;
    missingDataReply: string;
  };
  rag: {
    mode: "keyword" | "hybrid" | "vector";
    vectorStore: string | null;
    notes: string;
  };
}

/** Normalized document ready for chunking / future embedding */
export interface KnowledgeDocument {
  id: KnowledgeSourceId;
  title: string;
  /** Plain-text sections used for retrieval */
  sections: KnowledgeSection[];
  keywords: string[];
  /** Raw JSON payload (for tools / debugging) */
  raw: unknown;
}

export interface KnowledgeSection {
  id: string;
  heading: string;
  content: string;
  metadata?: Record<string, string>;
}

/** Retrieval chunk — shared with RAG layer */
export interface KnowledgeChunk {
  id: string;
  source: KnowledgeSourceId | string;
  section: string;
  content: string;
  metadata?: Record<string, string>;
}

export interface RetrievedKnowledgeChunk extends KnowledgeChunk {
  score: number;
}

/**
 * Future vector DB contract. Not implemented yet.
 * Swap KeywordKnowledgeStore → Pinecone/pgvector/etc. later.
 */
export interface VectorStoreAdapter {
  readonly name: string;
  upsert(chunks: KnowledgeChunk[], vectors: number[][]): Promise<void>;
  query(
    vector: number[],
    topK: number
  ): Promise<Array<{ id: string; score: number }>>;
}
