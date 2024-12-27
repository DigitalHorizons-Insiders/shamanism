import {
  getArticleByIdRepository,
  findAllArticles,
  getArticlesCount,
} from "../repositories/articleRepository.js";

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
export default {
  getArticleByIdService,
  getAllArticlesService,
};
