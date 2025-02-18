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

Article.schema.index({
  author: 'text',
  heading: 'text',
  category: 'text',
  subHeading: 'text',
  content: 'text'
}, {
  weights: {
    author: 10,
    heading: 8,
    category: 8,
    subHeading: 5,
    content: 3
  },
  name: "ArticleSearchIndex"
});

export const searchArticlesInDB = async (query) => {
  try {
    const searchConditions = {
      $or: [
        { heading: { $regex: query, $options: 'i' } },
        { subHeading: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } },
        { author: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } }
      ]
    };

    const articles = await Article.find(searchConditions)
      .select('-htmlContent') // Exclude large html content from results
      .sort({ createdAt: -1 });

    return articles;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};


// In articleRepository.js - Add this new function
export const getAdjacentArticles = async (currentArticleId) => {
  try {
    // 1. Get current article
    const currentArticle = await Article.findById(currentArticleId);
    if (!currentArticle) {
      throw new Error("Article not found");
    }

    // 2. Get next article (older post)
    const nextArticle = await Article.findOne({
      createdAt: { $lt: currentArticle.createdAt }
    })
    .sort({ createdAt: -1 })
    .lean();

    // 3. Get previous article (newer post)
    const previousArticle = await Article.findOne({
      createdAt: { $gt: currentArticle.createdAt }
    })
    .sort({ createdAt: 1 })
    .lean();

    return {
      next: nextArticle,
      previous: previousArticle
    };
  } catch (error) {
    throw new Error(`Error fetching adjacent articles: ${error.message}`);
  }
};



export default {
  getArticleByIdRepository,
  findAllArticles,
  getArticlesCount,
  createArticle,
  updateArticle,
  deleteArticleRepo,
  searchArticlesInDB,
  getAdjacentArticles 
};
