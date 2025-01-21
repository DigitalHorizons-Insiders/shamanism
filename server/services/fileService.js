import { uploadFileToS3 } from "./s3Service.js";

const TYPE_PREFIX_MAP = {
  magazine: process.env.MAGAZINE_PREFIX || "magazines",
  article: process.env.ARTICLE_IMAGE_PREFIX || "articles",
  retreats: process.env.RETREAT_PREFIX || "retreats",
};

export const uploadFile = async (req, onProgress = () => {}) => {
  const prefix = TYPE_PREFIX_MAP[req.body.type];
  const file = req.file;

  const filename = `${prefix}/${Date.now()}-${file.originalname}`;

  try {
    const s3Url = await uploadFileToS3(file, filename, (progress) => {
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
