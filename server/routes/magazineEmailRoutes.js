import express from "express";
import {
  sendBulkEmails,
  checkProcessingStatus,
  resetProcessStatus,
  updateBatchStatus,
} from "../controllers/magazineEmailController.js";

const router = express.Router();

router.post("/send-bulk-emails", sendBulkEmails);
router.get("/status", checkProcessingStatus);
router.post("/reset-status", resetProcessStatus);
router.post("/update-batch-status", updateBatchStatus);

export default router;
