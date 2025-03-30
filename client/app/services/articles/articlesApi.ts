// api/articleService.ts
import axios from "axios";
import { Article } from "./typesgetArticles";

/**
 * Fetches all articles for the current month or specified month
 * @param month Optional month number (1-12)
 * @returns Array of articles
 */
export const fetchArticles = async (month?: number): Promise<Article[]> => {
  try {
    const currentMonth = month || new Date().getMonth() + 1;
    const response = await axios.get(
      `${process.env.BACKEND_BASE_URL}/articles`,
      {
        params: {
          month: currentMonth,
        },
      }
    );
    return response.data.articles;
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
};

/**
 * Fetches a single article by its ID
 * @param id Article ID
 * @returns Single article or null if not found
 */
export const fetchArticleById = async (id: string): Promise<Article | null> => {
  try {
    const response = await axios.get(
      `${process.env.BACKEND_BASE_URL}/articles/${id}`
    );
    return response.data.article;
  } catch (error) {
    console.error(`Error fetching article with ID ${id}:`, error);
    return null;
  }
};

/**
 * Fetches all articles (without month filtering)
 * @returns Array of all articles
 */
export const fetchAllArticles = async (): Promise<Article[]> => {
  try {
    const response = await axios.get(
      `${process.env.BACKEND_BASE_URL}/articles/all`
    );
    return response.data.articles;
  } catch (error) {
    console.error("Error fetching all articles:", error);
    return [];
  }
};
