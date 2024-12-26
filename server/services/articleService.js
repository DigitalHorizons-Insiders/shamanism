import {
  getArticleByIdRepository,
  createArticle,
  updateArticle,
  findAllArticles,
  getArticlesCount,
} from "../repositories/articleRepository.js";

export const createArticleService = async (articleData) => {
  // Validate all required sections
  const requiredSections = [
    "section1",
    "section2",
    "section3",
    "section4",
    "section5",
    "section6",
  ];
  const missingSections = requiredSections.filter(
    (section) => !articleData.sections[section]
  );

  if (missingSections.length > 0) {
    throw new Error(`Missing required sections: ${missingSections.join(", ")}`);
  }

  // Validate section6 structure
  if (!articleData.sections.section6.concludingText) {
    throw new Error("Section 6 must include concludingText");
  }

  return await createArticle(articleData);
};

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

export const updateArticleService = async (articleId, updates) => {
  // Validate sections if they're being updated
  if (updates.sections) {
    const requiredSections = [
      "section1",
      "section2",
      "section3",
      "section4",
      "section5",
      "section6",
    ];
    const missingSections = requiredSections.filter(
      (section) => !updates.sections[section]
    );

    if (missingSections.length > 0) {
      throw new Error(
        `Missing required sections: ${missingSections.join(", ")}`
      );
    }

    if (!updates.sections.section6.concludingText) {
      throw new Error("Section 6 must include concludingText");
    }
  }

  return await updateArticle(articleId, updates);
};

export default {
  getArticleByIdService,
  updateArticleService,
  createArticleService,
  getAllArticlesService,
};
