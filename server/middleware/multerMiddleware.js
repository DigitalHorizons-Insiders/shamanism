import multer from "multer";

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 1024 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (!file) {
      return cb(new Error("No file to upload!"), false);
    }
    const allowedTypes = /\.(jpg|jpeg|png|gif|zip|pdf)$/i; // Added 'i' flag for case-insensitive
    if (!file.originalname.toLowerCase().match(allowedTypes)) {
      return cb(
        new Error("Only JPG, JPEG, PNG, GIF, ZIP and PDF files are allowed!"),
        false
      );
    }
    cb(null, true);
  },
});
