import express from "express";
import {
  getAllArticlesController,
  getArticleByIdController,
  updateArticleController,
  createArticleController,
} from "../controllers/articleController.js";

const router = express.Router();

router.post("/create", createArticleController);
router.get("/", getAllArticlesController);
router.get("/:articleId", getArticleByIdController);
router.put("/:articleId", updateArticleController);

export default router;
