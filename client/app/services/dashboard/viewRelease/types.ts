// types.ts
export interface Article {
    _id: string;
    heading: string;
    content: string;
    htmlContent: string;
    backgroundImageUrl: string;
    month: number;
    year: number;
    author: string;
}

export interface ArticlesResponse {
    articles: Article[];
    totalPages: number;
}

export interface QNA {
    _id: string;
    question: string;
    answer: string;
    firstname: string;
    lastname: string;
    country: string;
    city: string;
    month: string;
    year: string;
    isAnswered: boolean;
    createdAt: string;
}

export interface QNAResponse {
    success: boolean;
    data: QNA[];
    totalPages?: number;
}

export interface Retreat {
    number: string;
    website: string | undefined;
    topPara: any;
    inn: string;
    _id: string;
    location: string;
    imgUrl: string;
}

export interface RetreatsResponse {
    data: Retreat[];
    totalPages: number;
}

export interface HotItem {
    _id: string;
    month: string;
    year: string;
    title: string;
    description: string;
    body: string;
    coverImage: string;
}

export interface HotItemsResponse {
    data: HotItem[];
    totalPages: number;
}

export type ContentType = "articles" | "qna" | "retreats" | "whatsHot";