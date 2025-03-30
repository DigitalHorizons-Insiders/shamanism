// api.ts
import axios from "axios";
import { ArticleFormData } from "./types";

// Function to upload files
export const uploadFile = async (
  file: File,
  token?: string
): Promise<string | undefined> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", "article");

  try {
    const response = await fetch(
      `${process.env.BACKEND_BASE_URL}/file/upload`,
      {
        method: "POST",
        body: formData,
        headers: {
          Accept: "text/event-stream",
          Authorization: `Bearer ${token ?? ""}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");
    let uploadedUrl: string | undefined;

    while (true) {
      const { done, value } = await reader!.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n\n");
      lines.forEach((line) => {
        if (line.startsWith("data: ")) {
          const data = JSON.parse(line.slice(6));
          if (data.status === "complete") {
            uploadedUrl = data.url;
          } else if (data.status === "error") {
            throw new Error(data.message);
          }
        }
      });
    }

    return uploadedUrl;
  } catch (error) {
    throw error;
  }
};

// Create article
export const createArticle = async (
  formData: ArticleFormData,
  token?: string
) => {
  try {
    const response = await axios.post(
      `${process.env.BACKEND_BASE_URL}/articles/create`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get article by ID
export const getArticleById = async (articleId: string, token?: string) => {
  try {
    const response = await axios.get(
      `${process.env.BACKEND_BASE_URL}/articles/${articleId}`,
      {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Format HTML
export const formatHTML = (html: string): string => {
  let formatted = html;
  let indent = 0;
  const tab = "  ";

  formatted = formatted.replace(/<\/?[^>]+>/g, (tag) => {
    let newline = "\n";
    const isClosingTag = tag.startsWith("</");
    const isSelfClosingTag = tag.endsWith("/>");

    if (isClosingTag) indent--;
    const indentation = tab.repeat(indent);
    if (!isClosingTag && !isSelfClosingTag) indent++;

    return newline + indentation + tag;
  });

  return formatted.trim();
};
