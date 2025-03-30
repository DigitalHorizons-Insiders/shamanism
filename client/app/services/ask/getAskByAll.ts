// services/qnaService.ts

import axios from "axios";
import { QnA, Pagination, QnAFilters } from "./typesAskByAll";

const API_BASE_URL = process.env.BACKEND_BASE_URL;

export interface QnAResponse {
  success: boolean;
  data: QnA[];
  pagination: Pagination;
}

/**
 * Search for QnAs with filters
 */
export const searchQnAs = async (filters: QnAFilters): Promise<QnAResponse> => {
  try {
    const response = await axios.post<QnAResponse>(
      `${API_BASE_URL}/qna/search`,
      filters
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching QnAs:", error);
    throw error;
  }
};

/**
 * Get a QnA by ID
 */
export const getQnAById = async (id: string): Promise<QnA> => {
  try {
    const response = await axios.get<{ success: boolean; data: QnA }>(
      `${API_BASE_URL}/qna/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching QnA with ID ${id}:`, error);
    throw error;
  }
};