import { searchRelevantChunks } from "./services/retrieval.service";

async function testRetrieval() {
  try {
    const results = await searchRelevantChunks(
      1,
      "What are the main requirements of this assignment?",
      3
    );

    console.log("Retrieved chunks:", results.length);

    results.forEach((result, index) => {
      console.log(`\nResult ${index + 1}`);
      console.log("Chunk index:", result.chunkIndex);
      console.log("Similarity score:", result.score);
      console.log("Content:", result.content.substring(0, 300));
    });
  } catch (error) {
    console.error("Retrieval test failed:", error);
  }
}

testRetrieval();