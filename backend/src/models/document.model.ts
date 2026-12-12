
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
