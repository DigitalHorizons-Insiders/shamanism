// api.ts
import axios from "axios";
import { SubscriberResponse } from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL;

/**
 * Subscribe a user to the newsletter
 * @param email User's email address
 * @returns Promise with subscription response
 */
export const subscribeToNewsletter = async (email: string): Promise<SubscriberResponse> => {
  const response = await axios.post<SubscriberResponse>(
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
 * @param id Article ID
 * @returns Promise with article data
 */
export const getArticleById = async (id: string) => {
  const response = await axios.get(`${API_BASE_URL}/articles/${id}`);
  return response.data;
};