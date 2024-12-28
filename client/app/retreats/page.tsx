"use client";

import React, { useState, useEffect } from "react";

const Retreats = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [1, 2, 3, 4];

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
        <div className="z-10 mx-auto px-4">
          <div className="mt-[12rem]"></div>

          <div className="absolute left-[50%] translate-x-[-50%] w-[70%] bottom-[15%]">
            <h2 className=" text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center">
              <span className="font-polysans text-4xl md:text-7xl">
                Shamanic
              </span>
              <br />
              <span className="font-polysans text-4xl font-extrabold md:text-8xl">
                Retreats
              </span>
            </h2>
            <p className="font-polysans-slim text-gray-200 text-lg mx-auto leading-relaxed text-center w-full font-inter">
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

            <p className="font-polysans-slim text-gray-200 hidden md:block text-center leading-relaxed text-lg font-inter">
              These American retreats are designed to offer a sanctuary where
              you can escape the noise and chaos of daily life, and instead
              immerse yourself in sacred rituals, ancient ceremonies, and
              transformative spiritual journeys. Led by experienced shamans,
              healers, and indigenous guides, you will experience deep rituals
              that blend centuries-old traditions with modern therapeutic
              practices. Whether you are seeking emotional healing, spiritual
              growth, or simply the chance to renew your inner peace, these
              retreats promise a truly life-changing experience. Step into a
              world where the rhythms of nature guide your journey, and where
              the powerful connection between mind, body, and spirit is
              restored. Or maybe take a chance and go visit and stay in a
              beautiful hotel surrounded with the power and spirit of native
              American traditions. Ready to discover the transformative power of
              shamanic healing? Your path to renewal begins here.
            </p>
          </div>
        </div>
      </section>

      {/** Retreats section */}
      <section className="pt-[3rem] pb-[6rem]">
        <div className="pt-[2rem] flex justify-center">
          <img
            src="/images/retreats/retreats_dancing_icon.png"
            alt="Shamanic Retreats"
            className="w-[200px]"
          />
        </div>
        <div className="w-[70%] mx-auto">
          <p className="font-satisfy font-light text-6xl text-center mt-[2rem] text-gray-700">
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
            {[1, 2, 3, 4].map((_, index) => (
              <div key={index} className="relative w-full h-full flex-shrink-0">
                {/* Background Image */}
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/retreats/retreats_1.jpg')`,
                  }}
                ></div>
                <div
                  className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent to-black/100"
                ></div>

                {/* Slide Content */}}
                <div className="relative z-10 h-full flex flex-col justify-evenly">
                  {/* First Row - Right Aligned */}
                  <div className="w-full">
                    <p className="font-polysans-slim text-white text-base ml-auto w-[60%] text-left pr-[2rem]">
                      <span className="block mb-4">
                        Located in the heart of the Whistler Blackcomb resort
                        area, this eco-friendly retreat is part of the Coast
                        Salish and Nuu-chah-nulth peoples' ancestral lands.
                      </span>
                      <span className="block mb-4">
                        Although this resort is not strictly based in the U.S.,
                        it offers a unique gateway for visitors to explore the
                        culture of Native Canadian tribes while surrounded by
                        the natural beauty of the Pacific Northwest.
                      </span>
                    </p>
                  </div>

                  {/* Second Row - Left Aligned */}
                  <div className="w-full">
                    <div className="flex items-center justify-between md:w-[40%] bg-[#F4B582] px-[2rem] py-[2rem]">
                      <p className="font-polysans-median text-base text-gray-900">
                        <span>The Inn at Whistler</span>
                        <br />
                        <span>(Whistler, British Columbia, Canada)</span>
                      </p>
                      <p className="font-polysans-slim text-lg w-[60%] text-right">
                        <a
                          href="www.whislter.com"
                          className="text-blue-900 underline"
                        >
                          www.whislter.com
                        </a>
                        <br />
                        <span className="font-polysans-neutral">
                          +1 800-944-7853
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Third Row - Right Aligned */}
                  <div className="w-full">
                    <p className="font-polysans-slim text-white text-base ml-auto w-[60%] text-left pr-[2rem]">
                      <span className="block mb-4">
                        The region is known for its breathtaking mountains,
                        alpine lakes, and diverse wildlife. There are several
                        points of significance you might find enticing.
                      </span>
                      <span className="block mb-4">
                        The resort sits on land historically shared by various
                        tribes, including the Coast Salish and Nuu-chah-nulth,
                        with rich traditions in fishing, hunting, and gathering.
                        The area offers year-round activities like skiing,
                        hiking, and cultural tours, where visitors can learn
                        about the indigenous history of the region.
                      </span>
                      <span className="block mb-4">
                        The Indigenous Peoples' Art and Culture program
                        highlights traditional arts and crafts from native
                        artists.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="absolute z-30 bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {[1, 2, 3, 4].map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  currentSlide === index ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </section>
      </section>
    </div>
  );
};

export default Retreats;
