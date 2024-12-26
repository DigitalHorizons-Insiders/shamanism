"use client";

import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import Image from "next/image";

import { useEffect, useState } from "react";
import { FaCircle, FaLongArrowAltRight } from "react-icons/fa";
import { GoBook } from "react-icons/go";
import { CiBookmarkCheck } from "react-icons/ci";
import { FiBookOpen } from "react-icons/fi";
import { AiOutlineSound } from "react-icons/ai";

export default function Home() {
  const [latestMagazine, setLatestMagazine] = useState(null);
  const [magazines, setMagazines] = useState([{ title: "Loading..." }]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch("http://localhost:8000/magazine/all");
        const data = await response.json();
        setMagazines(data);
      } catch (error) {
        if (error instanceof Error) {
          alert(error.message);
        } else {
          alert("An unknown error occurred.");
        }
      }
    };

    fetchMagazines();
  }, []);

  useEffect(() => {
    const fetchLatestMagazine = async () => {
      try {
        const response = await fetch("http://localhost:8000/magazine/latest");
        if (!response.ok) throw new Error("Failed to fetch magazine");
        const data = await response.json();
        setLatestMagazine(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
          console.error("Error fetching latest magazine:", error);
        } else {
          alert("An unknown error occurred.");
        }
      }
    };

    fetchLatestMagazine();
  }, []);

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      {/** Hero image */}
      <section className="relative w-full h-screen flex justify-center ">
        <Image
          src="/images/homepage/shamanism.png"
          alt="hero"
          fill
          className="object-cover inset-0"
        />

        {/* Content */}
        <div className="container z-10 flex justify-between mx-auto  px-4 sm:px-6 lg:px-8 max-w-[100rem]">
          <div className="flex justify-between w-[50%] items-end mb-12">
            <div>
              <h2 className="text-muted-foreground font-polysans font-extrabold xl:text-[6rem] sm:text-[3.75rem] md:text-[5rem] lg:text-[6.25rem] leading-[6.875rem] tracking-[0.084rem] text-left text-white">
                PATH TO SHAMANISM
              </h2>
              <p className="text-muted-foreground font-polysans text-[1.5rem] font-[700] leading-[6.875rem] text-left text-white">
                Exploring Ancient Wisdom for Modern Times
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-10">
            {/* <MonthlyReleases /> */}
            <Image
              alt="magazine-monthly"
              height={800}
              width={800}
              src="/images/homepage/book_4.png"
              className="w-[384px] h-[537px]"
            />
            <button className="bg-[#F2842D] hover:bg-[#F2842D] text-[24px] font-polysans font-bold w-[384px] h-[80px]  backdrop-blur-[20px] rounded-t-[5px] flex items-center justify-center  text-white gap-1">
              <span className="pb-1">This Month's issue</span>
              <FaLongArrowAltRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <div>
        {/** Shamanism */}
        <section className="w-full flex items-center h-screen bg-gray-50 py-[2rem]">
          <div className="flex flex-row justify-between items-center h-[80vh] w-[80%] mx-auto ">
            <div className="flex flex-col items-start flex-1 pr-[8rem]">
              <h2 className="text-5xl font-polysans mb-4 text-gray-800 leading-[3.5rem]">
                <span className="font-extrabold">
                  Exploring Ancient Wisdom for{" "}
                </span>
                <span className="italic">Modern </span>
                <span className="font-bold">Times</span>
              </h2>
              <p className="text-lg my-[1rem] font-inter tracking-[-0.25px] text-gray-500">
                At its heart, shamanism embraces the concept of healing and
                harmony. Shamans, often referred to as "spiritual
                intermediaries," . In shamanic belief, the soul is seen as the
                vital essence of a person—their emotional, spiritual, and
                psychological center. Soul retrieval is a healing practice aimed
                at recovering parts of the soul that are believed to have been
                lost due to traumatic experiences, emotional pain, or spiritual
                disconnection.
              </p>

              <p className="text-lg my-[1rem] text-gray-500">
                We are proud to present The Shamanic Path, a monthly magazine
                founded by renowned yogi and spiritual teacher,{" "}
                <span className="font-inter font-bold">Yogi Maharaj</span>, who
                also serves as the Editor. Our publication is dedicated to
                exploring the transformative and sacred practices of shamanism
                from around the world. Each month, we offer a deep dive into the
                mystical realms of healing, self-discovery, and spiritual
                awakening.
              </p>

              <div className="flex items-start my-[1rem]">
                <span className="flex items-center mr-8 font-medium text-lg tracking-[-0.25px]">
                  <GoBook size={18} />
                  <span className="font-inter text-md pl-2">Monthly Issue</span>
                </span>

                <span className="flex items-center font-medium text-lg tracking-[-0.25px] mr-8">
                  <CiBookmarkCheck size={18} />
                  <span className="font-inter text-md pl-2">
                    Always Accessible
                  </span>
                </span>

                <span className="flex items-center font-medium text-lg tracking-[-0.25px]">
                  <AiOutlineSound />
                  <span className="font-inter text-md pl-2">
                    Completely Free
                  </span>
                </span>
              </div>
            </div>

            <div className="flex justify-end w-[35vw] h-full relative bg-red-300 rounded-lg overflow-hidden">
              <Image
                fill
                src="/images/homepage/homepage_ancient_wisdom.jpg"
                alt="Shamanic Wisdom"
                className="object-cover"
                priority
              />

              <div className="absolute bg-gradient-to-b from-gray-100/0 to-gray-900/100 w-full h-full"></div>
              <div className="absolute bottom-5 left-5 text-gray-50">
                <p className="font-inter text-2xl font-bold text-gray-200">
                  Sacred Earth
                </p>
                <p className="font-inter text-sm text-gray-200">
                  Connecting with nature's rhythms and celebrating Earth's
                  awakening
                </p>
              </div>
            </div>
          </div>
        </section>

        {/** Articles Content */}
        <section className="grid grid-cols-[70%_30%] w-[80%] mx-auto my-[10rem]">
          {/** Left column */}
          <div className="flex flex-col pr-[8rem]">
            {[1, 2].map((_, index) => (
              <div className="flex items-start mb-8" key={index}>
                <Image
                  width={200}
                  height={200}
                  src="/images/homepage/homepage_1.jpg"
                  alt="Shamanic Wisdom"
                  className="w-[50%] h-[200px] object-cover rounded-md"
                />
                <div className="ml-4">
                  <h3 className="text-2xl font-polysans font-medium mb-4">
                    Honoring the Forgotten Spirits
                  </h3>

                  <p className="flex items-center text-xs text-gray-500 font-polysans mb-4">
                    <span className="block pr-2">Rajesh Basnet</span>
                    <span className="block pr-2">
                      <FaCircle size={4} />
                    </span>
                    <span className="block">September 8th, Sunday</span>
                  </p>
                  <p className="text-base font-inter text-gray-600">
                    Navigating the flow of spiritual energies can be
                    challenging. While seeking harmony, one may encounter
                    moments of discomfort and contemplation. Yet, every journey
                    holds the potential for growth and renewed clarity
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/** Right column */}
          <div className="flex flex-col justify-start items-center">
            {[1, 2, 3, 4].map((_, index) => (
              <div key={index}>
                <div className="flex items-center" key={index}>
                  <Image
                    width={400}
                    height={400}
                    src="/images/homepage/homepage_1.jpg"
                    alt="Shamanic Wisdom"
                    className="w-[40%] h-[100px] object-cover rounded-md"
                  />
                  <div className="ml-4">
                    <p className="flex items-center text-xs text-gray-500 font-polysans">
                      <span className="block pr-2">Rajesh Basnet</span>
                      <span className="block pr-2">
                        <FaCircle size={4} />
                      </span>
                      <span className="block">September 8th, Sunday</span>
                    </p>
                    <h3 className="text-lg font-polysans font-medium mt-2 text-gray-700 tracking-tight">
                      Believing in Sacred Guidance and Support
                    </h3>
                  </div>
                </div>
                <hr className="h-[1px] bg-gray-200 w-full my-[1.5rem]" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
