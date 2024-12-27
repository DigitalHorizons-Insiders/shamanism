"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { string } from "zod";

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
  createdAt: string;
  updatedAt: string;
}

export function MagazineGrid() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/all`
        );
        const data = await response.json();
        console.log(data);
        setMagazines(data);
      } catch (error) {
        if (error instanceof Error) {
          alert(error.message);
        }
      }
    };

    fetchMagazines(); // Call the async function inside useEffect
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {magazines.length > 0 &&
        magazines.map((magazine, index) => {
          return (
            <Card key={index}>
              <CardHeader />
              <CardContent>
                <div className="aspect-[3/4] relative overflow-hidden rounded-md">
                  <Image
                    src={`${magazine.coverImage}`} // Fallback if no cover image is provided
                    alt={magazine.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  <p className="text-lg text-gray-900">{magazine.title}</p>
                  <p className="text-base mt-2">{magazine.description}</p>
                </div>
                <div className="mt-4">
                  <a
                    href={`${magazine.filePath}`} // Using the file URL to access the magazine file
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Download Magazine
                  </a>
                </div>
              </CardContent>
            </Card>
          );
        })}
    </div>
  );
}
