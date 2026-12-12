import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware";

import { findDocumentByIdAndUserId } from "../models/document.model";
import { searchRelevantChunks } from "../services/retrieval.service";
import { generateAnswer } from "../services/answer.service";

export async function chatWithDocument(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const documentId = Number(req.params.documentId);
    const { question } = req.body;

    if (!Number.isSafeInteger(documentId) || documentId <= 0) {
      return res.status(400).json({
        message: "Invalid document ID",
      });
    }

    if (
      typeof question !== "string" ||
      !question.trim() ||
      question.length > 2000
    ) {
      return res.status(400).json({
        message: "Please provide a valid question (maximum 2000 characters)",
      });
    }

    // Step 1: Verify document ownership
    const document = await findDocumentByIdAndUserId(
      documentId,
      req.userId
    );

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    if (document.status !== "completed") {
      return res.status(400).json({
        message: "Document is not ready for questions",
      });
    }

    // Step 2: Retrieve relevant chunks
    const chunks = await searchRelevantChunks(
      documentId,
      question.trim(),
      3
    );

    if (chunks.length === 0) {
      return res.status(404).json({
        message: "No relevant document content found",
      });
    }

    // Step 3: Generate an AI answer
    const answer = await generateAnswer(
      question.trim(),
      chunks
    );

    return res.status(200).json({
      question: question.trim(),
      answer,
      sources: chunks.map((chunk) => ({
        chunkIndex: chunk.chunkIndex,
        similarity: Number(chunk.score.toFixed(4)),
        content: chunk.content,
      })),
    });
  } catch (error) {
    console.error("Chat error:", error);

    return res.status(500).json({
      message: "Failed to generate an answer",
    });
  }
}