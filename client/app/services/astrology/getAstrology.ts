// getAstrology.ts
import axios, { AxiosError } from "axios";
import { ApiResponse, ZodiacSign } from "./types";

export const fetchZodiacSigns = async (): Promise<{ data: ZodiacSign[]; error?: string }> => {
  try {
    const response = await axios.get<ApiResponse>(
      `${process.env.BACKEND_BASE_URL}/astrology/zodiac-signs`
    );
    return { data: response.data.data || [] };
  } catch (err) {
    const error = err as AxiosError;
    let errorMessage = "Failed to fetch zodiac signs";
    if (
      error.response?.data &&
      typeof error.response.data === "object" &&
      "message" in error.response.data
    ) {
      errorMessage = (error.response.data as { message: string }).message;
    } else {
      errorMessage = error.message || errorMessage;
    }
    console.error("Error fetching signs:", error);
    return { data: [], error: errorMessage };
  }
};

export const updateZodiacSign = async (
  updatedSign: ZodiacSign,
  token: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await axios.put<ApiResponse>(
      `${process.env.BACKEND_BASE_URL}/astrology/zodiac-signs/${updatedSign._id}`,
      updatedSign,
      {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      }
    );
    return { success: response.status === 200 };
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Failed to update zodiac sign";
    console.error("Error updating sign:", error);
    return { success: false, error: errorMessage };
  }
};