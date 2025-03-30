"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { useFieldArray } from "react-hook-form";

// Import types and API functions
import { 
  months, 
  formSchema, 
  FormValues, 
  Retreat, 
  DynamicParagraphsFieldProps 
} from '@/app/services/dashboard/updateRetreat/types';
import { 
  fetchRetreatsByMonthAndYear, 
  updateRetreat, 
  deleteRetreat,
  uploadFile,
  getRetreatById
} from '@/app/services/dashboard/updateRetreat/api';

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
    append("");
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
    try {
      const data = await fetchRetreatsByMonthAndYear(filterMonth, filterYear);
      setRetreats(data);
    } catch (error) {
      console.error('Error fetching retreats:', error);
    }
  };

  useEffect(() => {
    fetchRetreats();
  }, [filterMonth, filterYear]);

  const handleEdit = async (retreat: Retreat) => {
    setSelectedRetreat(retreat);
    
    // If you need to get the latest data for the retreat
    try {
      const latestRetreat = await getRetreatById(retreat._id);
      form.reset({
        imgUrl: latestRetreat.imgUrl,
        topPara: latestRetreat.topPara,
        inn: latestRetreat.inn,
        location: latestRetreat.location,
        website: latestRetreat.website,
        number: latestRetreat.number,
        bottomPara: latestRetreat.bottomPara,
        createdForMonth: latestRetreat.createdForMonth,
        createdForYear: latestRetreat.createdForYear,
      });
    } catch (error) {
      // Fallback to the data we already have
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
    }
    
    setIsEditDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this retreat?")) {
      try {
        await deleteRetreat(id, session?.user?.token);
        fetchRetreats();
      } catch (error) {
        console.error('Error deleting retreat:', error);
      }
    }
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const result = await uploadFile(file, "retreats", session?.user?.token);
      form.setValue("imgUrl", result.url);
      setIsUploading(false);
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsUploading(false);
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (!selectedRetreat) return;

    try {
      setIsLoading(true);
      await updateRetreat(selectedRetreat._id, values, session?.user?.token);
      setIsEditDialogOpen(false);
      fetchRetreats();
    } catch (error) {
      console.error('Error updating retreat:', error);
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
                        <h3 className="font-polysans-median text-3xl">
                          {retreat.inn}
                        </h3>
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-polysans-slim text-xl text-gray-200">
                          {retreat.location}
                        </p>
                      </div>
                    </div>

                    <div className="max-w-md">
                      <p className="font-polysans-slim text-sm leading-relaxed h-[182px] overflow-hidden">
                        {retreat.topPara[0]}
                      </p>
                    </div>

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