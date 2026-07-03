export interface DocumentChunk {
  id: string;
  source: string;
  section: string;
  content: string;
  metadata?: Record<string, string>;
}

export interface RetrievedChunk extends DocumentChunk {
  score: number;
}

export interface RAGIndex {
  chunks: DocumentChunk[];
  embeddings: Map<string, number[]>;
  ready: boolean;
}
