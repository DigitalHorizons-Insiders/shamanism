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
import Article from "../models/articlesModels.js";

const router = express.Router();

router.post("/create", authenticateToken, createArticleController);
router.get("/", getAllArticlesController);
router.get("/:articleId", getArticleByIdController);
router.delete("/:articleId", authenticateToken, deleteArticleController);
router.put("/:articleId", authenticateToken, updateArticleController);
router.get('/search/articles', handleSearch);
router.put("/update/update-month-year", async (req, res) => {
  try {
    const updateResult = await Article.updateMany({}, { $set: { month: 3, year: 2025 } });
    res.json({
      message: "All documents updated successfully",
      matchedCount: updateResult.matchedCount,
      modifiedCount: updateResult.modifiedCount,
    });
  } catch (error) {
    console.error("Error updating documents:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
