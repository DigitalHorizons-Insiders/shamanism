"use client";

import { Button } from "@/components/ui/button";
import { MagazineGrid } from "@/components/dashboard/MagazineGrid";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef } from "react";
import { Plus, Upload, Check, Loader2, Eye, Mail } from "lucide-react";
import axios from "axios";
import { Progress } from "@/components/ui/progress";
import { useSession } from "next-auth/react";
import { Toaster, toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialMagazineFileUploadStatus = {
  upload: false,
  progress: 0,
};

export default function MagazinesPage() {
  const [isLoading, setIsLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isCoverImageUploaded, setIsCoverImageUploaded] = useState(false);
  const [magazinePdfFileUrl, setMagazinePdfFileUrl] = useState("");
  const [magazineFileUploadStatus, setMagazineFileUploadStatus] = useState(
    initialMagazineFileUploadStatus
  );
  const [isCoverImageUploading, setIsCoverImageUploading] = useState(false);

  // Email-related state
  const [emailSubject, setEmailSubject] = useState("");
  const [emailHtmlContent, setEmailHtmlContent] = useState("");
  const [emailPreviewTab, setEmailPreviewTab] = useState("edit");

  const { data: session } = useSession();

  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const coverImageRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const handlePublish = async () => {
    if (!title || !description || !coverImageFile) {
      toast.error("Please fill in all required fields and upload the files.");
      return;
    }

    const formData = {
      title,
      category,
      description,
      price: price ? parseFloat(price) : 0,
      coverImageS3Url: coverImageUrl,
      emailSubject,
      emailHtmlContent,
    };

    try {
      const response = await axios.post(
        `${process.env.BACKEND_BASE_URL}/magazine/create`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (response.status === 200) {
        toast.success(
          response.data.message || "Magazine uploaded successfully!"
        );
        resetForm();
      } else {
        toast.error(response.data.error || "Failed to upload magazine.");
      }
    } catch (error) {
      console.error("Error uploading magazine:", error);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setDescription("");
    setPrice("");
    setEmailSubject("");
    setEmailHtmlContent("");
    setCoverImageFile(null);
    if (coverImageRef.current) coverImageRef.current.value = "";
    if (pdfRef.current) pdfRef.current.value = "";
  };

  const handleCoverImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file);
      setIsCoverImageUploaded(false);
      setIsCoverImageUploading(true);
      try {
        const url = await uploadFile(file, false);
        if (url) {
          setCoverImageUrl(url);
          setIsCoverImageUploading(false);
          setIsCoverImageUploaded(true);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const handleMagazinePdfFileUrlChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setPdfFile(file);
      try {
        const url = await uploadFile(file, true);
        if (url) {
          setMagazinePdfFileUrl(url);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const uploadFile = async (file: File, isPdf: boolean) => {
    // Progress bar only for magazine pdf file
    if (isPdf) {
      setMagazineFileUploadStatus({
        ...magazineFileUploadStatus,
        upload: true,
      });
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "magazine");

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

              if (isPdf) {
                setMagazineFileUploadStatus(initialMagazineFileUploadStatus);
              }
            } else if (data.status === "error") {
              if (isPdf) {
                setMagazineFileUploadStatus(initialMagazineFileUploadStatus);
              }
              console.error(data.message);
            } else {
              if (isPdf) {
                setMagazineFileUploadStatus({
                  upload: true,
                  progress: Number(data.progress),
                });
              }
            }
          }
        });
      }
    } catch (error) {
      if (isPdf) {
        setMagazineFileUploadStatus(initialMagazineFileUploadStatus);
      }
      setIsLoading(false);
      if (error instanceof Error) {
        console.error(`Upload failed: ${error.message}`);
      } else {
        console.error(`Upload failed: ${error}`);
      }
    }

    return uploadedUrl;
  };

  return (
    <div className="container mx-auto px-4 space-y-8">
      <Toaster
        expand={true}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <h1 className="text-3xl font-bold text-foreground">Magazines</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center">
              <Plus className="mr-2 h-4 w-4 sm:h-5 sm:w-5" /> Create New Issue
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[95%] max-h-[90vh] overflow-y-auto max-w-4xl p-4 sm:p-6 rounded-lg">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-xl sm:text-2xl font-bold">
                Upload Magazine
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Fill in the details for your new magazine publication.
              </DialogDescription>
            </DialogHeader>

            {/* Two Column Layout - Adjusts to single column on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-4">
              {/* Left Column - Magazine Details */}
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-base sm:text-lg font-medium">
                  Magazine Details
                </h3>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="title">Magazine Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter magazine title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    placeholder="Enter magazine category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide a short description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="Enter price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full"
                    min="0"
                    step="0.01"
                  />
                </div>

                {/** Cover Image */}
                <div className="w-full items-center gap-1 sm:gap-1.5">
                  <Label>Upload your Cover Image</Label>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverImageChange}
                      className="cursor-pointer text-xs sm:text-sm"
                      disabled={isCoverImageUploading}
                      ref={coverImageRef}
                    />
                    <div className="w-5 flex-shrink-0">
                      {isCoverImageUploading && (
                        <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin text-primary" />
                      )}
                      {!isCoverImageUploading && isCoverImageUploaded && (
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Email Content */}
              <div className="space-y-3 sm:space-y-4 mt-4 md:mt-0">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                  <h3 className="text-base sm:text-lg font-medium">
                    Email Settings
                  </h3>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="emailSubject">Email Subject</Label>
                  <Input
                    id="emailSubject"
                    placeholder="Enter email subject line"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Tabs defaultValue="edit" onValueChange={setEmailPreviewTab}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="edit" className="text-xs sm:text-sm">
                        Edit HTML
                      </TabsTrigger>
                      <TabsTrigger
                        value="preview"
                        className="text-xs sm:text-sm"
                      >
                        Preview
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="edit" className="mt-2">
                      <Textarea
                        id="emailHtmlContent"
                        placeholder="<h1>New Magazine Release</h1><p>Check out our latest issue...</p>"
                        rows={6}
                        value={emailHtmlContent}
                        onChange={(e) => setEmailHtmlContent(e.target.value)}
                        className="w-full font-mono text-xs sm:text-sm"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Write HTML and CSS for your email content.
                      </p>
                    </TabsContent>

                    <TabsContent value="preview" className="mt-2">
                      <div className="border rounded-md p-2 sm:p-4 bg-white min-h-[180px] sm:min-h-[220px] overflow-auto">
                        {emailHtmlContent ? (
                          <div
                            className="email-preview"
                            dangerouslySetInnerHTML={{
                              __html: emailHtmlContent,
                            }}
                          />
                        ) : (
                          <div className="text-muted-foreground text-center py-6 sm:py-10">
                            <Eye className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-muted-foreground/50 mb-2" />
                            <p className="text-xs sm:text-sm">
                              Your email preview will appear here
                            </p>
                          </div>
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2">
              <Button
                variant="outline"
                onClick={() => resetForm()}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                onClick={handlePublish}
                className="w-full sm:w-auto flex items-center justify-center"
                disabled={
                  !title ||
                  !description ||
                  !coverImageFile ||
                  magazineFileUploadStatus.upload
                }
              >
                <Upload className="mr-2 h-4 w-4 sm:h-5 sm:w-5" /> Publish
                Magazine
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <MagazineGrid />
    </div>
  );
}
