// types.ts
import { z } from "zod";

export const months = [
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
] as const;

export const formSchema = z.object({
  imgUrl: z.string().min(1, "Image is required"),
  topPara: z
    .array(z.string().min(1, "Paragraph is required"))
    .min(1, "At least one paragraph is required"),
  inn: z.string().min(1, "Inn name is required"),
  location: z.string().min(1, "Location is required"),
  website: z.string().url("Please enter a valid URL"),
  number: z.string().min(1, "Phone number is required"),
  bottomPara: z
    .array(z.string().min(1, "Paragraph is required"))
    .min(1, "At least one paragraph is required"),
  createdForMonth: z.string().min(1, "Month is required"),
  createdForYear: z.number().min(2024, "Year must be 2024 or later"),
});

export type FormValues = z.infer<typeof formSchema>;

export interface DynamicParagraphsFieldProps {
  name: "topPara" | "bottomPara";
  control: any;
  label: string;
  resetTrigger: boolean;
}

export interface FileUploadEvent extends React.ChangeEvent<HTMLInputElement> {
  target: HTMLInputElement & {
    files: FileList;
  };
}

export interface Retreat extends FormValues {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface UploadProgressData {
  status: string;
  progress?: string;
  message?: string;
  url?: string;
}