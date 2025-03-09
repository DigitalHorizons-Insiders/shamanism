import express from "express";
import {
  getAllArticlesController,
  getArticleByIdController,
  createArticleController,
  deleteArticleController,
  updateArticleController,
  handleSearch
} from "../controllers/articleController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", authenticateToken, createArticleController);
router.get("/", getAllArticlesController);
router.get("/:articleId", getArticleByIdController);
router.delete("/:articleId", authenticateToken, deleteArticleController);
router.put("/:articleId", authenticateToken, updateArticleController);
router.get('/search/articles', handleSearch);

export default router;
