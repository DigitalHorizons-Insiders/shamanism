"use client";

import React, { useState, useEffect } from "react";
import retreats from "./retreats.json";

interface Retreat {
  imgUrl: string;
  topPara: string[];
  website: string;
  location: string;
  inn: string;
  number: string;
  bottomPara: string[];
}

const Retreats = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [0, 1, 2];

  // Current slide index change
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, [slides.length]);

  return (
    <div className="shamanic-retreats-container w-full">
      {/** Hero section */}
      <section className="relative h-screen w-full flex justify-center snap-start">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: "url('/images/retreats/retreats_bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 to-black"></div>
        </div>
        {/* Content */}
        <div className="z-10 md:mx-auto px-4">
          <div className="mt-[12rem]"></div>

          <div className="absolute left-[50%] translate-x-[-50%] w-[95%] bottom-[7%] sm:w-[90%] lg:w-[70%] sm:bottom-[5%] ">
            <h2 className=" text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center">
              <span className="font-polysans text-4xl md:text-7xl">
                Shamanic
              </span>
              <br />
              <span className="font-polysans text-5xl font-extrabold md:text-8xl">
                Retreats
              </span>
            </h2>
            <p className="font-polysans-slim text-gray-200 text-lg  md:mx-auto lg:leading-relaxed   text-center w-full font-inter">
              In the heart of the modern Americas lies a world of unspoilt
              ancient wisdom, waiting to be rediscovered. While the bustling
              cities and fast-paced lifestyle often steal the spotlight, there
              exists a quieter, more spiritual side to this diverse land – one
              rooted in shamanic traditions and healing practices. Across the
              USA and the Americas, you will find serene retreats offering not
              only a chance to unwind but a unique opportunity to reconnect with
              your spirit, nature, and a timeless wisdom passed down through
              generations.
            </p>

            <br />

            <p className="font-polysans-slim text-gray-200 hidden md:block text-center leading-relaxed text-lg font-inter"></p>
          </div>
        </div>
      </section>

      {/** Retreats section */}
      <section className="pt-[1rem] md:pt-[3rem]  pb-[6rem]">
        <div className="pt-[2rem] flex justify-center">
          <img
            src="/images/retreats/retreats_dancing_icon.png"
            alt="Shamanic Retreats"
            className="w-[200px] md:w-[200px]"
          />
        </div>
        <div className=" w-[95%] md:w-[70%] mx-auto">
          <p className="font-satisfy font-light text-5xl md:text-6xl text-center mt-[2rem] text-gray-700">
            Want to try <span className="text-red-800">something new?</span>
          </p>
          <p className="mt-[1rem] text-center font-inter text-lg text-gray-700">
            Try a Shamanic Retreat, Resort or just a hideaway for peaceful
            relaxation, rejuvenating and wellness. Here are a few we recommend.
            These Native American resorts that offer visitors a chance to
            experience the beauty, culture, and hospitality of indigenous
            communities in the United States. These resorts combine stunning
            natural settings with a rich history, providing immersive cultural
            experiences while also offering modern amenities
          </p>
        </div>
        <section className="relative w-[80%] mx-auto h-[60vh] mt-[4rem] overflow-hidden">
          {/* Background Image with Overlay */}
          <div
            className="absolute flex h-full w-full transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {retreats.map((retreat: Retreat, index) => {
              const {
                imgUrl,
                topPara,
                inn,
                location,
                website,
                number,
                bottomPara,
              } = retreat;

              return (
                <div
                  key={index}
                  className="relative w-full h-full flex-shrink-0"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${imgUrl}')`,
                    }}
                  ></div>
                  <div className="absolute inset-0 w-full h-full bg-gray-900/60"></div>

                  {/* Slide Content */}
                  <div className="relative z-10 h-full flex flex-col justify-evenly">
                    {/* First Row - Right Aligned */}
                    <div className="w-full">
                      <p className="font-polysans-slim text-white text-base ml-auto md:ml-auto   w-[95%] md:w-[60%] text-left pr-[2rem]">
                        {topPara.map((para, index) => (
                          <React.Fragment key={index}>
                            <span className="block mb-4">{para}</span>
                          </React.Fragment>
                        ))}
                      </p>
                    </div>

                    {/* Second Row - Left Aligned */}
                    <div className="w-full">
                      <div className="flex items-center justify-between  md:w-[60%] bg-[#F4B582] px-[2rem] md:py-[2rem]">
                        <p className="font-polysans-median text-sm md:text-base text-gray-900">
                          <span>{inn}</span>
                          <br />
                          <span>{location}</span>
                        </p>
                        <p className="font-polysans-slim text-lg w-[60%] text-right">
                          <a
                            href="www.whislter.com"
                            className="text-blue-900 underline"
                          >
                            {website}
                          </a>
                          <br />
                          <span className="font-polysans-neutral">
                            {number}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Third Row - Right Aligned */}
                    <div className="w-full">
                      <p className="font-polysans-slim text-white text-base ml-auto w-[60%] text-left pr-[2rem]">
                        {bottomPara.map((para, index) => (
                          <React.Fragment key={index}>
                            <span className="block mb-4">{para}</span>
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Slide Indicators */}
        {/* <div className="bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {[1, 2, 3, 4].map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${
                currentSlide === index ? "bg-gray-900" : "bg-gray/50"
              }`}
            />
          ))}
        </div> */}
      </section>
    </div>
  );
};

export default Retreats;