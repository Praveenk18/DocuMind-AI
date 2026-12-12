import { searchRelevantChunks } from "./services/retrieval.service";
import { generateAnswer } from "./services/answer.service";

async function testRAG() {
  try {
    const question =
      "What are the main requirements of this assignment?";

    // Step 1: Retrieve relevant document chunks
    const chunks = await searchRelevantChunks(
      1,
      question,
      3
    );

    console.log("Retrieved chunks:", chunks.length);

    // Step 2: Generate an answer using Gemini
    const answer = await generateAnswer(question, chunks);

    console.log("\nAI ANSWER:\n");
    console.log(answer);
  } catch (error) {
    console.error("RAG test failed:", error);
  }
}

testRAG();