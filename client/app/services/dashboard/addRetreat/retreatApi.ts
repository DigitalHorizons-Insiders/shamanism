// api.ts
import axios from 'axios';
import { FormValues, Retreat, UploadProgressData } from './types';

const API_BASE_URL = process.env.BACKEND_BASE_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor to attach auth token
export const setAuthToken = (token: string | undefined) => {
  api.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : '';
};

export const uploadRetreatImage = async (
  file: File, 
  token: string | undefined,
  onProgressUpdate: (progress: number) => void
): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", "retreats");

  const uploadResponse = await fetch(`${API_BASE_URL}/file/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token || ""}`,
    },
    body: formData,
  });

  if (!uploadResponse.ok) {
    throw new Error("Failed to initiate upload");
  }

  const reader = uploadResponse.body?.getReader();
  if (!reader) {
    throw new Error("Response body is not readable");
  }

  const decoder = new TextDecoder();
  let imageUrl = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const messages = chunk
      .split("\n")
      .filter((line) => line.trim().startsWith("data: "));

    for (const message of messages) {
      try {
        const jsonStr = message.replace("data: ", "");
        const data = JSON.parse(jsonStr) as UploadProgressData;

        switch (data.status) {
          case "uploading":
            if (data.progress) {
              const progress = parseFloat(data.progress);
              onProgressUpdate(progress);
            }
            break;

          case "complete":
            if (data.url) {
              onProgressUpdate(100);
              imageUrl = data.url;
              return data.url;
            }
            break;

          case "error":
            throw new Error(data.message || "Upload failed");
        }
      } catch (e) {
        console.error("Error parsing message:", e);
      }
    }
  }

  if (!imageUrl) {
    throw new Error("Upload completed but no URL was returned");
  }

  return imageUrl;
};

export const createRetreat = async (values: FormValues, token: string | undefined): Promise<Retreat> => {
  const cleanedValues = {
    ...values,
    topPara: values.topPara.filter((para) => para.trim() !== ""),
    bottomPara: values.bottomPara.filter((para) => para.trim() !== ""),
  };

  const response = await api.post('/retreats/', cleanedValues, {
    headers: {
      'Authorization': `Bearer ${token || ""}`
    }
  });

  return response.data;
};

export const getRetreatById = async (id: string, token: string | undefined): Promise<Retreat> => {
  const response = await api.get(`/retreats/${id}`, {
    headers: {
      'Authorization': `Bearer ${token || ""}`
    }
  });
  
  return response.data;
};

export const getAllRetreats = async (token: string | undefined): Promise<Retreat[]> => {
  const response = await api.get('/retreats/', {
    headers: {
      'Authorization': `Bearer ${token || ""}`
    }
  });
  
  return response.data;
};

export default api;