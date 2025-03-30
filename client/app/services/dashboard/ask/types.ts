// types.ts

export interface AskShaman {
    _id?: string;
    firstname: string;
    lastname: string;
    email: string;
    city: string;
    country: string;
    question: string;
    answer?: string;
    createdAt?: string;
    updatedAt?: string;
  }
  
  export interface QnaSearchFilter {
    isAnswered: string;
    year: number;
    month: number;
  }
  
  export const initialFilters: QnaSearchFilter = {
    isAnswered: "false",
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
  };
  
  export interface YearMonthSelection {
    year: number;
    month: number;
  }
  
  export interface YearMonthSelectorProps {
    onSelection: (selection: YearMonthSelection) => void;
    currentYear: number;
    currentMonth: number;
    disabled: boolean;
    showReset: boolean;
  }
  
  export interface InlineEditableAnswerProps {
    initialValue: string;
    onSave: (value: string) => void;
    isSubmitting: boolean;
  }