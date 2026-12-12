import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware";
import { chatWithDocument } from "../controllers/chat.controller";

const router = Router();

router.post(
  "/:documentId",
  authenticateToken,
  chatWithDocument
);

export default router;