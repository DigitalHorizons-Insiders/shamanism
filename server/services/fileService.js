import { logger } from "../middleware/loggerMiddleware.js";
import { uploadFileToS3 } from "./s3Service.js";
import sharp from "sharp";

const TYPE_PREFIX_MAP = {
  magazine: process.env.MAGAZINE_PREFIX || "magazines",
  article: process.env.ARTICLE_IMAGE_PREFIX || "articles",
  retreats: process.env.RETREAT_PREFIX || "retreats",
};

export const uploadFile = async (req, onProgress = () => {}) => {
  const prefix = TYPE_PREFIX_MAP[req.body.type];
  const file = req.file;

  // Compress image if it's larger than 800KB
  let fileToUpload = file;
  if (file.size > 400 * 1024 && file.type !== "application/pdf") {
    fileToUpload = await compressImage(file);
  }

  const filename = `${prefix}/${Date.now()}-${file.originalname}`;

  try {
    const s3Url = await uploadFileToS3(fileToUpload, filename, (progress) => {
      onProgress({
        status: "uploading",
        progress: progress,
      });
    });
    onProgress({ status: "complete", progress: 100 });
    return s3Url;
  } catch (error) {
    onProgress({ status: "error", message: error.message });
    throw error;
  }
};

const generateSharpInstance = (file) => {
  let sharpInstance = sharp(file.buffer);
  let quality = generateQualityForImage(file.size);

  switch (file.mimetype) {
    case "image/jpeg":
      sharpInstance = sharpInstance.jpeg({ quality, progressive: true });
      break;
    case "image/jpg":
      sharpInstance = sharpInstance.jpeg({ quality, progressive: true });
      break;
    case "image/png":
      sharpInstance = sharpInstance.png({ quality, progressive: true });
      break;
    case "image/webp":
      sharpInstance = sharpInstance.webp({ quality });
      break;
    default:
      break;
  }

  return sharpInstance;
};

const generateQualityForImage = (size) => {
  let quality;
  // Expecting images to be around 200KB - 5MB
  // If mnore than 5MB, use maximum compression settings
  if (size > 5 * 1024 * 1024) {
    quality = 10;
    logger.info("Using maximum compression settings for very large file");
  } else if (size > 1024 * 1024) {
    quality = 50;
    logger.info("Using high compression settings (target: ~300KB)");
  } else if (size > 800 * 1024) {
    // 800KB - 1MB
    quality = 70;
    logger.info("Using medium-high compression settings");
  } else if (size > 400 * 1024) {
    // 400KB - 800KB
    quality = 80;
    logger.info("Using medium compression settings (target: ~200KB)");
  }
};

const compressImage = async (file) => {
  logger.info("Compressing image...");

  let sharpInstance = generateSharpInstance(file);

  try {
    const compressedBuffer = await sharpInstance.toBuffer();

    let fileToUpload = {
      ...file,
      buffer: compressedBuffer,
      size: compressedBuffer.length,
      mimetype: file.mimetype,
    };
    return fileToUpload && fileToUpload;
  } catch (error) {
    console.error("Image compression failed:", error);
    // If compression fails, will fall back to original file
    return file;
  }
};
