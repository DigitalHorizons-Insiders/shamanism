// types.ts

export interface StatusState {
    message: string;
    type: "success" | "error" | "";
  }
  
  export interface FooterProps {
    // Add any props if needed
  }
  
  export interface SubscriberResponse {
    message: string;
  }
  
  export const footerLinks = {
    Home: "/",
    "Our Shamans": "/ourshamans",
    "Shamanic Wisdom": "/articles",
    "Ask The Shaman": "/ask",
    "Shamanic Retreats": "/retreats",
    "What's Hot": "/hot",
    "Shamanic Astrology": "/astrology",
  };