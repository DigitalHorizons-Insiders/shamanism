import { logger } from "../middleware/loggerMiddleware.js";
import {
  processEmailBatches,
  resetBulkEmailStatus,
  getBulkEmailStatus,
  updateBatchStatusInDB,
} from "../services/magazineEmailService.js";

export const sendBulkEmails = async (req, res) => {
  const { mode, testEmails, magazineId } = req.body;

  if (!["production", "test"].includes(mode)) {
    return res
      .status(400)
      .json({ message: 'Invalid mode. Use "production" or "test".' });
  }

  if (
    mode === "test" &&
    (!testEmails || !Array.isArray(testEmails) || testEmails.length === 0)
  ) {
    return res
      .status(400)
      .json({ message: 'For "test" mode, provide an array of test emails.' });
  }

  try {
    const response = await processEmailBatches(mode, testEmails, magazineId);
    res.status(202).json(response);
  } catch (err) {
    logger.error(`Error occurred while sending bulk email: ${err.message}`);
    await resetBulkEmailStatus();
    res.status(500).json({ message: err.message });
  }
};

export const checkProcessingStatus = async (req, res) => {
  const status = await getBulkEmailStatus();
  res
    .status(200)
    .json({ message: status.isProcessing ? "Processing" : "Idle" });
};

export const resetProcessStatus = async (req, res) => {
  await resetBulkEmailStatus();
  res.status(200).json({ message: "Bulk email progress has been reset." });
};

export const updateBatchStatus = async (req, res) => {
  const { jobId, batchId, status, successEmails, errorEmails } = req.body;

  try {
    await updateBatchStatusInDB(
      jobId,
      batchId,
      status,
      successEmails,
      errorEmails
    );
    res.status(200).json({ message: "Batch status updated successfully." });
  } catch (err) {
    logger.error(`Error occurred while updating batch status: ${err.message}`);
    res.status(500).json({ message: err.message });
  }
};
