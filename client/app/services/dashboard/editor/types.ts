// types.ts
export interface ArticleFormData {
    backgroundImageUrl: string;
    heading: string;
    subHeading: string;
    category: string;
    author: string;
    authorInfo: string;
    authorBookImgUrl?: string;
    htmlContent?: string;
    content: string;
    month: number;
    year: number;
  }
  
  export const initialArticleData: ArticleFormData = {
    backgroundImageUrl: "",
    heading: "",
    subHeading: "",
    category: "",
    author: "",
    authorInfo: "",
    authorBookImgUrl: "",
    htmlContent: "",
    content: "",
    month: 0,
    year: new Date().getFullYear(),
  };
  
  export interface Month {
    value: number;
    label: string;
  }
  
  export const months: Month[] = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];