"use client";
import { useState } from "react";
import { Control, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Plus, Minus } from "lucide-react";
import { useSession } from "next-auth/react";
import { Toaster, toast } from "react-hot-toast";
import React from "react";

const months = [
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

const formSchema = z.object({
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

type FormValues = z.infer<typeof formSchema>;

interface DynamicParagraphsFieldProps {
  name: "topPara" | "bottomPara";
  control: Control<FormValues>;
  label: string;
  resetTrigger: boolean;
}

const DynamicParagraphsField: React.FC<DynamicParagraphsFieldProps> = ({
  name,
  control,
  label,
  resetTrigger,
}) => {
  const [paragraphs, setParagraphs] = useState<number[]>([0]);

  const addParagraph = () => {
    setParagraphs([...paragraphs, paragraphs.length]);
  };

  const removeParagraph = (index: number) => {
    if (paragraphs.length > 1) {
      setParagraphs(paragraphs.filter((_, i) => i !== index));
    }
  };

  React.useEffect(() => {
    setParagraphs([0]);
  }, [resetTrigger]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <FormLabel>{label}</FormLabel>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addParagraph}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Paragraph
        </Button>
      </div>
      {paragraphs.map((_, index) => (
        <div key={index} className="flex gap-2">
          <FormField
            control={control}
            name={`${name}.${index}`}
            render={({ field }) => (
              <FormItem className="flex-1 bg-white">
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder={`Enter ${label.toLowerCase()} paragraph ${
                      index + 1
                    }`}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {paragraphs.length > 1 && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => removeParagraph(index)}
              className="h-10 w-10 shrink-0"
            >
              <Minus className="h-4 w-4" />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};

interface FileUploadEvent extends React.ChangeEvent<HTMLInputElement> {
  target: HTMLInputElement & {
    files: FileList;
  };
}

export default function Page() {
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { data: session } = useSession();
  const [resetTrigger, setResetTrigger] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      imgUrl: "",
      topPara: [""],
      inn: "",
      location: "",
      website: "",
      number: "",
      bottomPara: [""],
      createdForMonth: "",
      createdForYear: new Date().getFullYear(),
    },
  });

  const handleFileUpload = async (event: FileUploadEvent) => {
    const file = event.target.files[0];
    if (!file) return;

    const loadingToast = toast.loading("Starting upload...");
    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "retreats");

      const uploadResponse = await fetch(
        `${process.env.BACKEND_BASE_URL}/file/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
          body: formData,
        }
      );

      if (!uploadResponse.ok) {
        throw new Error("Failed to initiate upload");
      }

      const reader = uploadResponse.body?.getReader();
      if (!reader) {
        throw new Error("Response body is not readable");
      }

      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const messages = chunk
          .split("\n")
          .filter((line) => line.trim().startsWith("data: "));

        for (const message of messages) {
          try {
            const jsonStr = message.replace("data: ", "");
            const data = JSON.parse(jsonStr) as {
              status: string;
              progress?: string;
              message?: string;
              url?: string;
            };

            switch (data.status) {
              case "uploading":
                if (data.progress) {
                  const progress = parseFloat(data.progress);
                  setUploadProgress(progress);
                  toast.loading(`Uploading: ${Math.round(progress)}%`, {
                    id: loadingToast,
                  });
                }
                break;

              case "complete":
                if (data.url) {
                  setUploadProgress(100);
                  form.setValue("imgUrl", data.url);
                  toast.success(data.message || "Upload complete!", {
                    id: loadingToast,
                  });
                  setIsUploading(false);
                  return;
                }
                break;

              case "error":
                toast.error(`Upload failed: ${data.message}`, {
                  id: loadingToast,
                });
                setIsUploading(false);
                return;
            }
          } catch (e) {
            console.error("Error parsing message:", e);
          }
        }
      }
    } catch {
      toast.error("Upload failed", {
        id: loadingToast,
      });
      setIsUploading(false);
    }
  };

  const onSubmit = async (values: FormValues) => {
    const loadingToast = toast.loading("Creating retreat...");
    try {
      setIsLoading(true);

      const cleanedValues = {
        ...values,
        topPara: values.topPara.filter((para) => para.trim() !== ""),
        bottomPara: values.bottomPara.filter((para) => para.trim() !== ""),
      };

      const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/retreats/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
          body: JSON.stringify(cleanedValues),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit retreat");
      }

      toast.success("Retreat created successfully", { id: loadingToast });
      form.reset();
      setResetTrigger((prev) => !prev);
    } catch {
      toast.error("Failed to create retreat", { id: loadingToast });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 h-screen py-10">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 max-w-2xl mx-auto  bg-white"
        >
          <div className="bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-helvetica mb-6">Create New Retreat</h2>

            <div className="space-y-6 ">
              <FormField
                control={form.control}
                name="imgUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image</FormLabel>
                    <FormControl>
                      <div className="flex flex-col gap-4 ">
                        <div className="flex items-start gap-4 ">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="flex items-center gap-2 px-4 py-2 border rounded-md cursor-pointer bg-white hover:bg-gray-50"
                          >
                            <Upload className="h-4 w-4" />
                            {isUploading
                              ? `Uploading ${uploadProgress}%`
                              : "Upload Image"}
                          </label>
                          {field.value && (
                            <Check className="mt-2 text-green-500" />
                          )}
                        </div>
                        {isUploading && (
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                              className="bg-black h-2.5 rounded-full transition-all duration-300"
                              style={{ width: `${uploadProgress}%` }}
                            ></div>
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DynamicParagraphsField
                name="topPara"
                control={form.control}
                label="Top Description"
                resetTrigger={resetTrigger}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="inn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Inn Name</FormLabel>
                      <FormControl className="bg-white">
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl className="bg-white">
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Website</FormLabel>
                      <FormControl className="bg-white">
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl className="bg-white">
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <DynamicParagraphsField
                name="bottomPara"
                control={form.control}
                label="Bottom Description"
                resetTrigger={resetTrigger}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="createdForMonth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Month</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl className="bg-white">
                          <SelectTrigger>
                            <SelectValue placeholder="Select month" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="createdForYear"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year</FormLabel>
                      <FormControl className="bg-white">
                        <Input
                          type="number"
                          min={2024}
                          {...field}
                          onChange={(e) =>
                            field.onChange(parseInt(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating..." : "Create Retreat"}
                </Button>
              </div>
            </div>
          </div>
          <Toaster />
        </form>
      </Form>
    </div>
  );
}
