
import "dotenv/config";

import {
  generateAnswer,
  generateEmbedding,
} from "./services/ai.service";

async function testGemini() {
  try {
    console.log("Testing Gemini AI...");

    const answer = await generateAnswer(
      "What is RAG?",
      "RAG stands for Retrieval Augmented Generation. " +
      "It retrieves relevant information from external " +
      "documents and uses it to generate answers."
    );

    console.log("\nAI ANSWER:");
    console.log(answer);

    console.log("\nTesting embeddings...");

    const embedding = await generateEmbedding(
      "RAG retrieves information from documents.",
      "RETRIEVAL_DOCUMENT"
    );

    console.log("Embedding dimensions:", embedding.length);
    console.log("First five values:", embedding.slice(0, 5));

    console.log("\nGemini integration successful!");

  } catch (error) {
    console.error("Gemini test failed:", error);
  }
}

testGemini();
