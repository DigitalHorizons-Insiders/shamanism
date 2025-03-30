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
import { Plus, Upload, FileImage, FileText, Check, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useSession } from "next-auth/react";
import { Toaster, toast } from "sonner";
import { FileUploadStatus } from "@/app/services/dashboard/magazines/types";
import { createMagazine, uploadFile } from "@/app/services/dashboard/magazines/api";

// Initial state for file upload status
const initialMagazineFileUploadStatus: FileUploadStatus = {
  upload: false,
  progress: 0,
};

export default function MagazinesPage() {
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  
  // File upload state
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isCoverImageUploaded, setIsCoverImageUploaded] = useState(false);
  const [magazinePdfFileUrl, setMagazinePdfFileUrl] = useState("");
  const [magazineFileUploadStatus, setMagazineFileUploadStatus] = useState(
    initialMagazineFileUploadStatus
  );
  const [isCoverImageUploading, setIsCoverImageUploading] = useState(false);
  
  // File references
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const coverImageRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);
  
  const { data: session } = useSession();

  const handlePublish = async () => {
    if (!title || !description || !coverImageFile) {
      toast.error("Please fill in all required fields and upload the files.");
      return;
    }

    setIsLoading(true);

    try {
      const result = await createMagazine(
        {
          title,
          category,
          description,
          price: Number(price) || 0,
          coverImageS3Url: coverImageUrl,
        },
        session?.user?.token || ""
      );

      if (result.status === 200) {
        toast.success(result.message || "Magazine uploaded successfully!");
        resetForm();
      } else {
        toast.error(result.error || "Failed to upload magazine.");
      }
    } catch (error) {
      console.error("Error uploading magazine:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setDescription("");
    setPrice("");
    setCoverImageFile(null);
    setPdfFile(null);
    setCoverImageUrl("");
    setMagazinePdfFileUrl("");
    setIsCoverImageUploaded(false);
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
        const url = await uploadFile(
          file, 
          "magazine", 
          session?.user?.token || ""
        );
        
        if (url) {
          setCoverImageUrl(url);
          setIsCoverImageUploaded(true);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
        toast.error("Failed to upload cover image.");
      } finally {
        setIsCoverImageUploading(false);
      }
    }
  };

  const handleMagazinePdfFileUrlChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setPdfFile(file);
      setMagazineFileUploadStatus({
        upload: true,
        progress: 0,
      });
      
      try {
        const url = await uploadFile(
          file, 
          "magazine", 
          session?.user?.token || "",
          (progress) => {
            setMagazineFileUploadStatus({
              upload: true,
              progress,
            });
          }
        );
        
        if (url) {
          setMagazinePdfFileUrl(url);
          setMagazineFileUploadStatus(initialMagazineFileUploadStatus);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
        toast.error("Failed to upload PDF file.");
        setMagazineFileUploadStatus(initialMagazineFileUploadStatus);
      }
    }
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

              {/* Cover Image */}
              <div className="grid w-full max-w-full items-center gap-1.5">
                <Label>Upload your Cover Image</Label>
                <div className="flex items-center justify-between gap-2">
                  <Input
                    ref={coverImageRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCoverImageChange}
                    className="cursor-pointer"
                    disabled={isCoverImageUploading}
                  />
                  <div className="w-5">
                    {isCoverImageUploading && (
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    )}
                    {!isCoverImageUploading && isCoverImageUploaded && (
                      <Check className="h-5 w-5 text-green-500" />
                    )}
                  </div>
                </div>
              </div>

              {/* PDF File Upload (optional) */}
              <div className="grid w-full max-w-full items-center gap-1.5">
                <Label>Upload PDF (Optional)</Label>
                <div className="flex items-center justify-between gap-2">
                  <Input
                    ref={pdfRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleMagazinePdfFileUrlChange}
                    className="cursor-pointer"
                    disabled={magazineFileUploadStatus.upload}
                  />
                  <div className="w-5">
                    {magazineFileUploadStatus.upload && (
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    )}
                    {!magazineFileUploadStatus.upload && magazinePdfFileUrl && (
                      <Check className="h-5 w-5 text-green-500" />
                    )}
                  </div>
                </div>
                {magazineFileUploadStatus.upload && (
                  <Progress
                    value={magazineFileUploadStatus.progress}
                    className="w-full h-2"
                  />
                )}
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button
                onClick={handlePublish}
                className="w-full flex items-center justify-center"
                disabled={
                  isLoading ||
                  !title ||
                  !description ||
                  !coverImageFile ||
                  magazineFileUploadStatus.upload ||
                  isCoverImageUploading
                }
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Upload className="mr-2 h-5 w-5" />
                )}
                Publish Magazine
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <MagazineGrid />
    </div>
  );
}