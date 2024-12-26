import { logger } from "../middleware/loggerMiddleware.js";
import {
  getBulkEmailStatus,
  resetBulkEmailStatus,
  sendEmails,
} from "../services/magazineEmailService.js";

export const sendBulkEmails = async (req, res) => {
  const { mode, testEmails } = req.body;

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
    sendEmails(mode, testEmails)
      .then((result) => {
        logger.info(result.message);
      })
      .catch((err) => {
        logger.error(`Error occured while sending bulk email: ${err.message}`);
        resetBulkEmailStatus();
      });
    res.status(202).json({
      message: "Email processing started in the background.",
      status: "Processing",
    });
  } catch (err) {
    console.error(err);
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
