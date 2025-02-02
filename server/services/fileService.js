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

  console.log("this is the quality", quality)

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
  const ONE_MB = 1024 * 1024;
  
  // For files larger than 5MB
  if (size > 5 * ONE_MB) {
    quality = 5;  
    logger.info("Using maximum compression for 5MB+ file, target: <1MB");
  }
  // For files between 4-5MB
  else if (size > 4 * ONE_MB) {
    quality = 10;
    logger.info("Using aggressive compression for 4-5MB file, target: <1MB");
  }
  // For files between 3-4MB
  else if (size > 3 * ONE_MB) {
    quality = 15;
    logger.info("Using high compression for 3-4MB file, target: <1MB");
  }
  // For files between 2-3MB
  else if (size > 2 * ONE_MB) {
    quality = 20;
    logger.info("Using medium-high compression for 2-3MB file, target: <1MB");
  }
  // For files between 1-2MB
  else if (size > ONE_MB) {
    quality = 25;
    logger.info("Using medium compression for 1-2MB file, target: <1MB");
  }
  // For files between 800KB-1MB
  else if (size > 800 * 1024) {
    quality = 60;
    logger.info("Using light compression for 800KB-1MB file");
  }
  // For files between 400KB-800KB
  else if (size > 400 * 1024) {
    quality = 70;
    logger.info("Using minimal compression for 400-800KB file");
  }
  // For files under 400KB
  else {
    quality = 80;
    logger.info("Using very light compression for small files");
  }

  return quality;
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
