import {
  createArticleService,
  getAllArticlesService,
  getArticleByIdService,
  updateArticleService,
} from "../services/articleService.js";
import { createArticle } from "../repositories/articleRepository.js";

export const getAllArticlesController = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, category } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (category) filters.category = category;

    const articlesData = await getAllArticlesService({
      page: parseInt(page),
      limit: parseInt(limit),
      filters,
    });

    return res.status(200).json({
      articles: articlesData.articles,
      currentPage: articlesData.currentPage,
      totalPages: articlesData.totalPages,
      totalArticles: articlesData.totalArticles,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getArticleByIdController = async (req, res) => {
  try {
    const articleId = req.params.articleId;
    if (!articleId) {
      return res.status(400).json({ message: "Article ID is required" });
    }

    const article = await getArticleByIdService(articleId);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    return res.status(200).json(article);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateArticleController = async (req, res) => {
  try {
    const articleId = req.params.articleId;
    const updates = req.body;

    if (!articleId) {
      return res.status(400).json({ message: "Article ID is required" });
    }

    const updatedArticle = await updateArticleService(articleId, updates);
    if (!updatedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    return res.status(200).json(updatedArticle);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};

export const createArticleController = async (req, res) => {
  try {
    const { heading, subHeading } = req.body;

    // Validate required fields at controller level
    if (!heading || !subHeading || !req.body.articleImage) {
      return res
        .status(400)
        .json({ message: "Heading and Subtitle are required" });
    }

    await createArticle(req.body);
    return res.status(200).json({ message: "Article saved with success" });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};
