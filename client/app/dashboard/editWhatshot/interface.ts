export interface Post {
    _id?: string;
    month: string;
    year: string;
    title: string;
    description: string;
    body: string;
    coverImage: any;
    sections: Item[];
}

export interface Item {
  id?: string;
  title: string;
  author: string;
  content: string;
  available: string;
  price: string;
  image: any;
}