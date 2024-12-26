"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

export function MagazineGrid() {
  const [magazines, setMagazines] = useState([]);

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch("http://localhost:8000/magazine/all");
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
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {magazines.length > 0 &&
        magazines.map((magazine, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{magazine.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[3/4] relative overflow-hidden rounded-md">
                <Image
                  src={`http://localhost:8000${magazine.coverImageUrl}`} // Fallback if no cover image is provided
                  alt={magazine.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex justify-between text-sm text-muted-foreground">
                <span>{magazine.description} articles</span>
                <span>{magazine.views}</span>
              </div>
              <div className="mt-4">
                <a
                  href={`http://localhost:8000${magazine.fileUrl}`} // Using the file URL to access the magazine file
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  Download Magazine
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
    </div>
  );
}
