import express from "express";
import {
  sendBulkEmails,
  checkProcessingStatus,
  resetProcessStatus,
} from "../controllers/magazineEmailController.js";

const router = express.Router();

router.post("/send-bulk-emails", sendBulkEmails);
router.get("/status", checkProcessingStatus);
router.post("/reset-status", resetProcessStatus);

export default router;
