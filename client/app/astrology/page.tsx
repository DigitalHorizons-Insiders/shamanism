import React from "react";
import ZodiacSign from "@/components/astrology/zodiacSign";

function page() {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return (
    <div>
      <div className="relative h-[40vh] flex justify-center snap-start">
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
            <p className="md:text-xl xl:text-sm 2xl:text-lg bg-white text-gray-800 font-light font-mono uppercase tracking-tight inline-block px-2 rounded-lg xl:rounded-md 2xl:rounded-lg  mb-4 xl:mb-1">
              {monthNames[new Date().getMonth()]}, Spirit Signs
            </p>
            <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl uppercase">
              <div className="flex justify-center items-center flex-wrap">
                <span className="font-polysans text-5xl sm:text-7xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                  Astro
                </span>
                <span className="font-polysans font-extrabold text-5xl sm:text-7xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                  logy
                </span>
              </div>
            </h2>
          </div>
        </div>
      </div>
      <ZodiacSign />
    </div>
  );
}

export default page;