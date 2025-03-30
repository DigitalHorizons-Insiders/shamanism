// types.ts
export interface AskShaman {
  _id?: string;
  firstname?: string;
  lastname?: string;
  country?: string;
  city?: string;
  email?: string;
  question: string;
  answer?: string;
  createdAt?: string;
}

export interface SearchQnaParams {
  month?: string;
  year?: string;
  isAnswered?: boolean;
}