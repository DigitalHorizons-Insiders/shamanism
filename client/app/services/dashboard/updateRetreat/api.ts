// api.ts
import axios from 'axios';
import { FormValues, Retreat } from './types';
import toast from 'react-hot-toast';

const API_BASE_URL = process.env.BACKEND_BASE_URL;

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    // This is client-side code
    const session = JSON.parse(localStorage.getItem('next-auth.session-token') || '{}');
    return session?.user?.token || null;
  }
  return null;
};

// API functions
export const fetchRetreatsByMonthAndYear = async (month: string, year: number): Promise<Retreat[]> => {
  const loadingToast = toast.loading("Fetching retreats...");
  try {
    const response = await api.get(`/retreats/byMonthandYear?year=${year}&month=${month}`);
    toast.success("Retreats loaded successfully", { id: loadingToast });
    return response.data.data;
  } catch (error) {
    toast.error("Failed to fetch retreats", { id: loadingToast });
    throw error;
  }
};

export const updateRetreat = async (id: string, data: FormValues, token?: string): Promise<void> => {
  const loadingToast = toast.loading("Updating retreat...");
  try {
    const cleanedValues = {
      ...data,
      topPara: data.topPara.filter((para) => para.trim() !== ""),
      bottomPara: data.bottomPara.filter((para) => para.trim() !== ""),
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    await api.put(`/retreats/${id}`, cleanedValues, { headers });
    toast.success("Retreat updated successfully", { id: loadingToast });
  } catch (error) {
    toast.error("Failed to update retreat", { id: loadingToast });
    throw error;
  }
};

export const deleteRetreat = async (id: string, token?: string): Promise<void> => {
  const loadingToast = toast.loading("Deleting retreat...");
  try {
    const headers: Record<string, string> = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    await api.delete(`/retreats/${id}`, { headers });
    toast.success("Retreat deleted successfully", { id: loadingToast });
  } catch (error) {
    toast.error("Failed to delete retreat", { id: loadingToast });
    throw error;
  }
};

export const uploadFile = async (file: File, type: string, token?: string): Promise<{ url: string }> => {
  const loadingToast = toast.loading("Starting upload...");
  
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);

    const headers: Record<string, string | boolean> = {
      'Content-Type': 'multipart/form-data',
    };
    
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await api.post('/file/upload', formData, {
      headers,
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          toast.loading(`Uploading: ${progress}%`, { id: loadingToast });
        }
      },
    });

    toast.success("Upload complete!", { id: loadingToast });
    return response.data;
  } catch (error) {
    toast.error("Upload failed", { id: loadingToast });
    throw error;
  }
};

// Get a retreat by ID
export const getRetreatById = async (id: string): Promise<Retreat> => {
  try {
    const response = await api.get(`/retreats/${id}`);
    return response.data.data;
  } catch (error) {
    throw error;
  }
};