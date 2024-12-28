import express from "express";
import {
  sendBulkEmails,
  checkProcessingStatus,
  resetProcessStatus,
  updateBatchStatus,
} from "../controllers/magazineEmailController.js";
import {
  authenticateToken,
  emailApiKeyVerify,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/send-bulk-emails", emailApiKeyVerify, sendBulkEmails);
router.get("/status", authenticateToken, checkProcessingStatus);
router.post("/reset-status", authenticateToken, resetProcessStatus);
router.post("/update-batch-status", authenticateToken, updateBatchStatus);

export default router;
