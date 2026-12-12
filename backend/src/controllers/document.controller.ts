
import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware";
import { createDocument } from "../models/document.model";

export async function uploadDocument(
  req: AuthRequest,
  res: Response
) {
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

    const result = await createDocument({
      userId: req.userId,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
    });

    return res.status(201).json({
      message: "Document uploaded successfully",
      document: {
        id: result.insertId,
        originalName: req.file.originalname,
        fileSize: req.file.size,
        status: "uploaded",
      },
    });
  } catch (error) {
    console.error("Document upload error:", error);

    return res.status(500).json({
      message: "Document upload failed",
    });
  }
}
