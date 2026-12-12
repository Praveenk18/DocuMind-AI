import { db } from "../config/database";
import type { ResultSetHeader } from "mysql2";

export interface CreateChunkInput {
  documentId: number;
  chunkIndex: number;
  content: string;
  embedding?: number[];
}

export async function createDocumentChunk(chunk: CreateChunkInput) {
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO document_chunks
      (document_id, chunk_index, content, embedding)
     VALUES (?, ?, ?, ?)`,
    [
      chunk.documentId,
      chunk.chunkIndex,
      chunk.content,
      chunk.embedding ? JSON.stringify(chunk.embedding) : null,
    ]
  );

  return result;
}

export async function findChunksByDocumentId(documentId: number) {
  const [rows] = await db.execute(
    `SELECT id, document_id, chunk_index, content, embedding
     FROM document_chunks
     WHERE document_id = ?
     ORDER BY chunk_index ASC`,
    [documentId]
  );

  return rows;
}