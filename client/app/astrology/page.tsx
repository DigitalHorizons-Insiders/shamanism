import React from "react";
import ZodiacSign from "@/components/astrology/zodiacSign";

function page() {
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
          <div className="absolute inset-0 bg-gray-900/30"></div>
        </div>

        <div className="z-10 mx-auto px-4">
          <div className="absolute left-[50%] translate-x-[-50%] w-[80%] sm:w-[70%] bottom-[30%]">
            <p className="md:text-xl bg-white text-gray-800 font-light font-mono uppercase tracking-tight text-center w-fit mx-auto px-2 rounded-lg">
              {monthNames[new Date().getMonth()]}, Spirit Signs
            </p>
            <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl mb-6 uppercase text-center">
              <span className="font-polysans text-6xl sm:text-7xl lg:text-8xl">
                Astr
              </span>
              <span className="font-polysans font-extrabold text-6xl sm:text-7xl lg:text-8xl">
                ology
              </span>
            </h2>
          </div>
        </div>
      </div>
      <ZodiacSign />
    </div>
  );
}

export default page;
