// types.ts

export interface SubscriptionStatus {
    message: string;
    type: "success" | "error" | "";
  }
  
  export interface APIResponse {
    message: string;
  }
  
  export interface ArticleData {
    id: string;
    title: string;
    content: string;
    // Add other article properties as needed
    createdAt?: string;
    updatedAt?: string;
    author?: string;
    // Add any other fields your articles might have
  }
  
  // Initial state for subscription status
  export const initialStatus: SubscriptionStatus = {
    message: "",
    type: "",
  };