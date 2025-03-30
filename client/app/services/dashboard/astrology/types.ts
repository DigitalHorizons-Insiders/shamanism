// types.ts
export interface ZodiacSign {
    _id: string;
    name: string;
    date: string;
    symbol: string;
    element: string;
    traits: string[];
    description: string;
  }
  
  export interface EditFormData extends Omit<ZodiacSign, "traits"> {
    traits: string;
  }
  
  export interface ApiResponse {
    data: ZodiacSign[];
    message?: string;
  }