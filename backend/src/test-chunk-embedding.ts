import { processPdfDocument } from "./services/document-processing.service";
import { storeChunksWithEmbeddings } from "./services/chunk-embedding.service";

async function testChunkEmbedding() {
  try {
    const documentId = 1;

    // Extract PDF text and split it into chunks
    const result = await processPdfDocument(
      "3d81c5d0-f3ed-42eb-b679-a2dd74ccb447.pdf"
    );

    console.log("Total chunks:", result.totalChunks);

    // Generate embeddings and save chunks in MySQL
    const storedCount = await storeChunksWithEmbeddings(
      documentId,
      result.chunks
    );

    console.log("Successfully stored chunks:", storedCount);
  } catch (error) {
    console.error("Chunk embedding failed:", error);
  }
}

testChunkEmbedding();