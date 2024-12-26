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
import FileUploadButton from "@/components/magazine/FileUploadButton";

export default function MagazinesPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const coverImageRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    type: "cover" | "pdf",
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      if (type === "cover") {
        setCoverImageFile(file);
      } else {
        setPdfFile(file);
      }
    }
  };

  const handlePublish = async () => {
    if (!title || !description || !coverImageFile || !pdfFile) {
      alert("Please fill in all required fields and upload the files.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("coverImage", coverImageFile);
    formData.append("magazineFile", pdfFile);

    try {
      const response = await fetch(
        "http://localhost:8000/magazine/upload_magazines",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        const data = await response.json();
        alert(data.message || "Magazine uploaded successfully!");
        resetForm();
      } else {
        const errorData = await response.json();
        alert(errorData.error || "Failed to upload magazine.");
      }
    } catch (error) {
      console.error("Error uploading magazine:", error);
      alert("An unexpected error occurred. Please try again.");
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

  return (
    <div className="container mx-auto px-4 space-y-8">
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

              <div className="space-y-2">
                <Label>Cover Image</Label>
                <FileUploadButton
                  type="cover"
                  file={coverImageFile}
                  ref={coverImageRef}
                  onChange={(e) => handleFileChange("cover", e)}
                />
              </div>

              <div className="space-y-2">
                <Label>PDF File</Label>
                <FileUploadButton
                  type="pdf"
                  file={pdfFile}
                  ref={pdfRef}
                  onChange={(e) => handleFileChange("pdf", e)}
                />
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button
                onClick={handlePublish}
                className="w-full flex items-center justify-center"
                disabled={!title || !description || !coverImageFile || !pdfFile}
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
