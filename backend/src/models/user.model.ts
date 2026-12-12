
import { db } from "../config/database";
import type { ResultSetHeader } from "mysql2";

export interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
}

export async function createUser(user: CreateUserInput) {
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO users (name, email, password_hash)
     VALUES (?, ?, ?)`,
    [user.name, user.email, user.passwordHash]
  );

  return result;
}

export async function findUserByEmail(email: string) {
  const [rows] = await db.execute(
    `SELECT id, name, email, password_hash
     FROM users
     WHERE email = ?
     LIMIT 1`,
    [email]
  );

  return (rows as Array<{
    id: number;
    name: string;
    email: string;
    password_hash: string;
  }>)[0] ?? null;
}
