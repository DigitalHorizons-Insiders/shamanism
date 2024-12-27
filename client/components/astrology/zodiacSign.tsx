"use client";
import React from "react";
import { ZodiacWheel } from "./zodiacWheels";

function ZodiacSign() {
  const [selectedSign, setSelectedSign] = React.useState("Leo");

  return (
    <div className="min-h-screen bg-[#f9f9f7] py-20">
      <div className="max-w-[90rem] mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="font-polysans text-xl md:text-5xl font-medium mb-3 tracking-tight">
            Choose your zodiac sign
          </h1>
          <p className="md:text-xl text-gray-500 font-light tracking-tight mt-6">
            The twelve astrological signs form a celestial coordinate system, or
            even more specifically an ecliptic coordinate system, which takes
            the ecliptic as the origin of latitude and the Sun’s position at
            vernal equinox as the origin of longitude.
          </p>
        </header>

        <div className="relative flex justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center bg-none"
            style={{
              backgroundImage: "url('/images/astrology/astrology-bg.png')",
              opacity: 0.3,
            }}
          ></div>

          <div className="relative z-10">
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
