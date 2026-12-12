import "dotenv/config";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

export function generateToken(userId: number): string {
  return jwt.sign(
    { userId },
    JWT_SECRET as string,
    {
      expiresIn: "1d",
    }
  );
}