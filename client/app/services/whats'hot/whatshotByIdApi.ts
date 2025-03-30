// api.ts
import axios from 'axios';
import { HotItem } from './typesWhatsHotByID';

// Create an axios instance with default config
const api = axios.create({
  baseURL: process.env.BACKEND_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests when available
export const configureApi = (token?: string) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

// Get a single hot item by ID
export const getHotItemById = async (id: string, token?: string): Promise<HotItem> => {
  try {
    configureApi(token);
    const response = await api.get<HotItem>(`/posts/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to fetch item details');
    }
    throw new Error('An unexpected error occurred');
  }
};

// You can add other API functions here as needed
// export const getAllHotItems = async (): Promise<HotItem[]> => { ... }