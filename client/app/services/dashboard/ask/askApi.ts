import axios from "axios";
import { toast } from "sonner";
import { AskShaman, QnaSearchFilter } from "./types";

// Get the base URL from environment variable
const API_BASE_URL = process.env.BACKEND_BASE_URL || "";

if (!API_BASE_URL) {
  console.warn("Warning: BACKEND_BASE_URL environment variable is not set");
}

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Set auth token for all requests
export const setAuthToken = (token: string) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

/**
 * Search questions with filters
 */
export const searchQuestions = async (
  filters: QnaSearchFilter
): Promise<AskShaman[]> => {
  try {
    console.log("Making request to:", `${API_BASE_URL}/qna/search`);
    console.log("With filters:", filters);
    
    const response = await api.post("/qna/search", filters);

    if (response.status === 200 && response.data.success) {
      return response.data.data || [];
    }
    
    return [];
  } catch (error) {
    console.error("Error searching questions:", error);
    toast.error("Failed to fetch questions");
    
    // Log more specific error information
    if (axios.isAxiosError(error)) {
      console.error("Response status:", error.response?.status);
      console.error("Response data:", error.response?.data);
      console.error("Request URL:", error.config?.url);
    }
    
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

    const response = await api.put(`/qna/updateqna/${questionId}`, {
      answer,
      isAnswered: true,
    });

    if (response.status === 200 && response.data.success) {
      toast.success("Answer updated successfully");
      return true;
    }
    
    return false;
  } catch (error) {
    console.error("Error updating answer:", error);
    toast.error("Failed to update answer");
    return false;
  }
};

/**
 * Delete a question
 */
export const deleteQuestion = async (questionId: string): Promise<boolean> => {
  try {
    const response = await api.delete(`/qna/deleteqna/${questionId}`);
    
    if (response.status === 200 && response.data.success) {
      toast.success("Question deleted successfully");
      return true;
    }
    
    return false;
  } catch (error) {
    console.error("Error deleting question:", error);
    toast.error("Failed to delete question");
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
    const response = await api.get(`/qna/${id}`);
    
    if (response.status === 200 && response.data.success) {
      return response.data.data;
    }
    
    return null;
  } catch (error) {
    console.error("Error fetching question:", error);
    toast.error("Failed to fetch question details");
    return null;
  }
};

export default api;