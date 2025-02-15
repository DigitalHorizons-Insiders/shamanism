"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import toast from "react-hot-toast";
import { Pencil, Trash2, Upload, Plus, Minus, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSession } from "next-auth/react";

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
  imgUrl: z.string().url("Please enter a valid URL"),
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

type Retreat = FormValues & {
  _id: string;
};

interface DynamicParagraphsFieldProps {
  name: "topPara" | "bottomPara";
  control: any;
  label: string;
  defaultParagraphs?: string[];
}

import { useFieldArray } from "react-hook-form";

const DynamicParagraphsField: React.FC<DynamicParagraphsFieldProps> = ({
  name,
  control,
  label,
  defaultParagraphs = [""],
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  const addParagraph = () => {
<<<<<<< HEAD
    append("");
=======
    append('');
>>>>>>> origin/ujj
  };

  const removeParagraph = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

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
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-2">
          <FormField
            control={control}
            name={`${name}.${index}`}
            render={({ field }) => (
              <FormItem className="flex-1">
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
          {fields.length > 1 && (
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

function Page() {
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [filterMonth, setFilterMonth] = useState(months[0]);
  const [filterYear, setFilterYear] = useState(new Date().getFullYear());
  const [isLoading, setIsLoading] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedRetreat, setSelectedRetreat] = useState<Retreat | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { data: session } = useSession();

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

  const fetchRetreats = async () => {
    const loadingToast = toast.loading("Fetching retreats...");
    try {
      const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/retreats/byMonthandYear?year=${filterYear}&month=${filterMonth}`
      );
      const data = await response.json();
      if (data.success) {
        setRetreats(data.data);
        toast.success("Retreats loaded successfully", {
          id: loadingToast,
        });
      }
    } catch (error) {
      toast.error("Failed to fetch retreats", {
        id: loadingToast,
      });
    }
  };

  useEffect(() => {
    fetchRetreats();
  }, [filterMonth, filterYear]);

  const handleEdit = (retreat: Retreat) => {
    setSelectedRetreat(retreat);
    form.reset({
      imgUrl: retreat.imgUrl,
      topPara: retreat.topPara,
      inn: retreat.inn,
      location: retreat.location,
      website: retreat.website,
      number: retreat.number,
      bottomPara: retreat.bottomPara,
      createdForMonth: retreat.createdForMonth,
      createdForYear: retreat.createdForYear,
    });
    setIsEditDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this retreat?")) {
      const loadingToast = toast.loading("Deleting retreat...");
      try {
<<<<<<< HEAD
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/retreats/${id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${session?.user?.token || ""}`,
            },
=======
        const response = await fetch(`http://localhost:8000/api/retreats/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${session?.user?.token || ''}`
>>>>>>> origin/ujj
          }
        );
        if (response.ok) {
          toast.success("Retreat deleted successfully", {
            id: loadingToast,
          });
          fetchRetreats();
        } else {
          throw new Error("Failed to delete retreat");
        }
      } catch (error) {
        toast.error("Failed to delete retreat", {
          id: loadingToast,
        });
      }
    }
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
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
            const data = JSON.parse(jsonStr);

            switch (data.status) {
              case "uploading":
                setUploadProgress(parseFloat(data.progress));
                toast.loading(
                  `Uploading: ${Math.round(parseFloat(data.progress))}%`,
                  {
                    id: loadingToast,
                  }
                );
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
    } catch (error) {
      toast.error("Upload failed", {
        id: loadingToast,
      });
      setIsUploading(false);
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (!selectedRetreat) return;

    const loadingToast = toast.loading("Updating retreat...");
    try {
      setIsLoading(true);

      const cleanedValues = {
        ...values,
        topPara: values.topPara.filter((para) => para.trim() !== ""),
        bottomPara: values.bottomPara.filter((para) => para.trim() !== ""),
      };

      const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/retreats/${selectedRetreat._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
          body: JSON.stringify(cleanedValues),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update retreat");
      }

      toast.success("Retreat updated successfully", {
        id: loadingToast,
      });
      setIsEditDialogOpen(false);
      fetchRetreats();
    } catch (error) {
      toast.error("Failed to update retreat", {
        id: loadingToast,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-full mx-auto py-8 px-16 bg-gray-50 h-screen">
      <div className=" mt-2">
        <h2 className="text-3xl font-helvetica mb-6">Manage Retreats</h2>

        <div className="flex gap-4 mb-8">
          <div className="w-1/3 bg-white">
            <Select value={filterMonth} onValueChange={setFilterMonth}>
              <SelectTrigger>
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month} value={month}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-1/3">
            <Input
              type="number"
              min={2024}
              value={filterYear}
              onChange={(e) => setFilterYear(parseInt(e.target.value))}
              className="w-full bg-white"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {retreats.map((retreat, index) => (
              <div key={index} className="px-4 group">
                <div className="relative h-[450px] overflow-hidden">
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center transform transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${retreat.imgUrl}')`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
                  </div>

                  <div className="relative h-full flex flex-col justify-between p-8 text-white">
                    <div className="space-y-4">
                      <div className="overflow-hidden">
<<<<<<< HEAD
                        <h3 className="font-polysans-median text-3xl">
=======
                        <h3 className="font-primary-median text-3xl">
>>>>>>> origin/ujj
                          {retreat.inn}
                        </h3>
                      </div>
                      <div className="overflow-hidden">
<<<<<<< HEAD
                        <p className="font-polysans-slim text-xl text-gray-200">
=======
                        <p className="font-primary-slim text-xl text-gray-200">
>>>>>>> origin/ujj
                          {retreat.location}
                        </p>
                      </div>
                    </div>

                    <div className="max-w-md">
<<<<<<< HEAD
                      <p className="font-polysans-slim text-sm leading-relaxed h-[182px] overflow-hidden">
=======
                      <p className="font-primary-slim text-sm leading-relaxed h-[182px] overflow-hidden">
>>>>>>> origin/ujj
                        {retreat.topPara[0]}
                      </p>
                    </div>

<<<<<<< HEAD
=======


>>>>>>> origin/ujj
                    <div className="flex justify-between items-center mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-blue-600 flex items-center gap-2"
                        onClick={() => handleEdit(retreat)}
                      >
                        <Pencil className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="text-white flex items-center gap-2"
                        onClick={() => handleDelete(retreat._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {retreats.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No retreats found for the selected month and year
            </div>
          )}
        </div>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Retreat</DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="imgUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image</FormLabel>
                    <FormControl>
                      <div className="flex flex-col gap-4">
                        <div className="flex items-start gap-4">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="flex items-center gap-2 px-4 py-2 border rounded-md cursor-pointer hover:bg-gray-50"
                          >
                            <Upload className="h-4 w-4" />
                            {isUploading
                              ? `Uploading ${uploadProgress}%`
                              : "Upload Image"}
                          </label>
<<<<<<< HEAD
                          {field.value && (
                            <Check className="mt-2 text-green-500" />
                          )}
=======
                          {field.value && (<Check className='mt-2 text-green-500' />)}
>>>>>>> origin/ujj
                        </div>
                        {isUploading && (
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                              className="bg-black h-2.5 rounded-full transition-all duration-300"
                              style={{ width: `${uploadProgress}%` }}
                            ></div>
                          </div>
                        )}
<<<<<<< HEAD
=======

>>>>>>> origin/ujj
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
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="inn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Inn Name</FormLabel>
                      <FormControl>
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
                      <FormControl>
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
                      <FormControl>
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
                      <FormControl>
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
                        <FormControl>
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
                      <FormControl>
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

              <div className="flex justify-end gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                  disabled={isLoading}
                >
                  {isLoading ? "Updating..." : "Update Retreat"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Page;
