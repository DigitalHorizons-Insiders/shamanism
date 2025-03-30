// api.ts
import axios from 'axios';
import { Magazine } from './types';

const API_BASE_URL = process.env.BACKEND_BASE_URL;

// Function to fetch all magazines
export const getAllMagazines = async (): Promise<Magazine[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/magazine/all`);
    return response.data;
  } catch (error) {
    console.error('Error fetching magazines:', error);
    throw error;
  }
};

// Function to get a magazine by ID
export const getMagazineById = async (id: string): Promise<Magazine> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/magazine/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching magazine with ID ${id}:`, error);
    throw error;
  }
};