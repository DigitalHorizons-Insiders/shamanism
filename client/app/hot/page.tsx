"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

export interface HotItem {
  _id: string;
  title: string;
  description: string;
  month: string;
  year: string;
  coverImage: string;
}

const WhatsHot: React.FC = () => {
  const { data: session } = useSession();
  const [hotItems, setHotItems] = useState<HotItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getMonthName = (monthNumber: number): string => {
    const monthNames = [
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
    ];
    return monthNames[monthNumber - 1];
  };

  const fetchHotItems = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const queryParams = new URLSearchParams();
      const currentDate = new Date();
      queryParams.append("year", currentDate.getFullYear().toString());
      queryParams.append("month", getMonthName(currentDate.getMonth() + 1));

      const response = await fetch(
        `${
          process.env.BACKEND_BASE_URL
        }/posts/fetchPostOnly?${queryParams.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch hot items");
      }

      const data = await response.json();

      setHotItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHotItems();
  }, [session]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchHotItems}
            className="px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full ">
      {/* Hero Section - Made more responsive */}
      <div className="relative h-[50vh] sm:h-[40vh] mb-8 sm:mb-12 flex justify-center snap-start">
        <div
          className="absolute inset-0 w-full"
          style={{
            backgroundImage: "url('/images/hot/background.jpg')",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
            backgroundPosition: "center center", // Better mobile positioning
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-black"></div>
        </div>

        <div className="z-10 mx-auto px-4 w-full ">
          <div className="absolute left-[50%] translate-x-[-50%] w-[90%] sm:w-[80%] md:w-[70%] bottom-[20%] sm:bottom-[30%] ">
            <p className="text-gray-800 bg-white w-fit mx-auto px-2 py-1 rounded-lg font-mono text-sm sm:text-lg xl:text-xs 2xl:text-lg tracking-wider text-center mt-4 uppercase">
              Explore what&apos;s hot right now
            </p>
            <h2 className="text-gray-200 text-4xl sm:text-4xl lg:text-6xl mb-4 sm:mb-6 uppercase text-center mt-3 md:mt-0 xl:mt-1 2xl:mt-0">
              <span className="font-polysans text-5xl sm:text-6xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                What&apos;s{" "}
              </span>
              <span className="font-polysans font-extrabold text-5xl sm:text-6xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                Hot
              </span>
            </h2>
          </div>
        </div>
      </div>

      <div className="space-y-16 max-w-5xl mx-auto px-4 py-16">
        {hotItems.length === 0 ? (
          <p className="text-center text-gray-600">
            No hot items found for this period.
          </p>
        ) : (
          hotItems.map((item: HotItem, index) => (
            <div
              key={item._id}
              className="flex flex-col lg:flex-row gap-8 items-start group"
            >
              {index % 2 === 0 ? (
                <>
                  <ItemImage item={item} index={index} />
                  <ItemContent item={item} />
                </>
              ) : (
                <>
                  <ItemContent item={item} />
                  <ItemImage item={item} index={index} />
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const ItemContent: React.FC<{ item: HotItem }> = ({ item }) => (
  <div className="flex-1 space-y-2 sm:space-y-3 order-2 lg:order-1 px-2 sm:px-0 ">
    <div className="font-mono text-xs tracking-wider text-gray-600">
      WHAT&apos;S HOT {item.month} {item.year}
    </div>

    <h2 className="text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-gray-900 font-polysans ">
      {item.title}
    </h2>

    <p className="font-inter text-sm sm:text-base text-gray-600 leading-relaxed">
      {item.description}
    </p>

    <Link href={`/hot/${item._id}`}>
      <button className="text-base mt-6 lg:mt-4 lg:text-base tracking-wider font-mono hover:text-white transition-colors bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800">
        READ MORE →
      </button>
    </Link>
  </div>
);

const ItemImage: React.FC<{ item: HotItem; index: number }> = ({ item }) => (
  <div className="w-full lg:w-64 h-[25vh] sm:h-[20vh] lg:h-[30vh] bg-gray-100 flex-shrink-0 order-1 lg:order-2 relative">
    <img
      src={item.coverImage}
      alt={item.title}
      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
    />
  </div>
);

export default WhatsHot;
