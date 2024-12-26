"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Calendar, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const years = ["2024", "2023", "2022"];

export default function MagazinesPage() {
  const [magazines, setMagazines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch("http://localhost:8000/magazine/all");
        if (!response.ok) {
          throw new Error("Failed to fetch magazines");
        }
        const data = await response.json();
        setMagazines(data);
        setLoading(false);
      } catch (err) {
        setError((err as Error).message);
        setLoading(false);
      }
    };

    fetchMagazines();
  }, []);

  if (loading) {
    return <p>Loading magazines...</p>;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="container-center section-padding">
          <Tabs defaultValue="2024" className="space-y-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold">Monthly Releases</h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Explore our collection of spiritual wisdom and transformative
                  stories
                </p>
              </div>
              <TabsList className="bg-white border self-start md:self-auto">
                {years.map((year) => (
                  <TabsTrigger key={year} value={year} className="px-8">
                    {year}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {years.map((year) => (
              <TabsContent key={year} value={year} className="space-y-12">
                {/* Show the latest issue card first */}
                {magazines
                  .filter((magazine) => magazine.publishDate.startsWith(year))
                  .sort(
                    (a, b) => new Date(b.publishDate) - new Date(a.publishDate)
                  ) // Sort by publishDate in descending order
                  .slice(0, 1)
                  .map((magazine) => (
                    <Card className="overflow-hidden" key={magazine._id}>
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className="relative aspect-[4/3] md:aspect-auto">
                          <Image
                            src={`http://localhost:8000${magazine.coverImageUrl}`}
                            alt={magazine.title}
                            fill
                            className="object-cover"
                          />
                          <Badge className="absolute top-6 left-6">
                            Latest Issue
                          </Badge>
                        </div>
                        <div className="p-8 md:p-12 flex flex-col justify-center">
                          <div className="space-y-6">
                            <div>
                              <h2 className="text-3xl font-bold mb-4">
                                {magazine.title}
                              </h2>
                              <p className="text-muted-foreground text-lg">
                                {magazine.description}
                              </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                              <Button size="lg" className="sm:w-auto" asChild>
                                <Link href={`/magazines/${magazine.filePath}`}>
                                  Read Now
                                </Link>
                              </Button>
                              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4" />
                                  <span>
                                    {new Date(
                                      magazine.publishDate
                                    ).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4" />
                                  <span>{magazine.views} readers</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}

                {/* Show other magazines after the latest issue */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {magazines
                    .filter((magazine) => magazine.publishDate.startsWith(year))
                    .map((magazine) => (
                      <Card
                        key={magazine._id}
                        className="group overflow-hidden hover:shadow-lg transition-all duration-300"
                      >
                        <Link href={`/magazines/${magazine.filePath}`} passHref>
                          <div className="relative aspect-[3/4]">
                            <Image
                              src={`http://localhost:8000${magazine.coverImageUrl}`}
                              alt={magazine.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                              <h3 className="text-2xl font-bold text-white mb-3">
                                {magazine.title}
                              </h3>
                              <p className="text-base text-white/90 mb-6 line-clamp-2">
                                {magazine.description}
                              </p>
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/90">
                                  {new Date(
                                    magazine.publishDate
                                  ).toLocaleDateString()}
                                </span>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  className="opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                                >
                                  Read Now
                                </Button>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
