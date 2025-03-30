// api.ts
import axios from "axios";
import { APIResponse, ArticleData } from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL;

/**
 * Subscribe a user to the newsletter
 * @param email - User's email address
 * @returns Promise with subscription response
 */
export const subscribeToNewsletter = async (email: string): Promise<APIResponse> => {
  const response = await axios.post<APIResponse>(
    `${API_BASE_URL}/subscribers/add_subscriber`,
    { email },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

/**
 * Get article by ID
 * @param id - Article ID
 * @returns Promise with article data
 */
export const getArticleById = async (id: string): Promise<ArticleData> => {
  const response = await axios.get<ArticleData>(`${API_BASE_URL}/articles/${id}`);
  return response.data;
};

/**
 * Get all articles
 * @returns Promise with array of articles
 */
export const getAllArticles = async (): Promise<ArticleData[]> => {
  const response = await axios.get<ArticleData[]>(`${API_BASE_URL}/articles`);
  return response.data;
};