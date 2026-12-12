import "dotenv/config";
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET: string = process.env.JWT_SECRET || "";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from .env");
}

export interface AuthRequest extends Request {
    userId?: number;
}

export function authenticateToken(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication token is required",
        });
    }

    const token = authHeader.substring(7).trim();

    if (!token) {
        return res.status(401).json({
            message: "Authentication token is required",
        });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "number"
        ) {
            return res.status(401).json({
                message: "Invalid token payload",
            });
        }

        req.userId = decoded.userId;

        req.userId = decoded.userId;

        next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
}
