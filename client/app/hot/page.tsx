"use client";
import React from "react";
import Link from "next/link";
import { HotItem, hotItems } from "@/components/hot/WhatsHot";

const WhatsHot: React.FC = () => {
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
              Explore what's hot right now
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

      {/* Content Section */}
      <div className="space-y-8 sm:space-y-16 max-w-5xl mx-auto px-4 py-8 sm:py-16">
        {hotItems.map((item: HotItem, index) => (
          <div
            key={index}
            className="flex flex-col lg:flex-row gap-4 sm:gap-8 items-start group"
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
        ))}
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

    <Link href={`/hot/${item.id}`}>
      <button className="text-sm sm:text-base mt-4 lg:mt-4 tracking-wider font-mono hover:text-white transition-colors bg-gray-800 text-white px-4 sm:px-6 py-2 rounded-full hover:bg-gray-800 w-full sm:w-auto">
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