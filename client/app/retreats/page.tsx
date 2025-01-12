"use client";

import { ChevronDown } from "lucide-react";
import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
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
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [previousRetreats, setPreviousRetreats] = useState<Retreat[]>([]);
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
  useEffect(() => {
    const fetchRetreats = async () => {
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
        } else {
          setError("Failed to fetch retreats data.");
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch retreats.");
      }
    };

    fetchRetreats();
  }, [filterYear, filterMonth]);

  const slickSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    responsive: [
      {
        breakpoint: 1024,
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

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % retreats.length);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, [retreats.length]);

  useEffect(() => {
    const fetchPreviousRetreats = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/retreats/previousRetreats`
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const { success, data } = await response.json();

        if (success) {
          setPreviousRetreats(data);
        }
      } catch (err: any) {
        console.error("Failed to fetch previous retreats:", err);
      }
    };

    fetchPreviousRetreats();
  }, []);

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
          </div>
        </div>
      </section>

      {/* Retreats Section */}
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
          {/* Handle Loading and Error States */}
          {error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : retreats.length === 0 ? (
            <p className="text-center text-gray-700">Loading retreats...</p>
          ) : (
            <div
              className="absolute flex h-full w-full transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {retreats &&
                retreats.length > 0 &&
                retreats.map((retreat, index) => {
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
                      <div
                        className="absolute inset-0 w-full h-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url('${imgUrl}')`,
                        }}
                      ></div>
                      <div className="absolute inset-0 w-full h-full bg-gray-900/60"></div>
                      <div className="relative z-10 h-full flex flex-col justify-evenly">
                        <div className="w-full">
                          <p className="font-polysans-slim text-white text-base ml-auto w-[60%] text-left pr-[2rem]">
                            {topPara.map((para, index) => (
                              <React.Fragment key={index}>
                                <span className="block mb-4">{para}</span>
                              </React.Fragment>
                            ))}
                          </p>
                        </div>

                        <div className="w-full">
                          <div className="flex items-center justify-between md:w-[60%] bg-[#F4B582] px-[2rem] py-[2rem]">
                            <p className="font-polysans-median text-base text-gray-900">
                              <span>{inn}</span>
                              <br />
                              <span>{location}</span>
                            </p>
                            <p className="font-polysans-slim text-lg w-[60%] text-right">
                              <a
                                href={website}
                                className="text-blue-900 underline"
                                target="_blank"
                                rel="noopener noreferrer"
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
          )}
        </section>
        <section className=" py-24 bg-gray-100 -mb-[6rem] mt-4">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-polysans mb-12 text-center uppercase tracking-wider">
              Previous Retreats
            </h2>

            {previousRetreats.length > 0 ? (
              <div className="max-w-7xl mx-auto">
                <Slider {...slickSettings}>
                  {previousRetreats.map((retreat, index) => (
                    <div key={index} className="px-4 group">
                      <div className="relative h-[450px] overflow-hidden">
                        <div
                          className="absolute inset-0 w-full h-full bg-cover bg-center transform transition-transform duration-700 group-hover:scale-110"
                          style={{
                            backgroundImage: `url('${retreat.imgUrl}')`,
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                        </div>

                        <div className="relative h-full flex flex-col justify-between p-8 text-white">
                          <div className="space-y-4">
                            <div className="">
                              <h3 className="font-polysans-median h-[30px] overflow-hidden text-3xl transform translate-y-[18rem] group-hover:h-full group-hover:translate-y-0 transition-transform duration-500">
                                {retreat.inn}
                              </h3>
                            </div>
                            <div className="overflow-hidden">
                              <p className="font-polysans-slim text-xl text-gray-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                {retreat.location}
                              </p>
                            </div>
                          </div>

                          <div className="max-w-md">
                            <p className="font-polysans-slim text-sm leading-relaxed opacity-0 transform translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                              {retreat.topPara[0]}
                            </p>
                          </div>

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
                              <span className="text-sm font-polysans-slim opacity-75">
                                {retreat.number}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            ) : (
              <p className="text-center text-gray-500 font-polysans-slim">
                There is no previous retreat.
              </p>
            )}
          </div>
        </section>
      </section>
    </div>
  );
};

export default Retreats;
