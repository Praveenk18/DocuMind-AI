
import bcrypt from "bcrypt";
import { generateToken } from "../config/jwt";
import {
  createUser,
  findUserByEmail,
} from "../models/user.model";

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new Error("Email is already registered");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const result = await createUser({
    name,
    email,
    passwordHash,
  });

  return {
    id: result.insertId,
    name,
    email,
  };
}

export async function loginUser(
  email: string,
  password: string
) {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user.id);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    token,
  };
}
