// askApi.ts
import axios from "axios";
import { AskShaman, QnaSearchFilter } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Set auth token for all requests
export const setAuthToken = (token: string) => {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

/**
 * Search questions with filters
 */
export const searchQuestions = async (
  filters: QnaSearchFilter
): Promise<AskShaman[]> => {
  try {
    const queryParams = new URLSearchParams();

    if (filters.isAnswered) {
      queryParams.append("isAnswered", filters.isAnswered);
    }

    if (filters.year) {
      queryParams.append("year", filters.year.toString());
    }

    if (filters.month) {
      queryParams.append("month", filters.month.toString());
    }

    const response = await api.get(`/api/ask/search?${queryParams.toString()}`);
    return response.data || [];
  } catch (error) {
    console.error("Error searching questions:", error);
    return [];
  }
};

/**
 * Update answer for a question
 */
export const updateAnswer = async (
  questionId: string,
  answer: string,
  token: string
): Promise<boolean> => {
  try {
    if (token) {
      setAuthToken(token);
    }

    const response = await api.put(`/api/ask/${questionId}`, { answer });
    return response.status === 200;
  } catch (error) {
    console.error("Error updating answer:", error);
    return false;
  }
};

/**
 * Delete a question
 */
export const deleteQuestion = async (questionId: string): Promise<boolean> => {
  try {
    const response = await api.delete(`/api/ask/${questionId}`);
    return response.status === 200;
  } catch (error) {
    console.error("Error deleting question:", error);
    return false;
  }
};

/**
 * Get question by ID
 */
export const getQuestionById = async (
  id: string
): Promise<AskShaman | null> => {
  try {
    const response = await api.get(`/api/ask/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching question:", error);
    return null;
  }
};

/**
 * Get all articles (maintaining compatibility with getArticles functionality)
 */
export const getArticles = async (): Promise<any[]> => {
  try {
    const response = await api.get("/api/articles");
    return response.data || [];
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
};

/**
 * Get article by ID (maintaining the functionality you wanted to keep)
 */
export const getArticleById = async (id: string): Promise<any | null> => {
  try {
    const response = await api.get(`/api/articles/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
};

export default api;
