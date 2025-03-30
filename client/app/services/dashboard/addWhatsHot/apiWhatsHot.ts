// postApi.ts
import axios from 'axios';
import { Post, UploadResponse } from './types';

const API_BASE_URL = process.env.BACKEND_BASE_URL || '';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Set auth token for all requests
export const setAuthToken = (token: string | undefined) => {
  api.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : '';
};

// Upload file and handle streaming response
export const uploadFile = async (
  file: File,
  token: string | undefined,
  fileType: string = "retreats",
  onProgress?: (data: UploadResponse) => void
): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', fileType);

  const response = await fetch(`${API_BASE_URL}/file/upload`, {
    method: "POST",
    body: formData,
    headers: {
      Accept: "text/event-stream",
      Authorization: `Bearer ${token || ""}`,
    },
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("Response body is not readable");
  }

  const decoder = new TextDecoder("utf-8");
  let imageUrl = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split("\n\n");

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = JSON.parse(line.slice(6)) as UploadResponse;
        
        if (onProgress) {
          onProgress(data);
        }

        if (data.status === "complete" && data.url) {
          imageUrl = data.url;
          return imageUrl;
        } else if (data.status === "error") {
          throw new Error(data.message || "Upload failed");
        }
      }
    }
  }

  if (!imageUrl) {
    throw new Error("Upload completed but no URL was returned");
  }

  return imageUrl;
};

// Create a new post
export const createPost = async (post: Post, token: string | undefined): Promise<Post> => {
  const response = await api.post('/posts', post, {
    headers: {
      'Authorization': `Bearer ${token || ""}`
    }
  });
  
  return response.data;
};

// Get post by ID
export const getPostById = async (id: string, token: string | undefined): Promise<Post> => {
  const response = await api.get(`/posts/${id}`, {
    headers: {
      'Authorization': `Bearer ${token || ""}`
    }
  });
  
  return response.data;
};

// Get all posts
export const getAllPosts = async (token: string | undefined): Promise<Post[]> => {
  const response = await api.get('/posts', {
    headers: {
      'Authorization': `Bearer ${token || ""}`
    }
  });
  
  return response.data;
};

export default api;