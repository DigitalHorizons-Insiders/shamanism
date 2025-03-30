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

export const initialFilters: QnaSearchFilter = {
  isAnswered: "false",
  month: validMonths[new Date().getMonth()],
  year: String(new Date().getFullYear()),
};

export interface YearMonthSelection {
  year: string;
  month: string;
}

export interface YearMonthSelectorProps {
  onSelection: (selection: YearMonthSelection) => void;
  currentYear: string;
  currentMonth: string;
  disabled: boolean;
  showReset: boolean;
}

export interface InlineEditableAnswerProps {
  initialValue: string;
  onSave: (value: string) => void;
  isSubmitting: boolean;
}