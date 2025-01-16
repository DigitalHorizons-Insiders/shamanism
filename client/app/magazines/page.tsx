"use client";
import React, { useState, useEffect } from "react";
import { LayoutGrid, List, ShoppingCart, BookOpen } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Magazine {
  _id: string;
  title: string;
  coverImage: string;
  price: number;
  description: string;
  publishDate: string;
}

const MagazineView = () => {
  const router = useRouter();


  const [isGridView, setIsGridView] = useState(true);
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [hoveredMagazine, setHoveredMagazine] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/all`
        );
        const data = await response.json();
        setMagazines(data);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchMagazines();
  }, []);

  const handleBuy = (magazineId: string) => {
    console.log("Buy magazine:", magazineId);
  };

  const handleRead = () => {
    router.push("/magazine");
  };

  console.log(magazines)

 

  return (
    <div className="container mt-[10rem] mx-auto p-10">
      {/* View toggle buttons Grid/List */}
      <div className="flex justify-between items-center mb-6">
        <span>Showing {magazines.length}</span>
        <div className="flex gap-2">
          <button
            className={`p-2 rounded ${
              isGridView ? "bg-orange-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsGridView(true)}
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button
            className={`p-2 rounded ${
              !isGridView ? "bg-orange-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsGridView(false)}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Magazine display area */}
      {loading ? (
        <div className="flex justify-center items-center mt-10">
          <div className="w-16 h-16 border-4 border-t-4 border-orange-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 md:grid-cols-2 text-center lg:grid-cols-3 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {magazines.length > 0 &&
            magazines.map((magazine, index) => (
              <div
                key={index}
                className={`bg-yellow-50 p-5 rounded-lg shadow-md overflow-hidden relative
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
                        onClick={() => handleBuy(magazine._id)}
                        className="p-3 bg-gray-800 text-white hover:bg-orange-600 transition-colors"
                      >
                        <ShoppingCart className="w-10 h-10" />
                      </button>
                      <button
                        onClick={() => handleRead()}
                        className="p-3 bg-gray-800 text-white hover:bg-orange-600 transition-colors"
                      >
                        <BookOpen className="w-10 h-10" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Magazine details */}
                <div className=" p-4 flex flex-col justify-between">
                  <div className="flex flex-col gap-2">
                    <h2 className="text-2xl hover:text-orange-500 cursor-pointer font-mono text-gray-800 font-semibold mb-2">
                      {magazine.title}
                    </h2>
                    <span className="text-3xl font-semibold text-black">
                      £{magazine.price}
                    </span>
                    <span className="text-xl font-inter">
                      {!isGridView ? magazine.description : ""}
                    </span>
                  </div>

                  {/* Action buttons in list view */}
                  {!isGridView && (
                    <div className="flex gap-5 mt-4">
                      <button
                        onClick={() => handleBuy(magazine._id)}
                        className="px-3 py-2 font-bold bg-orange-600 flex gap-4 items-center rounded-full text-white hover:bg-orange-700 transition-colors"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        BUY
                      </button>
                      <button
                        onClick={() => handleRead()}
                        className="px-3 py-1 font-bold bg-orange-600 flex gap-4 items-center rounded-full text-white hover:bg-orange-700 transition-colors"
                      >
                        <BookOpen className="w-5 h-5" />
                        READ
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default MagazineView;
