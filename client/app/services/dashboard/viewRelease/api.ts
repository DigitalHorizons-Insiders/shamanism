// api.ts
import axios from "axios";
import { 
    ArticlesResponse, 
    QNAResponse, 
    RetreatsResponse, 
    HotItem,
    Article
} from "./types";

const API_BASE_URL = process.env.BACKEND_BASE_URL || "";

// Articles API
export const fetchArticles = async (
    page: number, 
    limit: number = 6, 
    month: string, 
    year: string
): Promise<ArticlesResponse> => {
    try {
        const response = await axios.get<ArticlesResponse>(
            `${API_BASE_URL}/articles/?page=${page}&limit=${limit}&month=${month}&year=${year}`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching articles:", error);
        return { articles: [], totalPages: 0 };
    }
};

export const getArticleById = async (id: string): Promise<Article | null> => {
    try {
        const response = await axios.get<Article>(
            `${API_BASE_URL}/articles/${id}`
        );
        return response.data;
    } catch (error) {
        console.error(`Error fetching article with ID ${id}:`, error);
        return null;
    }
};

// Q&A API
export const fetchQnas = async (
    page: number,
    limit: number = 6,
    month: string,
    year: string,
    isAnswered: boolean
): Promise<QNAResponse> => {
    try {
        const response = await axios.post<QNAResponse>(
            `${API_BASE_URL}/qna/search`,
            {
                month,
                year,
                isAnswered,
                page,
                limit,
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching QNAs:", error);
        return { success: false, data: [], totalPages: 0 };
    }
};

// Retreats API
export const fetchRetreats = async (
    year: string,
    month: string
): Promise<RetreatsResponse> => {
    try {
        const response = await axios.get<RetreatsResponse>(
            `${API_BASE_URL}/retreats/byMonthandYear?year=${year}&month=${month}`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching retreats:", error);
        return { data: [], totalPages: 0 };
    }
};

// What's Hot API
export const fetchHotItems = async (
    year: string,
    month: string
): Promise<HotItem[]> => {
    try {
        const response = await axios.get<HotItem[]>(
            `${API_BASE_URL}/posts/fetchPostOnly?year=${year}&month=${month}`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching hot items:", error);
        return [];
    }
};