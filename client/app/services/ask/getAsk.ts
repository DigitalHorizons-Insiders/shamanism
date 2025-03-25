// ask/getAsk.ts

import axios from "axios";
import { toast } from "sonner";
import { AskShaman, QnaSearchFilter } from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL;

export const searchQuestions = async (filters: QnaSearchFilter): Promise<AskShaman[]> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/qna/search`,
      filters
    );

    if (response.status === 200 && response.data.success) {
      return response.data.data;
    }
    return [];
  } catch (error) {
    toast.error("Failed to fetch questions");
    console.error("Fetch error:", error);
    return [];
  }
};

export const updateAnswer = async (questionId: string, newAnswer: string, token: string): Promise<boolean> => {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/qna/updateqna/${questionId}`,
      {
        answer: newAnswer,
        isAnswered: true,
      },
      {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      }
    );

    if (response.status === 200 && response.data.success) {
      toast.success("Answer updated successfully");
      return true;
    }
    return false;
  } catch (error) {
    toast.error("Failed to update answer");
    console.error("Submit error:", error);
    return false;
  }
};

export const deleteQuestion = async (questionId: string): Promise<boolean> => {
  try {
    const response = await axios.delete(
      `${API_BASE_URL}/qna/deleteqna/${questionId}`
    );

    if (response.status === 200 && response.data.success) {
      toast.success("Question deleted successfully");
      return true;
    }
    return false;
  } catch (error) {
    toast.error("Failed to delete question");
    console.error("Delete error:", error);
    return false;
  }
};