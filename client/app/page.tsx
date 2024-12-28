"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation"; // Use useSearchParams from next/navigation
import { Toaster, toast } from "sonner";
import Image from "next/image";
import { FaCircle, FaLongArrowAltRight } from "react-icons/fa";
import { GoBook } from "react-icons/go";
import { CiBookmarkCheck } from "react-icons/ci";
import { AiOutlineSound } from "react-icons/ai";
import ZodiacSign from "@/components/astrology/zodiacSign";

const PageContent = () => {
  const searchParams = useSearchParams();
  const [latestMagazine, setLatestMagazine] = useState(null);
  const [magazines, setMagazines] = useState([{ title: "Loading..." }]);
  const [error, setError] = useState<string | null>(null);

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
        } else {
          toast.error("An unknown error occurred.");
        }
      }
    };

    fetchMagazines();
  }, []);

  useEffect(() => {
    const unsubscribeEmail = async (email: string) => {
      try {
        toast.loading("Unsubscribing...");
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/unsubscribe`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
          }
        );
        if (!response.ok) throw new Error("Failed to unsubscribe");
        toast.dismiss();
        toast.success("Unsubscribed successfully!");
      } catch (error) {
        toast.dismiss();
        if (error instanceof Error) {
          toast.error(`Error: ${error.message}`);
        } else {
          toast.error("An unknown error occurred.");
        }
      }
    };

    const unsubscribe = searchParams.get("unsubscribe");
    console.log("Unsubscribe query:", unsubscribe);
    if (unsubscribe && typeof unsubscribe === "string") {
      unsubscribeEmail(unsubscribe);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      <Toaster
        expand={false}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />
      {/** Hero image */}
      <section className="relative w-full min-h-screen flex justify-center">
        <Image
          src="/images/homepage/shamanism.jpg"
          alt="hero"
          fill
          className="object-cover inset-0"
        />
        {/* Content */}
        <div className="container z-10 flex flex-col lg:flex-row justify-between mx-auto px-4 sm:px-6 lg:px-8 max-w-[100rem] py-8 lg:py-0">
          <div className="flex justify-between w-full lg:w-[50%] items-center lg:items-end mb-12 lg:mb-18">
            <div className="mb-8 lg:mb-[2rem]">
              <h2 className="text-white font-polysans text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold">
                Path to Shamanism
              </h2>
              <p className="font-polysans text-base sm:text-lg md:text-2xl lg:text-4xl text-gray-200 mt-4">
                Exploring Ancient Wisdom for Modern Times
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-6 lg:gap-10">
            <Image
              alt="magazine-monthly"
              height={800}
              width={800}
              src="/images/homepage/book_4.png"
              className="w-[280px] h-[400px] lg:w-[384px] lg:h-[537px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageContent />
    </Suspense>
  );
};

export default Page;
