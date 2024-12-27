import express from "express";
import {
  getAllArticlesController,
  getArticleByIdController,
  createArticleController,
} from "../controllers/articleController.js";

const router = express.Router();

router.post("/create", createArticleController);
router.get("/", getAllArticlesController);
router.get("/:articleId", getArticleByIdController);

export default router;
