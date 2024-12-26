import AWS from "aws-sdk";
import { s3 } from "../config/awsConfig.js";
import { logger } from "../middleware/loggerMiddleware.js";

const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY = 1000;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const uploadFileToS3 = async (file, filename, onProgress) => {
  logger.info(`Starting upload for ${filename} to S3...`);
  let retryCount = 0;

  while (retryCount < MAX_RETRIES) {
    try {
      const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: filename,
        Body: file.buffer,
        ContentType: file.mimetype,
      };

      const upload = s3.upload(params);

      // Track upload progress
      upload.on("httpUploadProgress", (progress) => {
        const percentage = ((progress.loaded / progress.total) * 100).toFixed(
          2
        );
        logger.info(`${filename} - Progress: ${percentage}%`);
        onProgress(percentage);
      });

      await upload.promise();
      logger.info(`Successfully uploaded ${filename} to S3`);
      return getS3FileUrl(filename);
    } catch (error) {
      retryCount++;
      logger.error(`Upload attempt ${retryCount} failed: ${error.message}`);

      if (retryCount === MAX_RETRIES) {
        throw new Error(
          `Failed to upload ${filename} after ${MAX_RETRIES} attempts`
        );
      }

      await delay(INITIAL_RETRY_DELAY * Math.pow(2, retryCount - 1));
    }
  }
};

export const getS3FileUrl = (filename) => {
  return `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${filename}`;
};
