// types.ts

export interface SubscriptionStatus {
    message: string;
    type: "success" | "error" | "";
  }
  
  export interface SubscriberResponse {
    message: string;
  }
  
  export interface NewsletterSubscriptionProps {
    // Add any props needed for the component
  }