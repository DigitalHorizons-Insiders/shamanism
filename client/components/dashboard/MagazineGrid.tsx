"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Mail, Edit } from "lucide-react";
import axios from "axios";
import { useSession } from "next-auth/react";

interface Magazine {
  _id: string;
  title: string;
  category: string;
  description: string;
  filePath: string;
  coverImage: string;
  price: number;
  isActive: boolean;
  publishDate: string;
  emailSubject: string; // Added email subject
  emailHtmlContent: string; // Added email HTML content
  createdAt: string;
  updatedAt: string;
}

export function MagazineGrid() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [selectedMagazine, setSelectedMagazine] = useState<Magazine | null>(
    null
  );
  const [emailSubject, setEmailSubject] = useState("");
  const [emailHtmlContent, setEmailHtmlContent] = useState("");
  // TODO: the edit-email dialog that reads `saving` and calls `handleSaveEmail`
  // is not rendered yet, so the "Edit Email" button currently has no visible effect.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [saving, setSaving] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/all`
        );
        const data = await response.json();
        setMagazines(data);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    };

    fetchMagazines(); // Call the async function inside useEffect
  }, []);

  const handleEditEmail = (magazine: Magazine) => {
    setSelectedMagazine(magazine);
    setEmailSubject(magazine.emailSubject || "");
    setEmailHtmlContent(magazine.emailHtmlContent || "");
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleSaveEmail = async () => {
    if (!selectedMagazine) return;

    setSaving(true);
    try {
      const response = await axios.patch(
        `${process.env.BACKEND_BASE_URL}/updatemagazine/${selectedMagazine._id}`,
        {
          emailSubject,
          emailHtmlContent,
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Email content updated successfully");

        // Update the local magazines state
        setMagazines(
          magazines.map((mag) =>
            mag._id === selectedMagazine._id
              ? { ...mag, emailSubject, emailHtmlContent }
              : mag
          )
        );

        setSelectedMagazine(null);
      } else {
        toast.error("Failed to update email content");
      }
    } catch (error) {
      console.error("Error updating email content:", error);
      toast.error("An error occurred while updating email content");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Toaster
        expand={true}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />

      {magazines.length > 0 &&
        magazines.map((magazine, index) => {
          return (
            <Card key={index}>
              <CardHeader />
              <CardContent>
                <div className="aspect-[3/4] relative overflow-hidden rounded-md">
                  <Image
                    src={`${magazine.coverImage}`}
                    alt={magazine.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  <p className="text-lg text-gray-900">{magazine.title}</p>
                  <p className="text-base mt-2">{magazine.description}</p>
                  {magazine.emailSubject && (
                    <div className="flex items-center mt-2">
                      <Mail className="h-4 w-4 text-blue-500 mr-1" />
                      <p className="text-sm text-blue-500">Email Ready</p>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex flex-col space-y-2">
                  <a
                    href={`${magazine.filePath}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Download Magazine
                  </a>

                  {/* Email Edit Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 flex items-center"
                    onClick={() => handleEditEmail(magazine)}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    {magazine.emailSubject ? "Edit Email" : "Add Email"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
    </div>
  );
}
