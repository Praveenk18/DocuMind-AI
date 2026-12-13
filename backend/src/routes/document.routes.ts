
import "dotenv/config";
import { Router } from "express";
import { upload } from "../config/upload";
import { authenticateToken } from "../middleware/auth.middleware";
import {
  uploadDocument,
  listDocuments,
  deleteDocument,
} from "../controllers/document.controller";

const router = Router();

router.post(
  "/upload",
  authenticateToken,
  upload.single("document"),
  uploadDocument
);

router.get("/", authenticateToken, listDocuments);

router.delete(
  "/:documentId",
  authenticateToken,
  deleteDocument
);
export default router;
