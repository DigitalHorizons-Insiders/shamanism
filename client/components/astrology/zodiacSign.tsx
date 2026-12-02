"use client";
import React from "react";
import { ZodiacWheel } from "./zodiacWheels";

function ZodiacSign() {
  const [selectedSign, setSelectedSign] = React.useState("Leo");

  return (
    <div className="min-h-screen bg-[#f9f9f7] py-20 pt-20 md:pt-[10rem] mx-auto px-4 md:p-10">
      <div className="max-w-[90rem] xl:w-[70rem] 2xl:w-[90rem] mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="font-primary text-xl md:text-5xl xl:text-4xl 2xl:text-5xl font-medium mb-3 tracking-tight">
            What&apos;s your zodiac sign?
          </h1>
          <p className="md:text-xl xl:text-base 2xl:text-xl text-gray-500 font-light  tracking-tight xl-traking-[-0.3rem] 2xl-tracking-tight mt-6">
            Shamanic astrology blends traditional astrological principles with
            shamanic practices, focusing on the spiritual connection between
            individuals and the cosmos. It views the stars and planets not only
            as celestial bodies but as spiritual guides influencing personal
            growth and transformation. This approach emphasises the importance
            of aligning with natural rhythms, cycles, and archetypal energies,
            using them to deepen self-awareness, healing, and connection to the
            earth and the universe. Shamanic astrology is often used as a tool
            for understanding one&apos;s purpose, spirit animal totems, and life
            path.
          </p>
        </header>

        <div className="relative flex justify-center   ">
          <div
            className="absolute inset-0 bg-cover  bg-center bg-none"
            style={{
              backgroundImage: "url('/images/astrology/astrology-bg.png')",
              opacity: 0.3,
            }}
          ></div>

          <div className="relative z-10  ">
            <ZodiacWheel
              selectedSign={selectedSign}
              onSelectSign={setSelectedSign}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ZodiacSign;
