import Article from "../models/articlesModels.js";

export const getArticleByIdRepository = async (articleId) => {
  try {
    const article = await Article.findByIdAndUpdate(
      articleId,
      { $inc: { views: 1 } },
      { new: true } 
    );
    return article;
  } catch (error) {
    throw new Error("Error fetching article by ID");
  }
};

export const createArticle = async (articleData) => {
  const article = new Article(articleData);
  return await article.save();
};


export const deleteArticleRepo = async (articleId) => {
    return await Article.deleteOne({ _id: articleId })
};

export const findAllArticles = async ({ skip, limit, filters }) => {
  return await Article.find(filters)
    .sort({ createdAt: -1 }) // Sort by newest first
    .skip(skip)
    .limit(limit);
};

export const getArticlesCount = async (filters) => {
  return await Article.countDocuments(filters);
};

export const updateArticle = async (articleId, updates) => {
  return await Article.findByIdAndUpdate(articleId, updates, {
    new: true,
    runValidators: true,
  });
};

export default {
  getArticleByIdRepository,
  findAllArticles,
  getArticlesCount,
  createArticle,
  updateArticle,
  deleteArticleRepo
};
