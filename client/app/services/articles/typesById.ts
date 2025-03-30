// types.ts
export interface Article {
  _id: string;
  heading: string;
  subHeading?: string;
  backgroundImageUrl: string;
  category?: string;
  author?: string;
  authorInfo?: string;
  authorBookImgUrl?: string;
  htmlContent?: string;
  adjacentArticles?: {
    next: {
      _id: string;
      heading: string;
      backgroundImageUrl: string;
    } | null;
    previous: {
      _id: string;
      heading: string;
      backgroundImageUrl: string;
    } | null;
  };
}