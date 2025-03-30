export interface Section {
    _id: string;
    title: string;
    author: string;
    content: string;
    price: number;
    available: string;
    image: string;
  }
  
  export interface HotItem {
    _id: string;
    month: string;
    year: string;
    title: string;
    description: string;
    body: string;
    coverImage: string;
    sections: Section[];
  }
  