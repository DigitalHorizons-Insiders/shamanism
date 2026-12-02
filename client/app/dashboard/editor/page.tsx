"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { X, AlertCircle, ExternalLink } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import axios from "axios";
import { ClipLoader } from "react-spinners";
import { useSession } from "next-auth/react";
import { MinusCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ArticleFormData {
  backgroundImageUrl: string;
  heading: string;
  subHeading: string;
  category: string;
  author: string;
  authorInfo: string;
  authorBookImgUrl?: string;
  htmlContent?: string;
  content: string;
  month: number;
  year: number;
}

const initialData: ArticleFormData = {
  backgroundImageUrl: "",
  heading: "",
  subHeading: "",
  category: "",
  author: "",
  authorInfo: "",
  authorBookImgUrl: "",
  htmlContent: "",
  content: "",
  month: 0,
  year: new Date().getFullYear(),
};

const ArticleForm: React.FC = () => {
  const [formData, setFormData] = useState<ArticleFormData>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();

  const [articleImageUrl, setArticleImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleRemove = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      setArticleImageUrl("");
    }
  };

  const formatHTML = (html: string): string => {
    let formatted = html;
    let indent = 0;
    const tab = "  ";

    formatted = formatted.replace(/<\/?[^>]+>/g, (tag) => {
      const newline = "\n";
      const isClosingTag = tag.startsWith("</");
      const isSelfClosingTag = tag.endsWith("/>");

      if (isClosingTag) indent--;
      const indentation = tab.repeat(indent);
      if (!isClosingTag && !isSelfClosingTag) indent++;

      return newline + indentation + tag;
    });

    return formatted.trim();
  };

  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 3 }, (_, i) => currentYear + i);

  useEffect(() => {
    if (editorContent) {
      try {
        const formatted = formatHTML(editorContent);
        setFormData((prev) => ({ ...prev, htmlContent: formatted }));
        setError(null);
      } catch {
        setError("Invalid HTML format");
      }
    }
  }, [editorContent]);

  const uploadFile = async (file: File) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "article");

    let uploadedUrl: string | undefined;

    try {
      const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/file/upload`,
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "text/event-stream",
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");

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
              setIsLoading(false);
            } else if (data.status === "error") {
              setIsLoading(false);
              setError(data.message);
            }
          }
        });
      }
    } catch (error) {
      setIsLoading(false);
      setError(error instanceof Error ? error.message : "Upload failed");
    }

    return uploadedUrl;
  };

  const handleArticleImageUploadChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const url = await uploadFile(file);
        if (url) {
          setArticleImageUrl(url);
        }
      } catch {
        setError("Error uploading article image");
      }
    }
  };

  const handleAuthorBookFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const url = await uploadFile(file);
        if (url) {
          setFormData((prev) => ({
            ...prev,
            authorBookImgUrl: url,
          }));
        }
      } catch {
        setError("Error uploading author book image");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        `${process.env.BACKEND_BASE_URL}/articles/create`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (response.status === 200) {
        setFormData(initialData);
        setEditorContent("");
        setIsSidebarOpen(false);
      } else {
        setError("Failed to create article");
      }
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Error creating article"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackgroundFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const url = await uploadFile(file);
        if (url) {
          setFormData((prev) => ({
            ...prev,
            backgroundImageUrl: url,
          }));
        }
      } catch {
        setError("Error uploading background image");
      }
    }
  };

  const openPreviewInNewTab = () => {
    const previewWindow = window.open("", "_blank");
    if (previewWindow) {
      const previewContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Article Preview</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body {
                margin: 0;
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
              }
            </style>
            <script>
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                    },
                  },
                },
              }
            </script>
          </head>
          <body>
            <div class="preview-content">
              ${editorContent}
            </div>
          </body>
        </html>
      `;
      previewWindow.document.open();
      previewWindow.document.write(previewContent);
      previewWindow.document.close();
    }
  };

  return (
    <>
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Create Article</CardTitle>
          <CardDescription>
            Fill in the details for your article
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-6">
              <Card className="p-4 space-y-4">
                <div className="grid w-full max-w-full items-center gap-1.5">
                  <Label>Background Image</Label>
                  <div className="flex items-center">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleBackgroundFileChange}
                      className="cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 mt-0">
                    <span className="text-xs text-blue-600">
                      {isLoading ? "Loading..." : formData.backgroundImageUrl}
                    </span>
                  </div>
                </div>

                <div>
                  <Label>Heading</Label>
                  <Input
                    value={formData.heading}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        heading: e.target.value,
                      }))
                    }
                    placeholder="Enter heading"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Sub-heading</Label>
                  <Input
                    value={formData.subHeading}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        subHeading: e.target.value,
                      }))
                    }
                    placeholder="Enter sub-heading"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Category</Label>
                  <Input
                    value={formData.category}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    placeholder="Enter article category"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Content</Label>
                  <Textarea
                    value={formData.content}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        content: e.target.value,
                      }))
                    }
                    placeholder="Enter article content"
                    className="mt-1"
                  />
                </div>
              </Card>

              <Card className="p-4 space-y-4">
                <div>
                  <Label>Author</Label>
                  <Input
                    value={formData.author}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        author: e.target.value,
                      }))
                    }
                    placeholder="Enter author name"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Author Information</Label>
                  <Textarea
                    value={formData.authorInfo}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        authorInfo: e.target.value,
                      }))
                    }
                    placeholder="Enter author information"
                    className="mt-1"
                  />
                </div>

                <div className="grid w-full max-w-full items-center gap-1.5">
                  <Label>Author Book Image</Label>
                  <div className="flex items-center">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleAuthorBookFileChange}
                      className="cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 mt-0">
                    <span className="text-xs text-blue-600">
                      {isLoading ? "Loading..." : formData.authorBookImgUrl}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Month</Label>
                    <Select
                      value={formData.month.toString()}
                      onValueChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          month: parseInt(value),
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select month" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month) => (
                          <SelectItem
                            key={month.value}
                            value={month.value.toString()}
                          >
                            {month.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Year</Label>
                    <Select
                      value={formData.year.toString()}
                      onValueChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          year: parseInt(value),
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>

              <Card className="p-4 space-y-4">
                <div className="grid w-full max-w-full items-center gap-1.5">
                  <Label>Article Image Upload</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleArticleImageUploadChange}
                      className="cursor-pointer"
                      ref={fileInputRef}
                    />
                    <button
                      type="button"
                      onClick={handleRemove}
                      className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                      aria-label="Remove file"
                    >
                      <MinusCircle className="w-5 h-5 text-gray-500 hover:text-red-500" />
                    </button>
                  </div>
                  <div className="flex-1 mt-0">
                    <span className="text-xs text-blue-600">
                      {isLoading ? "Loading..." : articleImageUrl}
                    </span>
                  </div>
                </div>
              </Card>

              <div className="space-y-4">
                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsSidebarOpen(true)}
                  >
                    View HTML Template
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <ClipLoader color="white" size={16} />
                ) : (
                  "Submit Article"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {isSidebarOpen && (
        <div
          className={`fixed top-0 right-0 h-full w-[50%] bg-gray-100 shadow-lg z-50 transform transition-transform duration-300 translate-x-0`}
        >
          <div className="flex h-screen flex-col">
            <div className="flex justify-between items-center p-4 border-b bg-gray-100">
              <h3 className="text-lg font-semibold">HTML Editor</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={openPreviewInNewTab}
                  className="flex items-center gap-2 bg-gray-50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Preview
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex-1 h-[calc(100vh-4rem)] overflow-hidden">
              <Textarea
                value={editorContent}
                onChange={(e) => setEditorContent(e.target.value)}
                placeholder="Enter your HTML here..."
                className="h-full w-full resize-none font-mono p-4 border-0 focus-visible:ring-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ArticleForm;
