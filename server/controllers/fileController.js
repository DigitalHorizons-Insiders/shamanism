import { logger } from "../middleware/loggerMiddleware.js";
import { uploadFile } from "../services/fileService.js";
import fs from "fs";

export const uploadFileController = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File is required" });
  }

  // Set headers for SSE
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    // Send progress updates
    const sendProgress = (progress) => {
      res.write(`data: ${JSON.stringify(progress)}\n\n`);
    };

    req.on("close", () => {
      logger.info("File Upload Connection Closed");
    });
    const s3Url = await uploadFile(req, sendProgress);

    res.write(
      `data: ${JSON.stringify({
        status: "complete",
        message: "File uploaded successfully!",
        url: s3Url,
      })}\n\n`
    );
    res.end();
  } catch (error) {
    res.write(
      `data: ${JSON.stringify({
        status: "error",
        message: error.message,
      })}\n\n`
    );
    res.end();
  }
};
