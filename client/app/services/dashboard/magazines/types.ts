// types.ts
export interface Magazine {
    id?: string;
    title: string;
    category: string;
    description: string;
    price: number;
    coverImageS3Url: string;
    magazinePdfFileUrl?: string;
    createdAt?: string;
    updatedAt?: string;
  }
  
  export interface MagazineCreateRequest {
    title: string;
    category: string;
    description: string;
    price: number;
    coverImageS3Url: string;
  }
  
  export interface MagazineResponse {
    id: string;
    title: string;
    category: string;
    description: string;
    price: number;
    coverImageS3Url: string;
    magazinePdfFileUrl?: string;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface ApiResponse<T> {
    data?: T;
    message?: string;
    error?: string;
    status: number;
  }
  
  export interface FileUploadStatus {
    upload: boolean;
    progress: number;
  }
  
  export interface FileUploadProgressEvent {
    status: "progress" | "complete" | "error";
    progress?: number;
    url?: string;
    message?: string;
  }