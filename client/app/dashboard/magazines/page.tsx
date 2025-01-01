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
import { Plus, Upload, FileImage, FileText } from "lucide-react";
import axios from "axios";
import { Progress } from "@/components/ui/progress";
import { useSession } from "next-auth/react";
import { Toaster, toast } from "sonner";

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
  const [magazinePdfFileUrl, setMagazinePdfFileUrl] = useState("");
  const [magazineFileUploadStatus, setMagazineFileUploadStatus] = useState(
    initialMagazineFileUploadStatus
  );
  const { data: session } = useSession();

  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const coverImageRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const handlePublish = async () => {
    if (!title || !description || !coverImageFile || !pdfFile) {
      toast.error("Please fill in all required fields and upload the files.");
      return;
    }

    const formData = {
      title,
      category,
      description,
      price: 123,
      magazineS3Url: magazinePdfFileUrl,
      coverImageS3Url: coverImageUrl,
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
    setCoverImageFile(null);
    setPdfFile(null);
    if (coverImageRef.current) coverImageRef.current.value = "";
    if (pdfRef.current) pdfRef.current.value = "";
  };

  const handleCoverImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file);
      try {
        const url = await uploadFile(file, false);
        if (url) {
          setCoverImageUrl(url);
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

              console.log(uploadedUrl);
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
              console.log(data.progress);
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
              <Plus className="mr-2 h-5 w-5" /> Create New Issue
            </Button>
          </DialogTrigger>
          <DialogContent className="w-full max-w-md p-6 rounded-lg">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold mb-2">
                Upload Magazine
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Fill in the details for your new magazine publication.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Magazine Title</Label>
                <Input
                  id="title"
                  placeholder="Enter magazine title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  placeholder="Enter magazine category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Provide a short description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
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
              <div className="grid w-full max-w-full items-center gap-1.5">
                <Label>Upload your Cover Image</Label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverImageChange}
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="grid w-full max-w-full items-center gap-1.5">
                <Label>Upload your Magazine Pdf</Label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Input
                      disabled={magazineFileUploadStatus.upload}
                      type="file"
                      onChange={handleMagazinePdfFileUrlChange}
                      className="cursor-pointer"
                    />
                    {magazineFileUploadStatus.upload && (
                      <>
                        <Progress value={magazineFileUploadStatus.progress} />
                        {`${Math.round(magazineFileUploadStatus.progress)}%`}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button
                onClick={handlePublish}
                className="w-full flex items-center justify-center"
                disabled={
                  !title ||
                  !description ||
                  !coverImageFile ||
                  !pdfFile ||
                  magazineFileUploadStatus.upload
                }
              >
                <Upload className="mr-2 h-5 w-5" /> Publish Magazine
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <MagazineGrid />
    </div>
  );
}
