// api-service.ts
import axios from "axios";
import { AskShaman, SearchQnaParams } from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL;

/**
 * API service for Ask Shaman functionality
 */
export const askShamanService = {
  /**
   * Submit a new question to the shaman
   * @param formData Question data
   * @returns Promise with the response
   */
  submitQuestion: async (formData: AskShaman) => {
    const response = await axios.post<AskShaman>(
      `${API_BASE_URL}/qna/`,
      formData
    );
    return response;
  },

  /**
   * Search for answered questions
   * @param params Search parameters
   * @returns Promise with the search results
   */
  searchQnas: async (params: SearchQnaParams) => {
    const response = await axios.post(
      `${API_BASE_URL}/qna/search`,
      params
    );
    return response;
  },

  /**
   * Get a specific question by ID
   * @param id Question ID
   * @returns Promise with the question data
   */
  getQnaById: async (id: string) => {
    const response = await axios.get<AskShaman>(
      `${API_BASE_URL}/qna/${id}`
    );
    return response;
  }
};