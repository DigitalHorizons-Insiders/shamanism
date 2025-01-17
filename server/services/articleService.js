import {
  getArticleByIdRepository,
  findAllArticles,
  getArticlesCount,
  deleteArticleRepo,
  updateArticle
} from "../repositories/articleRepository.js";

import { createArticle } from "../repositories/articleRepository.js";

export const getAllArticlesService = async ({ page, limit, filters }) => {
  const skip = (page - 1) * limit;

  const articles = await findAllArticles({ skip, limit, filters });
  const totalArticles = await getArticlesCount(filters);
  const totalPages = Math.ceil(totalArticles / limit);

  return {
    articles,
    currentPage: page,
    totalPages,
    totalArticles,
  };
};

export const getArticleByIdService = async (articleId) => {
  try {
    const article = await getArticleByIdRepository(articleId);
    if (!article) {
      throw new Error("Article not found");
    }
    return article;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteArticleService = async (articleId) => {
  try {
    const deleteResult = await deleteArticleRepo(articleId);

    if (deleteResult.deletedCount === 0) {
      return { success: false, message: "Article not found or already deleted" };
    }

    return { success: true };
  } catch (error) {
    throw new Error(error.message || "Error deleting article");
  }
};

export const updateArticlesService = async (articleId, articleBody) => {
  try {

    const newArticle = await updateArticle(articleId, articleBody);
    return { success: true, newArticle };
  } catch (error) {
    throw new Error(error.message || "Error updating article");
  }
};
export default {
  getArticleByIdService,
  getAllArticlesService,
  updateArticlesService,
  deleteArticleService
};
