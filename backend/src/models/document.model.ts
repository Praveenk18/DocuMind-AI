
import { db } from "../config/database";
import type { ResultSetHeader } from "mysql2";

export interface CreateDocumentInput {
  userId: number;
  originalName: string;
  storedName: string;
  mimeType: string;
  fileSize: number;
}

export async function createDocument(document: CreateDocumentInput) {
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO documents
      (user_id, original_name, stored_name, mime_type, file_size)
     VALUES (?, ?, ?, ?, ?)`,
    [
      document.userId,
      document.originalName,
      document.storedName,
      document.mimeType,
      document.fileSize,
    ]
  );

  return result;
}


export async function updateDocumentStatus(
  documentId: number,
  status: "uploaded" | "processing" | "completed" | "failed"
) {
  const [result] = await db.execute<ResultSetHeader>(
    `UPDATE documents
     SET status = ?
     WHERE id = ?`,
    [status, documentId]
  );

  return result;
}


export async function findDocumentByIdAndUserId(
  documentId: number,
  userId: number
) {
  const [rows] = await db.execute(
    `SELECT id, user_id, original_name, status
     FROM documents
     WHERE id = ? AND user_id = ?
     LIMIT 1`,
    [documentId, userId]
  );

  return (rows as Array<{
    id: number;
    user_id: number;
    original_name: string;
    status: string;
  }>)[0] ?? null;
}