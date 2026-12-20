import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { buildDocumentQaPrompt } from "../prompts/document-qa.prompt";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from .env");
}

const gemini = new GoogleGenAI({ apiKey });

const CHAT_MODEL =
  process.env.GEMINI_CHAT_MODEL || "gemini-3.5-flash-lite";

interface ContextChunk {
  chunkIndex: number;
  content: string;
}

export async function generateAnswer(
  question: string,
  chunks: ContextChunk[]
): Promise<string> {
  const context = chunks
    .map(
      (chunk) =>
        `[Source: Chunk ${chunk.chunkIndex}]\n${chunk.content}`
    )
    .join("\n\n");

  const prompt = buildDocumentQaPrompt(question, context);

  const response = await gemini.models.generateContent({
    model: CHAT_MODEL,
    contents: prompt,
  });

  const answer = response.text;

  if (!answer) {
    throw new Error("Gemini returned an empty answer");
  }

  return answer;
}