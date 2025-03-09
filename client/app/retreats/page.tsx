"use client";

import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Retreat } from "./types/Retreat";

const slickSettings = {
  dots: false,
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

const Retreats = () => {
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [error, setError] = useState<string | null>(null);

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
  const [newRetreats, setNewRetreats] = useState(false)
  const years = Array.from({ length: 5 }, (_, i) =>
    (currentDate.getFullYear() - i).toString()
  );

  useEffect(() => {
    const fetchRetreats = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/retreats/getNewRetreats?year=${filterYear}&month=${filterMonth}`
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const { success, data } = await response.json();

        if (success) {
          setRetreats(data.retreats);
          setNewRetreats(!data.isPreviousPeriod)

        } else {
          setError("Failed to fetch retreats data.");
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch retreats.");
      }
    };

    fetchRetreats();
  }, [filterYear, filterMonth]);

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
            <h2 className="text-white text-center uppercase mx-8 md:text-5xl lg:text-6xl mb-8">
              <span className="font-primary text-4xl md:text-7xl xl:text-5xl 2xl:text-7xl">
                Shamanic
              </span>
              <br />
              <span className="font-primary text-5xl font-extrabold md:text-8xl xl:text-6xl 2xl:text-8xl">
                Retreats
              </span>
            </h2>
            <p className="font-primary-slim text-gray-200 text-lg  md:mx-auto lg:leading-relaxed text-center w-full font-secondary">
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

      {/** Retreats section */}
      <section className="pt-[1rem] md:pt-[3rem]  pb-[6rem]">
        <div className="pt-[2rem] flex justify-center">
          <img
            src="/images/retreats/retreats_dancing_icon.png"
            alt="Shamanic Retreats"
            className="w-[200px] md:w-[200px]"
          />
        </div>
        <div className="w-[95%] md:w-[70%] mx-auto">
          <p className="font-satisfy font-light text-5xl md:text-6xl text-center mt-[2rem] text-gray-700">
            Want to try <span className="text-red-800">something new?</span>
          </p>
          <p className="mt-[1rem] text-center font-secondary text-lg text-gray-700">
            Try a Shamanic Retreat, Resort or just a hideaway for peaceful
            relaxation, rejuvenating and wellness. Here are a few we recommend.
            These Native American resorts that offer visitors a chance to
            experience the beauty, culture, and hospitality of indigenous
            communities in the United States. These resorts combine stunning
            natural settings with a rich history, providing immersive cultural
            experiences while also offering modern amenities
          </p>
        </div>
        { }
        {/** Retreats section */}


        <section className="py-24 -mb-[6rem]">

          <div className="container mx-auto px-4">
            <span className="flex justify-center items-center text-3xl font-semibold">
              {newRetreats ? "Our New Retreats" : "Our Previous Retreats"}
            </span>
            {retreats && retreats.length > 0 ? (
              <div className=" mx-auto  mt-4">
                <Slider {...slickSettings}>
                  {retreats.map((retreat, index) => (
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
                              <h3 className="font-primary h-[30px] overflow-hidden text-3xl transform translate-y-[18rem] group-hover:h-full group-hover:translate-y-0 transition-transform duration-500">
                                {retreat.inn}
                              </h3>
                            </div>
                            <div className="overflow-hidden">
                              <p className="font-primary-slim text-xl text-gray-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                {retreat.location}
                              </p>
                            </div>
                          </div>

                          <div className="max-w-md">
                            <p className="font-primary-slim text-sm leading-relaxed opacity-0 transform translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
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
                              <span className="text-sm font-primary-slim opacity-75">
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
              <div className="h-[450px] w-full flex items-center justify-center">
                {/* Centered text container */}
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
    </div>
  );
};

export default Retreats;
