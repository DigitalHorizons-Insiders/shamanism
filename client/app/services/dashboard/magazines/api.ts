// magazineApi.ts
import axios from "axios";
import { ApiResponse, Magazine, MagazineCreateRequest, MagazineResponse, FileUploadProgressEvent } from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL || '';

export const createMagazine = async (
  magazineData: MagazineCreateRequest, 
  token: string
): Promise<ApiResponse<MagazineResponse>> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/magazine/create`,
      magazineData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return {
      data: response.data.data,
      message: response.data.message,
      status: response.status
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return {
        error: error.response.data.error || "Failed to create magazine",
        status: error.response.status
      };
    }
    return {
      error: "An unexpected error occurred",
      status: 500
    };
  }
};

export const getMagazineById = async (
  id: string, 
  token: string
): Promise<ApiResponse<MagazineResponse>> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/magazine/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return {
      data: response.data.data,
      status: response.status
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return {
        error: error.response.data.error || "Failed to fetch magazine",
        status: error.response.status
      };
    }
    return {
      error: "An unexpected error occurred",
      status: 500
    };
  }
};

export const uploadFile = async (
  file: File, 
  type: string, 
  token: string,
  onProgress?: (progress: number) => void
): Promise<string | undefined> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);

  try {
    const response = await fetch(
      `${API_BASE_URL}/file/upload`,
      {
        method: "POST",
        body: formData,
        headers: {
          Accept: "text/event-stream",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");
    let uploadedUrl: string | undefined;

    while (true) {
      const { done, value } = await reader!.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n\n");
      
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const data = JSON.parse(line.slice(6)) as FileUploadProgressEvent;
          
          if (data.status === "complete") {
            uploadedUrl = data.url;
          } else if (data.status === "error") {
            console.error(data.message);
            throw new Error(data.message);
          } else if (data.status === "progress" && onProgress && data.progress) {
            onProgress(data.progress);
          }
        }
      }
    }

    return uploadedUrl;
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Upload failed: ${error.message}`);
    } else {
      console.error(`Upload failed: ${error}`);
    }
    throw error;
  }
};