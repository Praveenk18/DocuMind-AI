import { processPdfDocument } from "./services/document-processing.service";

async function testDocumentProcessing() {
  try {
    const result = await processPdfDocument(
      "3d81c5d0-f3ed-42eb-b679-a2dd74ccb447.pdf"
    );

    console.log("Document processing successful!");
    console.log("Total pages:", result.totalPages);
    console.log("Total chunks:", result.totalChunks);

    result.chunks.forEach((chunk) => {
      console.log(`\nChunk ${chunk.chunkIndex}:`);
      console.log(chunk.content.substring(0, 200));
    });
  } catch (error) {
    console.error("Document processing failed:", error);
  }
}

testDocumentProcessing();