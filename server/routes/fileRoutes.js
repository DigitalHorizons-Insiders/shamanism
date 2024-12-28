import express from "express";
import { uploadFileController } from "../controllers/fileController.js";
import { upload } from "../middleware/multerMiddleware.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/upload",
  authenticateToken,
  upload.single("file"),
  uploadFileController
);
export default router;
