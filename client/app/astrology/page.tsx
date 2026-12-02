"use client";
import React, { useState, useEffect } from "react";
import ZodiacSign from "@/components/astrology/zodiacSign";
import GifLoader from "@/components/ui/loader";

function Page() {
  const [isLoading, setIsLoading] = useState(true);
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

  // Simulate loading process
  useEffect(() => {
    // Disable scrolling during loading
    document.body.style.overflow = "hidden";

    // Force scroll to top
    window.scrollTo(0, 0);

    // Set a timeout to simulate content loading
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 1500); // Adjust the time as needed

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  // PageLoader component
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
        <GifLoader
          width={300}
          height={300}
          text="Loading astrology content..."
        />
      </div>
    );
  };

  return (
    <>
      {/* Show loader while content is loading */}
      {isLoading && <PageLoader />}

      <div>
        <div className="relative h-[40vh] flex justify-center snap-start  ">
          <div
            className="absolute inset-0 w-full"
            style={{
              backgroundImage: `url('/images/astrology/background.jpg')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          >
            <div className="absolute inset-0 bg-gray-900/30" />
          </div>

          <div className="z-10 w-full flex items-center justify-center">
            <div className="text-center px-4 w-full max-w-3xl">
              <p className="md:text-xl xl:text-sm 2xl:text-lg bg-white text-gray-800 font-light font-mono uppercase tracking-tight inline-block px-2 rounded-lg xl:rounded-md 2xl:rounded-lg mb-4 xl:mb-1">
                {monthNames[new Date().getMonth()]}, Spirit Signs
              </p>
              <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl uppercase">
                <div className="flex justify-center items-center flex-wrap">
                  <span className="font-primary text-5xl sm:text-7xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                    Astro
                  </span>
                  <span className="font-primary font-extrabold text-5xl sm:text-7xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                    logy
                  </span>
                </div>
              </h2>
            </div>
          </div>
        </div>
        <ZodiacSign />
      </div>
    </>
  );
}

export default Page;
