import express from "express";
import {
  getAllArticlesController,
  getArticleByIdController,
  createArticleController,
} from "../controllers/articleController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", authenticateToken, createArticleController);
router.get("/", getAllArticlesController);
router.get("/:articleId", getArticleByIdController);

export default router;
