// api.ts
import axios from "axios";
import { SubscriberResponse } from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL;

// Function to subscribe user to newsletter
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

// Add a function to get articles by ID
export const getArticleById = async (id: string) => {
  const response = await axios.get(`${API_BASE_URL}/articles/${id}`);
  return response.data;
};