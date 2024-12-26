import express from "express";
import { uploadFileController } from "../controllers/fileController.js";
import { upload } from "../middleware/multerMiddleware.js";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadFileController);
export default router;
