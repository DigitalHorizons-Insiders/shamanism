import { FaLongArrowAltRight } from "react-icons/fa";

import React from "react";
import { Card } from "@/components/ui/card";
import Image from "next/image";

const AskShaman = () => {
  return (
    <>
      <div className="w-full">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex justify-center snap-start">
          <div
            className="absolute inset-0 w-full"
            style={{
              backgroundImage: "url('/images/ask/ask_shaman_bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 to-black"></div>
          </div>

          {/* Content */}
          <div className="z-10 mx-auto px-4">
            <div className="absolute left-[50%] translate-x-[-50%] w-[70%] bottom-[15%]">
              <h2 className=" text-white md:text-5xl lg:text-6xl mb-6 uppercase"></h2>
              <h2 className=" text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center">
                <span className="font-polysans text-8xl">Ask </span>
                <span className="font-polysans font-extrabold text-8xl">
                  The Shaman
                </span>
              </h2>
              <p className="font-inter text-white text-lg mx-auto leading-relaxed text-center w-full">
                <span className="font-extrabold text-gray-50">
                  Yogi Maharaj Dr. Malik,
                </span>{" "}
                the esteemed founder and Editor of The Shamanic Path, is a
                globally recognized authority on yoga and shamanism. Trained in
                the Himalayan tradition from the age of six, he deepened his
                wisdom under the guidance of yogis, Sufis, Lamas, and Sadhus. A
                master in Kundalini, Hatha, and Laya Yoga, he has spent over two
                decades pioneering holistic spiritual practices that merge
                ancient teachings with modern insights. His journey into
                shamanism complements his mission to guide others on
                transformative spiritual paths.
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="w-full my-[8rem] flex items-center snap-start ">
          <div className="container mx-auto px-4 max-w-[80%]">
            <form className="space-y-6 font-inter text-lg">
              {/* Name Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-600">
                    Firstname
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-700">
                    Lastname
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Location Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-700">
                    Country
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your country"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your city"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="font-polysans font-normal mb-2 text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                />
              </div>

              {/* Question */}
              <div className="flex flex-col">
                <label className="font-polysans font-normal mb-2 text-gray-700">
                  Question
                </label>
                <textarea
                  placeholder="Type your question here..."
                  rows={6}
                  className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-start">
                <button
                  type="submit"
                  className="bg-[#F2842D] hover:bg-[#F2842D]/90 text-white px-4 py-3 rounded-[5px] font-polysans font-medium text-lg transition-colors flex items-center gap-1"
                >
                  <span className="pb-[2px]">Share Your Query</span>
                  <FaLongArrowAltRight />
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* QNA Section */}
        <section className="w-full">
          <div className="container mx-auto px-4 max-w-[80%]">
            {[1, 2, 3].map((_, index) => (
              <Card
                key={index}
                className="container px-4 py-[2rem] mb-[2rem] hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
              >
                <div className="flex items-start gap-8">
                  {/* Left side - Image */}
                  <div className="flex-shrink-0">
                    <Image
                      src="/images/ask/ask-shaman-bg.jpg"
                      alt="Shaman Icon"
                      width={300}
                      height={200}
                      className="object-cover rounded-[5px] overflow-hidden"
                    />
                  </div>

                  {/* Right side - Content */}
                  <div className="flex-grow space-y-4">
                    {/* Header row */}
                    <div className="font-polysans uppercase text-gray-400 text-xs">
                      <span>ASK SHAMAN, </span>
                      <span>
                        {new Date().toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Questions row */}
                    <p className="text-gray-800 text-lg font-medium">
                      <span className="pr-[0.5rem] font-polysans-median">
                        Q:
                      </span>
                      <span>
                        What are the basic principles of shamanic healing and
                        how can they be applied in modern life?
                      </span>
                    </p>

                    {/* Button row */}
                    <div>
                      <button className="bg-[#F2842D] hover:bg-[#F2842D]/90 text-white px-6 py-2 rounded-[2px] font-polysans font-semibold text-base transition-colors flex items-center gap-[0.3rem]">
                        <span className="pb-[2px]">Read More</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <div className="flex justify-center py-8">
              <button className="font-polysans-median text-gray-700 flex items-center gap-2 hover:text-[#F2842D] transition-colors">
                <span className="text-lg">View More</span>
                <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                  <FaLongArrowAltRight />
                </div>
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AskShaman;
