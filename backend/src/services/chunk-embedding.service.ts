import { generateEmbedding } from "./embedding.service";
import { createDocumentChunk } from "../models/document-chunk.model";

interface ChunkInput {
  content: string;
  chunkIndex: number;
}

export async function storeChunksWithEmbeddings(
  documentId: number,
  chunks: ChunkInput[]
) {
  let storedCount = 0;

  for (const chunk of chunks) {
    const embedding = await generateEmbedding(chunk.content);

    await createDocumentChunk({
      documentId,
      chunkIndex: chunk.chunkIndex,
      content: chunk.content,
      embedding,
    });

    storedCount++;
  }

  return storedCount;
}