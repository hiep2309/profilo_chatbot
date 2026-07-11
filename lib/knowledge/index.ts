/**
 * Portfolio Knowledge Base
 *
 * Source of truth: /data/*.json (see data/manifest.json)
 * Current retrieval: keyword scoring (no vector DB)
 * Future: plug VectorStoreAdapter + embeddings without changing chat callers
 */

export { KNOWLEDGE_SOURCE_IDS } from "./types";
export type {
  KnowledgeSourceId,
  KnowledgeDocument,
  KnowledgeSection,
  KnowledgeChunk,
  RetrievedKnowledgeChunk,
  KnowledgeManifest,
  VectorStoreAdapter,
} from "./types";

export {
  KNOWLEDGE_REGISTRY,
  listKnowledgeSources,
  getKnowledgeManifest,
  getRawKnowledge,
  isKnowledgeSource,
} from "./registry";

export {
  loadAllKnowledge,
  loadKnowledgeDocument,
  getMissingDataReply,
} from "./loader";

export { buildKnowledgeChunks } from "./chunker";
