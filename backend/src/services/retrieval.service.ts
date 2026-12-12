import { generateEmbedding } from "./embedding.service";
import { findChunksByDocumentId } from "../models/document-chunk.model";
import { cosineSimilarity } from "./similarity.service";

interface StoredChunk {
  id: number;
  document_id: number;
  chunk_index: number;
  content: string;
  embedding: number[] | string | null;
}

export async function searchRelevantChunks(
  documentId: number,
  question: string,
  topK: number = 3
) {
  // Generate embedding for the user's question
  const questionEmbedding = await generateEmbedding(
    question,
    "RETRIEVAL_QUERY"
  );

  // Retrieve stored chunks from MySQL
  const rows = await findChunksByDocumentId(documentId);

  const chunks = rows as StoredChunk[];

  // Calculate similarity for every chunk
  const results = chunks
    .filter((chunk) => chunk.embedding !== null)
    .map((chunk) => {
      const embedding =
        typeof chunk.embedding === "string"
          ? JSON.parse(chunk.embedding)
          : chunk.embedding;

      const score = cosineSimilarity(
        questionEmbedding,
        embedding as number[]
      );

      return {
        chunkId: chunk.id,
        chunkIndex: chunk.chunk_index,
        content: chunk.content,
        score,
      };
    });

  // Return the most relevant chunks
  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}