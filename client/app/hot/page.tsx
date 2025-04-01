"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import GifLoader from "@/components/ui/loader";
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

  // Get current date information
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear().toString();
  const currentMonth = currentDate.toLocaleString("en-US", { month: "long" });
  
  // Define the months we want to fetch data for (in reverse chronological order)
  // This could be dynamically generated based on the current month
  const getRecentMonths = (count = 3) => {
    const months = [];
    let date = new Date();
    
    for (let i = 0; i < count; i++) {
      months.push(date.toLocaleString("en-US", { month: "long" }));
      date.setMonth(date.getMonth() - 1);
    }
    
    return months;
  };
  
  const months = getRecentMonths();

  const fetchHotItems = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Create a Map to handle duplicates - items with the same ID
      // We'll keep the first occurrence, which will be from the most recent month
      const itemsMap = new Map();
      
      // Fetch data for each month in sequence
      for (const month of months) {
        try {
          const response = await fetch(
            `${process.env.BACKEND_BASE_URL}/posts?month=${month}&year=${currentYear}`,
            {
              headers: {
                Authorization: `Bearer ${session?.user?.token || ""}`,
              },
            }
          );

          if (!response.ok) {
            console.warn(`Failed to fetch items for ${month}`);
            continue; // Skip to the next month if this one fails
          }

          const data = await response.json();
          
          // Add items to our map, only if they don't already exist
          // This ensures we only keep the most recent version of each item
          data.forEach(item => {
            if (!itemsMap.has(item._id)) {
              itemsMap.set(item._id, item);
            }
          });
        } catch (err) {
          console.warn(`Error fetching data for ${month}:`, err);
          // Continue with other months even if one fails
        }
      }

      // Convert the Map values back to an array
      setHotItems(Array.from(itemsMap.values()));
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  // Memoize the fetchHotItems function with all its dependencies
  const memoizedFetchHotItems = React.useCallback(fetchHotItems, [
    session, 
    currentYear, 
    // Include months as a dependency
    // Since we're generating it dynamically, we need to stringify it
    JSON.stringify(months)
  ]);

  // Use the memoized function in useEffect
  useEffect(() => {
    if (session) {
      memoizedFetchHotItems();
    }
  }, [memoizedFetchHotItems, session]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <GifLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <p className="text-red-600">{error}</p>
          <button
            onClick={memoizedFetchHotItems}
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
              <span className="font-primary text-5xl sm:text-6xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                What&apos;s{" "}
              </span>
              <span className="font-primary font-extrabold text-5xl sm:text-6xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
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
                  <ItemContent item={item} currentMonth={currentMonth} />
                </>
              ) : (
                <>
                  <ItemContent item={item} currentMonth={currentMonth} />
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

const ItemContent: React.FC<{ item: HotItem; currentMonth: string }> = ({ 
  item, 
  currentMonth 
}) => {
  // Normalize the month from the database for consistent formatting
  const displayMonth = item.month || "";
  const displayYear = item.year || "";

  // Check if this is the current month item
  const isCurrentMonth = displayMonth === currentMonth;

  return (
    <div className="flex-1 space-y-2 sm:space-y-3 order-2 lg:order-1 px-2 sm:px-0 ">
      <div
        className={`font-mono text-xs tracking-wider ${
          isCurrentMonth
            ? "inline-block px-4 py-2 rounded-2xl bg-[#fbf9f4] border text-[#f07930] border-[#f07930] font-bold"
            : "text-gray-600"
        }`}
      >
        WHAT&apos;S HOT {displayMonth} ISSUE, {displayYear}
      </div>

      <h2 className="text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-gray-900 font-primary ">
        {item.title}
      </h2>

      <p className="font-secondary text-sm sm:text-base text-gray-600 leading-relaxed">
        {item.description}
      </p>

      <Link href={`/hot/${item._id}`}>
        <button className="text-base mt-6 lg:mt-4 lg:text-base tracking-wider font-mono hover:text-white transition-colors bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800">
          READ MORE →
        </button>
      </Link>
    </div>
  );
};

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