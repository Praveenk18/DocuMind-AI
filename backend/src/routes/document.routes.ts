
import "dotenv/config";
import { Router } from "express";
import { upload } from "../config/upload";
import { authenticateToken } from "../middleware/auth.middleware";
import { uploadDocument } from "../controllers/document.controller";

const router = Router();

router.post(
  "/upload",
  authenticateToken,
  upload.single("document"),
  uploadDocument
);

export default router;
