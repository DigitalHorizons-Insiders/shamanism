// api.ts
import axios from "axios";
import { Article } from "./typesById";

// Base API configuration
const api = axios.create({
  baseURL: process.env.BACKEND_BASE_URL
});

// Article-related API functions
export const articleApi = {
  // Get article by ID
  getArticleById: async (articleId: string): Promise<Article> => {
    try {
      const response = await api.get<Article>(`/articles/${articleId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching article:", error);
      throw error;
    }
  }
};