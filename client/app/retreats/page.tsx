"use client";

import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Retreat } from "./types/Retreat";
import GifLoader from "@/components/ui/loader"; // Import the GifLoader component

const Retreats = () => {
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true); // Add loading state
  const sliderRef = useRef(null);

  const months = [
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

  const currentDate = new Date();
  const filterYear = currentDate.getFullYear();
  const filterMonth = currentDate.toLocaleString("default", { month: "long" });
  const years = Array.from({ length: 5 }, (_, i) =>
    (currentDate.getFullYear() - i).toString()
  );

  // Settings for the carousel
  const slickSettings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    beforeChange: (_, next) => setCurrentSlide(next),
    arrows: false,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  // Navigation handlers
  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  useEffect(() => {
    const fetchRetreats = async () => {
      setIsLoading(true); // Start loading
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/retreats/byMonthandYear?year=${filterYear}&month=${filterMonth}`
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const { success, data } = await response.json();

        if (success) {
          setRetreats(data);
          console.log(data);
        } else {
          setError("Failed to fetch retreats data.");
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch retreats.");
      } finally {
        // Add a small delay to ensure smooth transition
        setTimeout(() => {
          setIsLoading(false); // End loading
        }, 800);
      }
    };

    fetchRetreats();
  }, [filterYear, filterMonth]);

  // If loading, show the full-page loader
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        <GifLoader
          width={300}
          height={300}
          text="Loading shamanic retreats..."
        />
      </div>
    );
  }

  return (
    <div className="shamanic-retreats-container w-full">
      {/* Hero Section */}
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
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 to-black"></div>
        </div>

        {/* Content */}
        <div className="z-10 md:mx-auto px-4">
          <div className="absolute left-[50%] translate-x-[-50%] w-[95%] 2xl:bottom-[15%] max-2xl:bottom-[15%] sm:w-[90%] lg:w-[70%]">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white text-center uppercase mx-8 md:text-5xl lg:text-6xl mb-8"
            >
              <span className="font-primary text-4xl md:text-7xl xl:text-5xl 2xl:text-7xl">
                Shamanic
              </span>
              <br />
              <span className="font-primary text-5xl font-extrabold md:text-8xl xl:text-6xl 2xl:text-8xl">
                Retreats
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-primary-slim text-gray-200 text-lg md:mx-auto lg:leading-relaxed text-center w-full font-secondary"
            >
              In the heart of the modern Americas lies a world of unspoilt
              ancient wisdom, waiting to be rediscovered. While the bustling
              cities and fast-paced lifestyle often steal the spotlight, there
              exists a quieter, more spiritual side to this diverse land – one
              rooted in shamanic traditions and healing practices. Across the
              USA and the Americas, you will find serene retreats offering not
              only a chance to unwind but a unique opportunity to reconnect with
              your spirit, nature, and a timeless wisdom passed down through
              generations.
            </motion.p>
          </div>
        </div>
      </section>

      {/** Retreats section */}
      <section className="pt-[1rem] md:pt-[3rem] pb-[6rem]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-[2rem] flex justify-center"
        >
          <img
            src="/images/retreats/retreats_dancing_icon.png"
            alt="Shamanic Retreats"
            className="w-[200px] md:w-[200px]"
          />
        </motion.div>
        <div className="w-[95%] md:w-[70%] mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-satisfy font-light text-5xl md:text-6xl text-center mt-[2rem] text-gray-700"
          >
            Want to try <span className="text-red-800">something new?</span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-[1rem] text-center font-secondary text-lg text-gray-700"
          >
            Try a Shamanic Retreat, Resort or just a hideaway for peaceful
            relaxation, rejuvenating and wellness. Here are a few we recommend.
            These Native American resorts that offer visitors a chance to
            experience the beauty, culture, and hospitality of indigenous
            communities in the United States. These resorts combine stunning
            natural settings with a rich history, providing immersive cultural
            experiences while also offering modern amenities
          </motion.p>
        </div>

        {/** Retreats carousel section */}
        <section className="py-24 -mb-[6rem] mt-4 relative">
          <div className="container mx-auto px-12 lg:px-16 xl:px-20">
            {retreats && retreats.length > 0 ? (
              <div
                className="mx-auto relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Hover-triggered navigation arrows */}
                <AnimatePresence>
                  {isHovered && (
                    <>
                      <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        onClick={handlePrev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 border border-gray-200"
                        style={{ left: "-20px" }}
                      >
                        <ChevronLeft className="w-6 h-6 text-red-800" />
                      </motion.button>
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 border border-gray-200"
                        style={{ right: "-20px" }}
                      >
                        <ChevronRight className="w-6 h-6 text-red-800" />
                      </motion.button>
                    </>
                  )}
                </AnimatePresence>

                <Slider
                  {...slickSettings}
                  ref={sliderRef}
                  className="retreat-slider"
                >
                  {retreats.map((retreat, index) => (
                    <motion.div
                      key={index}
                      className="px-2 md:px-3 lg:px-4 group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="relative h-[400px] sm:h-[420px] md:h-[450px] overflow-hidden">
                        {/* Background image with zoom effect */}
                        <div
                          className="absolute inset-0 w-full h-full bg-cover bg-center transform transition-transform duration-700 group-hover:scale-110"
                          style={{
                            backgroundImage: `url('${retreat.imgUrl}')`,
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                        </div>

                        <div className="relative h-full flex flex-col justify-between p-4 sm:p-6 md:p-8 text-white">
                          {/* Title with animation */}
                          <div className="space-y-4">
                            <div className="">
                              <h3 className="font-primary h-[30px] overflow-hidden text-2xl sm:text-3xl transform translate-y-[18rem] group-hover:h-full group-hover:translate-y-0 transition-transform duration-500">
                                {retreat.inn}
                              </h3>
                            </div>
                            {/* Location text with animation */}
                            <div className="overflow-hidden">
                              <p className="font-primary-slim text-lg text-gray-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                {retreat.location}
                              </p>
                            </div>
                          </div>

                          {/* Description text with animation */}
                          <div className="max-w-md">
                            <p className="font-primary-slim text-sm leading-relaxed opacity-0 transform translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                              {retreat.topPara[0]}
                            </p>
                          </div>

                          {/* Bottom section with divider line animation */}
                          <div className="space-y-4">
                            <div className="h-[1px] w-0 bg-white group-hover:w-full transition-all duration-700"></div>
                            <div className="flex items-center justify-between">
                              <a
                                href={retreat.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm uppercase tracking-wider hover:text-gray-300 transition-colors duration-300"
                              >
                                Visit Website
                              </a>
                              <span className="text-sm font-primary-slim opacity-75">
                                {retreat.number}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </Slider>
              </div>
            ) : (
              <div className="h-[450px] w-full flex items-center justify-center">
                <div className="relative h-full w-full flex items-center justify-center">
                  <p className="text-center text-gray-600 font-primary text-xl md:text-2xl lg:text-3xl px-4">
                    Our next series of transformative shamanic retreats is
                    currently being planned.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </section>

      {/* Custom CSS for slick carousel */}
      <style jsx global>{`
        .retreat-slider .slick-track {
          display: flex !important;
          align-items: stretch;
          gap: 1rem;
        }

        .retreat-slider .slick-slide {
          height: inherit;
        }

        .retreat-slider .slick-slide > div {
          height: 100%;
        }
      `}</style>
    </div>
  );
};

export default Retreats;
