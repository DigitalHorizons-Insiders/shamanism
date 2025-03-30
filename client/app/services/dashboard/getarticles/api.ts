import axios from 'axios';
import { Article, ArticleFormData, ArticlesResponse } from './types';

const BASE_URL = process.env.BACKEND_BASE_URL || '';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests when available
export const setAuthToken = (token: string | undefined) => {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

// Articles API functions
export const articlesApi = {
  // Get paginated articles
  getArticles: async (page: number = 1, limit: number = 6): Promise<ArticlesResponse> => {
    try {
      const response = await apiClient.get<ArticlesResponse>(`/articles/?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching articles:', error);
      throw error;
    }
  },

  // Get single article by ID
  getArticleById: async (id: string): Promise<Article> => {
    try {
      const response = await apiClient.get<Article>(`/articles/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching article with ID ${id}:`, error);
      throw error;
    }
  },

  // Update an article
  updateArticle: async (id: string, data: ArticleFormData): Promise<Article> => {
    try {
      const response = await apiClient.put<Article>(`/articles/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating article:', error);
      throw error;
    }
  },

  // Delete an article
  deleteArticle: async (id: string): Promise<void> => {
    try {
      await apiClient.delete(`/articles/${id}`);
    } catch (error) {
      console.error('Error deleting article:', error);
      throw error;
    }
  }
};

// File upload API
export const uploadFile = async (
  file: File,
  type: string = 'article',
  token: string
): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);

  try {
    const response = await fetch(`${BASE_URL}/file/upload`, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'text/event-stream',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('Network response was not ok');

    const reader = response.body?.getReader();
    const decoder = new TextDecoder('utf-8');
    let fileUrl = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = JSON.parse(line.slice(6));
          if (data.status === 'complete') {
            fileUrl = data.url;
            break;
          } else if (data.status === 'error') {
            throw new Error(data.message);
          }
        }
      }
    }

    return fileUrl;
  } catch (error) {
    console.error(`Upload failed: ${error.message}`);
    throw error;
  }
};