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

// Import from separate files
import {
  ArticleFormData,
  initialArticleData,
  months,
} from "@/app/services/dashboard/editor/types";
import {
  uploadFile,
  createArticle,
  formatHTML,
} from "@/app/services/dashboard/editor/apiEditor";

const ArticleForm: React.FC = () => {
  const [formData, setFormData] = useState<ArticleFormData>(initialArticleData);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();

  const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
  const [authorBookFile, setAuthorBookFile] = useState<File | null>(null);
  const [articleImageUrl, setArticleImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleRemove = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      setArticleImageUrl("");
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 3 }, (_, i) => currentYear + i);

  useEffect(() => {
    if (editorContent) {
      try {
        const formatted = formatHTML(editorContent);
        setFormData((prev) => ({ ...prev, htmlContent: formatted }));
        setError(null);
      } catch (err) {
        setError("Invalid HTML format");
      }
    }
  }, [editorContent]);

  const handleArticleImageUploadChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsLoading(true);
        const url = await uploadFile(file, session?.user?.token);
        if (url) {
          setArticleImageUrl(url);
        }
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        setError("Error uploading article image");
      }
    }
  };

  const handleAuthorBookFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setAuthorBookFile(file);
      try {
        setIsLoading(true);
        const url = await uploadFile(file, session?.user?.token);
        if (url) {
          setFormData((prev) => ({
            ...prev,
            authorBookImgUrl: url,
          }));
        }
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        setError("Error uploading author book image");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await createArticle(formData, session?.user?.token);
      setFormData(initialArticleData);
      setEditorContent("");
      setIsSidebarOpen(false);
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
      setBackgroundFile(file);
      try {
        setIsLoading(true);
        const url = await uploadFile(file, session?.user?.token || "");
        if (url) {
          setFormData((prev) => ({
            ...prev,
            backgroundImageUrl: url,
          }));
        }
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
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
