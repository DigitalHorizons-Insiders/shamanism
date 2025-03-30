export interface Article {
    _id: string;
    heading: string;
    subHeading: string;
    author: string;
    authorInfo: string;
    category: string;
    backgroundImageUrl: string;
    authorBookImgUrl: string;
    content: string;
    htmlContent: string;
  }
  
  export interface ArticlesResponse {
    articles: Article[];
    totalPages: number;
  }
  
  export interface ArticleFormData {
    heading: string;
    subHeading: string;
    author: string;
    authorInfo: string;
    category: string;
    backgroundImageUrl: string;
    authorBookImgUrl: string;
    content: string;
    htmlContent?: string;
  }
  
  export interface FileUploadResponse {
    status: 'progress' | 'complete' | 'error';
    url?: string;
    message?: string;
    progress?: number;
  }