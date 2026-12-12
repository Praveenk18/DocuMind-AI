import { splitTextIntoChunks } from "./services/chunk.service";

const sampleText = `
Retrieval Augmented Generation (RAG) combines document retrieval
with AI-generated answers. It helps AI answer questions using
information from uploaded documents.

Each document is divided into smaller chunks. These chunks are
converted into embeddings and stored in the database.
`;

const chunks = splitTextIntoChunks(sampleText, 100, 20);

console.log("Total chunks:", chunks.length);

chunks.forEach((chunk) => {
  console.log(`\nChunk ${chunk.chunkIndex}:`);
  console.log(chunk.content);
});