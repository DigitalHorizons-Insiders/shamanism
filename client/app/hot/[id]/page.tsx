"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";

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
  <div className="relative min-h-[40vh] md:h-[40vh] mb-12 md:mb-24 flex justify-center snap-start">
    <div
      className="absolute inset-0 w-full"
      style={{
        backgroundImage: "url('/images/hot/background.jpg')",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPositionX: "0% 100%",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-black"></div>
    </div>

    <div className="z-10 mx-auto px-4 w-full ">
      <div className="absolute left-[50%] translate-x-[-50%] w-[95%] sm:w-[80%] md:w-[70%] bottom-[20%] md:bottom-[30%]  xl:bottom-[10%] 2xl:bottom-[30%] ">
        <p className="text-gray-800 bg-white w-fit mx-auto px-2 py-1 rounded-lg font-mono text-base md:text-lg xl:text-xs 2xl:text-lg tracking-wider text-center mt-4 uppercase">
          {month} {year}
        </p>
        <h2 className="text-gray-200 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 xl:mb-1 2xl:mb-6 uppercase text-center mt-2 md:mt-0 ">
          <span className="font-primary text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-6xl 2xl:text-8xl">
            What&apos;s{" "}
          </span>
          <span className="font-primary font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-6xl 2xl:text-8xl">
            Hot
          </span>
        </h2>
        <p className="text-center font-secondary text-base md:text-lg xl:text-lg 2xl:text-lg text-gray-200 w-[90%] sm:w-[80%] md:w-[60%] xl:w-[85%] 2xl:w-[60%] mx-auto mt-2 md:mt-4  xl:mt-4 2xl:mt-4 ">
          {body}
        </p>
      </div>
    </div>
  </div>
);

const SectionWithImage: React.FC<{ section: Section }> = ({ section }) => (
  <div className="grid grid-cols-1 md:grid-cols-12 gap-0 mb-24 md:w-2/3 xl:w-3/4 lg:w-3/4 justify-center mx-auto">
    <div className="md:col-span-6 h-[400px] relative lg:mb-0 mb-12 flex-col items-end">
      <h2 className="text-2xl sm:text-3xl font-primary uppercase font-bold mb-2 text-gray-800">
        {section.title}
      </h2>
      <p className="font-mono uppercase text-gray-700 text-xs md:text-sm mb-4 md:mb-6">
        {section.author ? section.author : ""}
      </p>
      <p className="text-base md:text-lg text-gray-800 leading-relaxed">
        {section.content}
      </p>
      <p className="mt-6 md:mt-8 text-base md:text-lg font-secondary font-medium">
        {section.price}
      </p>
      <p
        className="text-base md:text-lg text-gray-800 leading-relaxed mt-1"
        dangerouslySetInnerHTML={{ __html: section.available }}
      />
    </div>
    <div className="md:col-span-6">
      <img
        src={section.image}
        alt={section.title}
        className="w-[200px] sm:w-[250px] md:w-[300px] object-contain opacity-90 transition-opacity duration-300"
      />
    </div>
  </div>
);

const Divider = () => (
  <hr className="w-[90%] md:w-full mx-auto border-t border-gray-200 my-12 md:my-24" />
);

const ItemDetail: React.FC = () => {
  const params = useParams();
  const { data: session } = useSession();
  const [item, setItem] = useState<HotItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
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
          throw new Error('Failed to fetch item details');
        }

        const data = await response.json();
        setItem(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      fetchItem();
    }
  }, [params.id, session]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center space-y-4">
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600">Item not found</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Header
        month={item.month}
        year={item.year}
        body={item.body}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6">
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