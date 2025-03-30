// types/qna.ts

export interface QnA {
    _id: string;
    question: string;
    firstname: string;
    lastname?: string;
    createdAt: string;
    answer?: string;
    isAnswered: boolean;
    month?: string;
  }
  
  export interface Pagination {
    total: number;
    page: number;
    limit: number;
    pages: number;
  }
  
  export interface QnAFilters {
    year: string;
    month: string;
    page: number;
    limit: number;
    isAnswered: string;
  }
  
  // Month names array
  export const validMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];