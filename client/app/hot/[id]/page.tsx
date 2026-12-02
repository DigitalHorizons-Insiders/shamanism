"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import GifLoader from "@/components/ui/loader";

interface Section {
  _id: string;
  title: string;
  author: string;
  content: string;
  price: number;
  available: string;
  image: string;
}

interface HotItem {
  _id: string;
  month: string;
  year: string;
  title: string;
  description: string;
  body: string;
  coverImage: string;
  sections: Section[];
}

const Header: React.FC<{
  month: string;
  year: string;
  body: string;
}> = ({ month, year, body }) => (
  <div className="relative min-h-[50vh] w-full flex justify-center items-center mb-8 md:mb-16 lg:mb-24">
    <div
      className="absolute inset-0 w-full"
      style={{
        backgroundImage: "url('/images/hot/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-black"></div>
    </div>

    <div className="z-10 container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center">
      <p className="text-gray-800 bg-white w-fit mx-auto px-2 py-1 rounded-lg font-mono text-xs sm:text-sm md:text-base tracking-wider uppercase">
        {month} ISSUE, {year}
      </p>
      <h2 className="text-gray-200 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-3 mb-4 uppercase">
        <span className="font-primary">What&apos;s </span>
        <span className="font-primary font-extrabold">Hot</span>
      </h2>
      <p className="text-gray-200 font-secondary text-sm sm:text-base md:text-lg max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto">
        {body}
      </p>
    </div>
  </div>
);

const SectionWithImage: React.FC<{ section: Section }> = ({ section }) => (
  <div className="flex flex-col md:flex-row w-full max-w-4xl mx-auto gap-8 md:gap-12 mb-12 md:mb-16 lg:mb-24 px-4 sm:px-6">
    <div className="flex-1 flex flex-col">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-primary uppercase font-bold mb-2 text-gray-800">
        {section.title}
      </h2>
      <p className="font-mono uppercase text-gray-700 text-xs md:text-sm mb-4">
        {section.author ? section.author : ""}
      </p>
      <p className="text-sm sm:text-base md:text-lg text-gray-800 leading-relaxed">
        {section.content}
      </p>
      <p className="mt-6 text-base md:text-lg font-secondary font-medium">
        {section.price}
      </p>
      <p
        className="text-sm sm:text-base md:text-lg text-gray-800 leading-relaxed mt-1"
        dangerouslySetInnerHTML={{ __html: section.available }}
      />
    </div>
    <div className="flex-shrink-0 flex justify-center items-center w-full md:w-1/3 mt-6 md:mt-0">
      <div className="relative w-full max-w-[200px] sm:max-w-[250px] h-[200px] sm:h-[250px] md:h-[300px]">
        {section.image && (
          <img
            src={section.image}
            alt={section.title}
            className="w-full h-full object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
          />
        )}
      </div>
    </div>
  </div>
);

const Divider = () => (
  <hr className="w-[90%] max-w-4xl mx-auto border-t border-gray-200 my-8 md:my-12 lg:my-16" />
);

const ErrorMessage = ({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) => (
  <div className="flex justify-center items-center min-h-[50vh]">
    <div className="text-center space-y-4 px-4">
      <p className="text-red-600">{error}</p>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  </div>
);

const ItemDetail: React.FC = () => {
  const params = useParams();
  const { data: session } = useSession();
  const [item, setItem] = useState<HotItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to hide the global loader
  const hideGlobalLoader = () => {
    const globalLoader = document.getElementById("global-loader");
    if (globalLoader) {
      globalLoader.style.display = "none";
    }
  };

  const fetchItem = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/posts/${params.id}`,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch item details");
      }

      const data = await response.json();
      setItem(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
      // Hide the global loader after data is loaded or when there's an error
      hideGlobalLoader();
    }
  };

  useEffect(() => {
    if (params.id) {
      fetchItem();
    }

    // Component cleanup - hide the loader when component unmounts
    return () => {
      hideGlobalLoader();
    };
  }, [params.id, session]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <GifLoader width={200} height={200} text="Loading content..." />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={fetchItem} />;
  }

  if (!item) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-gray-600 px-4 text-center">Item not found</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-hidden">
      <Header month={item.month} year={item.year} body={item.body} />

      <article className="container mx-auto">
        {item.sections?.map((section, index) => (
          <React.Fragment key={section._id}>
            <SectionWithImage section={section} />
            {index < item.sections.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </article>
    </div>
  );
};

export default ItemDetail;
