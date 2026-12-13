import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware";
import { unlink } from "node:fs/promises";
import path from "node:path";

import {
  createDocument,
  updateDocumentStatus,
  findDocumentsByUserId,
  deleteDocumentByUserId,
} from "../models/document.model";

import { processPdfDocument } from "../services/document-processing.service";
import { storeChunksWithEmbeddings } from "../services/chunk-embedding.service";

export async function uploadDocument(
  req: AuthRequest,
  res: Response
) {
  let documentId: number | undefined;

  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF file",
      });
    }

    // Step 1: Save document details in MySQL
    const result = await createDocument({
      userId: req.userId,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
    });

    documentId = result.insertId;

    // Step 2: Mark document as processing
    await updateDocumentStatus(documentId, "processing");

    // Step 3: Extract PDF text and create chunks
    const processedDocument = await processPdfDocument(
      req.file.filename
    );

    // Step 4: Generate embeddings and store chunks
    const storedCount = await storeChunksWithEmbeddings(
      documentId,
      processedDocument.chunks
    );

    // Step 5: Mark document as completed
    await updateDocumentStatus(documentId, "completed");

    return res.status(201).json({
      message: "Document uploaded and processed successfully",
      document: {
        id: documentId,
        originalName: req.file.originalname,
        totalPages: processedDocument.totalPages,
        totalChunks: storedCount,
        status: "completed",
      },
    });
  } catch (error) {
    console.error("Document processing error:", error);

    if (documentId !== undefined) {
      try {
        await updateDocumentStatus(documentId, "failed");
      } catch (statusError) {
        console.error("Failed to update document status:", statusError);
      }
    }

    return res.status(500).json({
      message: "Document upload or processing failed",
    });
  }
}


export async function listDocuments(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const documents = await findDocumentsByUserId(req.userId);

    return res.status(200).json({
      documents,
    });
  } catch (error) {
    console.error("List documents error:", error);

    return res.status(500).json({
      message: "Failed to retrieve documents",
    });
  }
}


export async function deleteDocument(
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

    if (!Number.isSafeInteger(documentId) || documentId <= 0) {
      return res.status(400).json({
        message: "Invalid document ID",
      });
    }

    const document = await deleteDocumentByUserId(
      documentId,
      req.userId
    );

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    const filePath = path.join(
      process.cwd(),
      "uploads",
      document.stored_name
    );

    try {
      await unlink(filePath);
    } catch (error) {
      console.error("Failed to delete physical PDF:", error);
    }

    return res.status(200).json({
      message: "Document deleted successfully",
    });
  } catch (error) {
    console.error("Delete document error:", error);

    return res.status(500).json({
      message: "Failed to delete document",
    });
  }
}