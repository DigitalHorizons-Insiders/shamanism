export interface Article {
    _id: string;
    createdAt: string;
    heading: string;
    subHeading: string;
    content: string;
    backgroundImageUrl: string;
    category: string;
    author: string;
    authorInfo: string;
    authorBookImgUrl: string;
    htmlContent: string;
    month?: number;
    year?: number;
  }
  
  export interface ArticlesResponse {
    articles: Article[];
    totalCount?: number;
    page?: number;
    pageSize?: number;
  }
  
  export interface GetArticlesParams {
    page?: number;
    pageSize?: number;
    month?: number;
    year?: number;
    category?: string;
    searchTerm?: string;
  }
  export interface Heights {
    odd: {
      mobile: string;
      default: string;
      xl: string;
      "2xl": string;
    };
    even: {
      mobile: string;
      default: string;
      xl: string;
      "2xl": string;
    };
    bottom: {
      oddMobile: string;
      evenMobile: string;
      odd: string;
      even: string;
      xl: {
        odd: string;
        even: string;
      };
    };
  }
  
  // Background colors array type
  export type BgColors = string[];
  