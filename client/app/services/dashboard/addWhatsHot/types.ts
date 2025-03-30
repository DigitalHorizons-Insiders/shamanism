// types.ts

export interface Item {
    title: string;
    author: string;
    content: string;
    available: string;
    price: string;
    image: string;
  }
  
  export interface Post {
    month: string;
    year: string;
    title: string;
    description: string;
    body: string;
    coverImage: string;
    sections: Item[];
  }
  
  export interface UploadResponse {
    status: string;
    progress?: string;
    url?: string;
    message?: string;
  }
  
  export interface LoadingState {
    [key: string]: boolean;
  }