// ask/types.ts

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
  isAnswered: boolean;
}

export interface QnaSearchFilter {
  isAnswered: string;
  month: string;
  year: string;
}

export const validMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const initialFilters = {
  isAnswered: "false",
  month: validMonths[new Date().getMonth()],
  year: String(new Date().getFullYear()),
};