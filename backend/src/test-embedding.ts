import { generateEmbedding } from "./services/embedding.service";

async function testEmbedding() {
  try {
    const text = "Retrieval Augmented Generation allows AI to answer questions using documents.";

    const embedding = await generateEmbedding(text);

    console.log("Embedding generated successfully!");
    console.log("Embedding dimensions:", embedding.length);
    console.log("First five values:", embedding.slice(0, 5));
  } catch (error) {
    console.error("Embedding generation failed:", error);
  }
}

testEmbedding();