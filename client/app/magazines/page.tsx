"use client";
import React, { useState, useEffect, useRef } from "react";
import { LayoutGrid, List, BookOpen } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import GifLoader from "@/components/ui/loader";
import { Card } from "@/components/ui/card";

interface Magazine {
  _id: string;
  title: string;
  coverImage: string;
  filePath: string;
  price: number;
  description: string;
  publishDate: string;
}

// Create a completely isolated loader component
const PageLoader = () => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
        zIndex: 9999,
      }}
    >
      <GifLoader width={300} height={300} text="Loading magazines..." />
    </div>
  );
};

const MagazineView = () => {
  const router = useRouter();
  const [isGridView, setIsGridView] = useState(false);
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [hoveredMagazine, setHoveredMagazine] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Make sure we're at the top on mount
    window.scrollTo(0, 0);

    // Disable body scrolling
    if (isLoading) {
      document.body.style.overflow = "hidden";
    }

    const fetchMagazines = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/all`
        );
        const data = await response.json();

        // Set data first
        setMagazines(data);

        // Force scroll to top
        window.scrollTo(0, 0);

        // Slight delay before removing loader to ensure scroll position is maintained
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = "auto";
        }, 300);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
          setIsLoading(false);
          document.body.style.overflow = "auto";
        }
      }
    };

    fetchMagazines();

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleRead = (magazineFilePath: string) => {
    const flipBookRoute = btoa(magazineFilePath);
    router.push("/magazine?route=" + flipBookRoute);
  };

  return (
    <>
      {/* This loader is completely separate from the page structure */}
      {isLoading && <PageLoader />}

      {/* Content area - note we're not conditionally rendering this */}
      <div className="container mt-[10rem] mx-auto p-10">
        {/* View toggle buttons Grid/List */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold">All Magazines</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">
              Showing {magazines.length} Magazines
            </span>
            <div className="flex gap-2">
              <button
                className={`p-2 rounded transition-colors ${
                  isGridView
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
                onClick={() => setIsGridView(true)}
                aria-label="Grid View"
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                className={`p-2 rounded transition-colors ${
                  !isGridView
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
                onClick={() => setIsGridView(false)}
                aria-label="List View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Magazine display area */}
        {magazines.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No magazines available at the moment.
            </p>
          </div>
        ) : (
          <div
            className={
              isGridView
                ? "grid grid-cols-1 md:grid-cols-2 text-center lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {magazines.map((magazine) => (
              <Card
                key={magazine._id}
                className={` p-5 rounded-lg shadow-md overflow-hidden relative
                  ${isGridView ? "" : "flex flex-col md:flex-row"}`}
                onMouseEnter={() => setHoveredMagazine(magazine._id)}
                onMouseLeave={() => setHoveredMagazine(null)}
              >
                <div
                  className={`relative ${
                    !isGridView ? "md:w-72 md:h-96 flex-shrink-0" : ""
                  }`}
                >
                  <Image
                    width={800}
                    height={800}
                    src={magazine.coverImage}
                    alt={`${magazine.title} cover`}
                    className={`object-contain ${
                      isGridView
                        ? "w-full h-full"
                        : "w-full h-full md:w-72 md:h-96"
                    }`}
                  />

                  {/* Show buy and read buttons on hover in grid view */}
                  {isGridView && hoveredMagazine === magazine._id && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <button
                        onClick={() => handleRead(magazine.filePath)}
                        className="p-3 bg-gray-800 text-white hover:bg-orange-600 transition-colors"
                      >
                        <BookOpen className="w-10 h-10" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Magazine details */}
                <div className="p-4 flex flex-col justify-between">
                  <div className="flex flex-col gap-2">
                    <h2 className="font-semibold text-lg mb-2 hover:text-orange-500 cursor-pointer text-gray-800">
                      {magazine.title}
                    </h2>
                    <span className="text-gray-700">
                      {!isGridView ? magazine.description : ""}
                    </span>
                    <span className="text-green-500 bg-green-100 px-2 py-1 rounded-full w-fit">
                      Totally Free
                    </span>
                  </div>

                  {/* Action buttons in list view */}
                  {!isGridView && (
                    <div className="flex gap-5 mt-4">
                      <button
                        onClick={() => handleRead(magazine.filePath)}
                        className="px-3 py-1 font-bold bg-orange-600 flex gap-4 items-center rounded-full text-white hover:bg-orange-700 transition-colors"
                      >
                        <BookOpen className="w-5 h-5" />
                        READ
                      </button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default MagazineView;
