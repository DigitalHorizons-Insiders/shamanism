// magazineService.ts
import axios from "axios";

const BASE_URL = process.env.BACKEND_BASE_URL;

interface MagazineFormData {
  title: string;
  category: string;
  description: string;
  price: number;
  coverImageS3Url: string;
}

export const uploadFile = async (file: File, type: string = "magazine", token: string): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);

  const response = await fetch(`${BASE_URL}/file/upload`, {
    method: "POST",
    body: formData,
    headers: {
      Accept: "text/event-stream",
      Authorization: `Bearer ${token || ""}`,
    },
  });

  if (!response.ok) {
    throw new Error("File upload failed");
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
        const data = JSON.parse(line.slice(6));
        
        if (data.status === "complete") {
          uploadedUrl = data.url;
          return uploadedUrl;
        } else if (data.status === "error") {
          throw new Error(data.message || "Error uploading file");
        }
        
        // Return progress as an object with the numeric value
        if (data.progress) {
          // This will be handled by the caller for progress tracking
          // We could update this to use an observer pattern for better tracking
        }
      }
    }
  }

  if (!uploadedUrl) {
    throw new Error("Failed to get uploaded file URL");
  }

  return uploadedUrl;
};

export const createMagazine = async (magazineData: MagazineFormData, token: string) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/magazine/create`,
      magazineData,
      {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || "Failed to create magazine");
    }
    throw error;
  }
};

export const getMagazines = async (token: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/magazines`, {
      headers: {
        Authorization: `Bearer ${token || ""}`,
      },
    });
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || "Failed to fetch magazines");
    }
    throw error;
  }
};