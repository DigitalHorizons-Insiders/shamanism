import {
  getAllArticlesService,
  getArticleByIdService,
  updateArticlesService,
  deleteArticleService,
  searchArticles
} from "../services/articleService.js";
import { createArticle } from "../repositories/articleRepository.js";
import Article from "../models/articlesModels.js";

export const getAllArticlesController = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, category, month, year } = req.query;
    const filters = {};
   
    if (status) filters.status = status;
    if (category) filters.category = category;
    if (month) filters.month = parseInt(month);
    if (year) filters.year = parseInt(year);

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


export const handleSearch = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required'
      });
    }

    const searchResults = await searchArticles(query);

    return res.status(200).json({
      success: true,
      ...searchResults
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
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

export const deleteArticleController = async (req, res) => {
  const articleId = req.params.articleId;

  if (!articleId) {
    return res.status(400).json({ message: "Article ID is required" });
  }

  try {
    const result = await deleteArticleService(articleId);

    if (result.success) {
      return res.status(200).json({ message: "Article deleted successfully" });
    } else {
      return res
        .status(404)
        .json({ message: result.message || "Article not found" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Error deleting article" });
  }
};

export const updateArticleController = async (req, res) => {
  const articleId = req.params.articleId;
  const articleBody = req.body;

  if (!articleId) {
    return res.status(400).json({ message: "Article ID is required" });
  }

  if (!articleBody) {
    return res.status(400).json({ message: "Article body is required" });
  }

  try {
    const result = await updateArticlesService(articleId, articleBody);
    if (result.success) {
      return res.status(200).json({ message: "Article updated successfully" });
    } else {
      return res
        .status(500)
        .json({ message: result.message || "Error updating article" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Error updating article" });
  }
};



export const createArticleController = async (req, res) => {
  try {
    const { heading } = req.body;

    // Validate required fields at controller level
    if (!heading) {
      return res.status(400).json({ message: "Heading is required" });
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
