"use client";

import React, { useState } from "react";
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
import { FaTrashAlt } from "react-icons/fa";
import { RxCrossCircled } from "react-icons/rx";
import axios from "axios";
import { ClipLoader } from "react-spinners";
import { useSession } from "next-auth/react";

export interface ContentBlock {
  title?: string;
  paragraph?: string;
  imageUrl?: string;
  quote?: string;
  visibleFields: {
    title: boolean;
    paragraph: boolean;
    image: boolean;
    quote: boolean;
  };
}

export interface ArticleFormData {
  backgroundImageUrl: string;
  heading: string;
  subHeading: string;
  category: string;
  author: string;
  authorInfo: string;
  authorBookImgUrl?: string;
  content: ContentBlock[];
}

const initialData = {
  backgroundImageUrl: "",
  heading: "",
  subHeading: "",
  category: "",
  author: "",
  authorInfo: "",
  authorBookImgUrl: "",
  content: [],
};

const ArticleForm: React.FC = () => {
  const [formData, setFormData] = useState<ArticleFormData>(initialData);
  const [isLoading, setIsLoading] = useState(false);

  const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
  const [contentFiles, setContentFiles] = useState<(File | null)[]>([]);
  const [authorBookFile, setAuthorBookFile] = useState<File | null>(null);
  const { data: session } = useSession();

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
        throw new Error("Network response was not ok");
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
              console.error(data.message);
            }
          }
        });
      }
    } catch (error) {
      setIsLoading(false);
      if (error instanceof Error) {
        console.error(`Upload failed: ${error.message}`);
      } else {
        console.error(`Upload failed: ${error}`);
      }
    }

    return uploadedUrl;
  };

  const handleBackgroundFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setBackgroundFile(file);
      try {
        const url = await uploadFile(file);

        if (url) {
          console.log(url);
          console.log(formData);
          setFormData((prev) => ({
            ...prev,
            backgroundImageUrl: url,
          }));
        }
      } catch (error) {
        console.error("Error uploading file:", error);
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
        const url = await uploadFile(file);
        if (url) {
          setFormData((prev) => ({
            ...prev,
            authorBookImgUrl: url,
          }));
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const handleContentFileChange = async (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setContentFiles((prev) => {
        const newFiles = [...prev];
        newFiles[index] = file;
        return newFiles;
      });

      try {
        const url = await uploadFile(file);
        handleContentChange(index, "imageUrl", url);
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const addContentBlock = () => {
    setFormData((prev) => ({
      ...prev,
      content: [
        ...prev.content,
        {
          visibleFields: {
            title: true,
            paragraph: true,
            image: true,
            quote: true,
          },
        },
      ],
    }));
    setContentFiles((prev) => [...prev, null]);
  };

  const removeContentBlock = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      content: prev.content.filter((_, i) => i !== index),
    }));
    setContentFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleField = (
    index: number,
    field: keyof ContentBlock["visibleFields"]
  ) => {
    setFormData((prev) => ({
      ...prev,
      content: prev.content.map((item, i) => {
        if (i === index) {
          const newItem = { ...item };
          newItem.visibleFields[field] = false;
          // Clear the field value when hiding it
          if (field === "image") {
            delete newItem.imageUrl;
            // Also clear the file
            setContentFiles((prev) => {
              const newFiles = [...prev];
              newFiles[index] = null;
              return newFiles;
            });
          } else {
            delete newItem[field.toLowerCase() as keyof ContentBlock];
          }
          return newItem;
        }
        return item;
      }),
    }));
  };

  const handleContentChange = (
    index: number,
    field: keyof Omit<ContentBlock, "visibleFields">,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      content: prev.content.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    setIsLoading(true);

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
        console.log("Article created successfully:", response.data);
        setFormData(initialData); // Reset formData to initial state
      } else {
        console.error("Failed to create article:", response.statusText);
      }
    } catch (error) {
      console.error("Error creating article:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Create Article</CardTitle>
        <CardDescription>Fill in the details for your article</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-6">
            <Card className="p-4 space-y-4">
              <div className="grid w-full max-w-full items-center gap-1.5">
                <Label>Background Image</Label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleBackgroundFileChange}
                      className="cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 ml-2">
                    <Input
                      disabled
                      value={
                        isLoading ? "Loading..." : formData.backgroundImageUrl
                      }
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          backgroundImageUrl: e.target.value,
                        }))
                      }
                      placeholder="Background image URL"
                    />
                  </div>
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
            </Card>

            <Card className="p-4 mt-12 space-y-4">
              <div>
                <Label>Author</Label>
                <Input
                  value={formData.author}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, author: e.target.value }))
                  }
                  placeholder="Enter author name"
                  className="mt-1"
                />
              </div>

              <div className="relative">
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
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleAuthorBookFileChange}
                      className="cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 ml-2">
                    <Input
                      disabled
                      value={
                        isLoading ? "Loading..." : formData.authorBookImgUrl
                      }
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          authorBookImgUrl: e.target.value,
                        }))
                      }
                      placeholder="Author book image URL"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {formData.content.map((content, index) => (
              <React.Fragment key={index}>
                <p className="font-polysans font-medium text-xl text-right">
                  Article Content - {index + 1}
                </p>
                <Card key={index} className="p-4 relative shadow-lg">
                  <div className="space-y-4">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-2"
                      onClick={() => removeContentBlock(index)}
                    >
                      <RxCrossCircled className="w-8 h-12 text-red-700" />
                    </Button>
                    {content.visibleFields.title && (
                      <div className="relative">
                        <Label>Title</Label>
                        <div className="flex gap-2">
                          <Input
                            value={content.title || ""}
                            onChange={(e) =>
                              handleContentChange(
                                index,
                                "title",
                                e.target.value
                              )
                            }
                            placeholder="Enter content title"
                            className="mt-1"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="mt-1"
                            onClick={() => toggleField(index, "title")}
                          >
                            <FaTrashAlt className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {content.visibleFields.paragraph && (
                      <div className="relative">
                        <Label>Paragraph</Label>
                        <div className="flex gap-2">
                          <Textarea
                            value={content.paragraph || ""}
                            onChange={(e) =>
                              handleContentChange(
                                index,
                                "paragraph",
                                e.target.value
                              )
                            }
                            placeholder="Enter paragraph"
                            className="mt-1"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="mt-1"
                            onClick={() => toggleField(index, "paragraph")}
                          >
                            <FaTrashAlt className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {content.visibleFields.quote && (
                      <div className="relative">
                        <Label>Quote</Label>
                        <div className="flex gap-2">
                          <Textarea
                            value={content.quote || ""}
                            onChange={(e) =>
                              handleContentChange(
                                index,
                                "quote",
                                e.target.value
                              )
                            }
                            placeholder="Enter paragraph"
                            className="mt-1"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="mt-1"
                            onClick={() => toggleField(index, "quote")}
                          >
                            <FaTrashAlt className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {content.visibleFields.image && (
                      <div className="relative">
                        <Label>Image</Label>
                        <div className="flex justify-between">
                          <div className="flex items-center gap-4">
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleContentFileChange(index, e)
                              }
                              className="cursor-pointer"
                            />
                            {contentFiles[index] && (
                              <p className="text-sm text-gray-500">
                                {contentFiles[index]?.name}
                              </p>
                            )}
                          </div>
                          <div className="flex-1 ml-2">
                            <Input
                              disabled
                              value={content.imageUrl || ""}
                              onChange={(e) =>
                                handleContentChange(
                                  index,
                                  "imageUrl",
                                  e.target.value
                                )
                              }
                              placeholder="Image URL"
                            />
                          </div>
                          <div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => toggleField(index, "image")}
                            >
                              <FaTrashAlt className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </React.Fragment>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={addContentBlock}
              className="w-full"
            >
              Add Content Block
            </Button>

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
  );
};

export default ArticleForm;
