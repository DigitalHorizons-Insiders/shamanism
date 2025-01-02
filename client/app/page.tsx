"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation"; // Use useSearchParams from next/navigation
import { Toaster, toast } from "sonner";
import Image from "next/image";
import { FaCircle, FaLongArrowAltRight } from "react-icons/fa";
import { GoBook } from "react-icons/go";
import { CiBookmarkCheck } from "react-icons/ci";
import { AiOutlineSound } from "react-icons/ai";
import ZodiacSign from "@/components/astrology/zodiacSign";
import { Button } from "@/components/ui/button";

// Init

const PageContent = () => {
  const searchParams = useSearchParams();
  const [latestMagazine, setLatestMagazine] = useState(null);
  const [magazines, setMagazines] = useState([{ title: "Loading..." }]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/all`
        );
        const data = await response.json();
        setMagazines(data);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("An unknown error occurred.");
        }
      }
    };

    fetchMagazines();
  }, []);

  useEffect(() => {
    const fetchLatestMagazine = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/latest`
        );
        if (!response.ok) throw new Error("Failed to fetch magazine");
        const data = await response.json();
        setLatestMagazine(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
          console.error("Error fetching latest magazine:", error);
        } else {
          toast.error("An unknown error occurred.");
        }
      }
    };

    fetchLatestMagazine();
  }, []);

  useEffect(() => {
    const unsubscribeEmail = async (email: string) => {
      try {
        toast.loading("Unsubscribing...");
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/subscribers/unsubscribe`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
          }
        );
        if (!response.ok) throw new Error("Failed to unsubscribe");
        toast.dismiss();
        toast.success(
          "You have successfully unsubscribed from our newsletter."
        );
      } catch (error) {
        toast.dismiss();
        if (error instanceof Error) {
          toast.error(
            `An error occurred while unsubscribing: ${error.message}`
          );
        } else {
          toast.error("An unknown error occurred.");
        }
      }
    };

    const unsubscribe = searchParams.get("unsubscribe");
    console.log("Unsubscribe query:", unsubscribe);
    if (unsubscribe && typeof unsubscribe === "string") {
      unsubscribeEmail(unsubscribe);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      <Toaster
        expand={false}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />
      {/** Hero image */}
      
<section className="relative w-full min-h-screen flex justify-center">
  <Image
    src="/images/homepage/shamanism.jpg"
    alt="hero"
    fill
    className="object-cover inset-0"
  />
  {/* Content */}
  <div className="container z-10 flex flex-col lg:flex-row justify-between mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[95%] pt-20 pb-8 py-8 sm:py-16 md:py-20 xl:pt-0 2xl:pt-0 xl:pb-0 2xl:pb-0 lg:py-0">
    {/* Left side - Title area */}
    <div className="flex justify-between w-full lg:w-[70%] items-center lg:items-end mb-6 sm:mb-8 xl:mb-12 lg:mb-18 xl:ml-[-1.5rem]">
      <div className="mb-4 sm:mb-6 lg:mb-[1rem] xl:mb-[1rem] 2xl:mb-[2rem] ">
        <h2 className="text-white font-polysans text-5xl text-center sm:text-left sm:text-6xl md:text-7xl lg:text-[4.48rem] xl:text-[5.3rem] 2xl:text-[7rem] font-extrabold">
          <span className="block">The</span>
          <span className="block mt-2 sm:mt-0">Shamanic Path</span>
        </h2>
        <p className="hidden sm:block font-polysans text-base sm:text-lg md:text-2xl lg:text-[1.6rem] xl:text-[1.9rem] 2xl:text-[2.5rem] text-gray-200 2xl:mt-4 xl:text-justify leading-relaxed">
          Exploring Ancient Wisdom for Modern Times
        </p>
      </div>
    </div>

    {/* Right side - Magazine cover and button */}
    <div className="flex flex-col justify-center items-center gap-4 sm:gap-5 xl:gap-5 2xl:gap-10 lg:mr-12">
      <Image
        alt="magazine-monthly"
        height={800}
        width={800}
        src="/images/homepage/shamanic_magazine_cover.jpg"
        className="w-[240px] h-[342px] sm:w-[260px] sm:h-[371px] md:w-[280px] md:h-[400px] lg:w-[280px] lg:h-[400px] xl:w-[240px] xl:h-[360px] 2xl:w-[384px] 2xl:h-[537px] rounded-sm overflow-hidden"
      />
      <Button className="bg-[#F2842D] font-mono uppercase text-sm py-3 px-4 rounded-md sm:text-base sm:py-4 sm:px-5 xl:text-xs xl:py-4 xl:px-4 xl:rounded-lg 2xl:text-lg 2xl:py-6 2xl:px-6 2xl:rounded-xl hover:bg-[#F2842D]/80">
        Read this month's issue
      </Button>
    </div>
  </div>
</section>
      <div>




        {/** Shamanism */}
        <section className="w-full flex items-center  min-h-[85vh] sm:min-h-screen bg-gray-50 py-8 lg:py-[2rem]">
          <div className="flex flex-col lg:flex-row justify-between items-center h-auto  w-[95%]  sm:w-[90%] xl:w-[88%] 2xl:w-[80%] mx-auto gap-4 sm:gap-8  lg:gap-0">
            <div className="flex flex-col items-start flex-1 xl:pr-[5.5rem] 2xl:pr-[8rem]">
              
            <h2 className="font-polysans w-full">
  {/* Mobile Title */}
  <div className="block sm:hidden">
    <span className="text-[38px] font-light block leading-tight">We are proud to</span>
    <span className="text-[38px] font-light block leading-tight">present</span>
    <span className="text-[44px] font-medium block leading-tight">The</span>
    <span className="text-[44px] font-medium block leading-tight">Shamanic Path</span>
  </div>
  
  {/* Desktop Title */}
  <span className="hidden sm:block text-[36px] leading-[1.2] lg:text-2xl xl:text-[1.7rem] 2xl:text-4xl xl:leading-[4rem] 2xl:leading-[3.5rem]">
    <span className="font-light">
      We are proud to present{" "}
      <span className="font-medium">The Shamanic Path</span>
    </span>
  </span>
</h2>
              <div className="flex flex-col gap-3 sm:flex-row items-start mb-6 sm:mb-8 xl:mb-[0.5rem]  2xl:mb-[1rem]  mt-4 sm:mt-6 xl:mt-[0.5rem]  2xl:mt-[2rem] xl:gap-3 2xl:gap-4 sm:gap-8">
                <span className=" hidden sm:flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-lg lg:tracking-[-0.15px] xl:tracking-[-0.2px]  2xl:tracking-[-0.25px]">
                  <GoBook size={18} />
                  <span className="font-inter text-md pl-2">
                    Monthly Magazine
                  </span>
                </span>
                <span className=" hidden sm:flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-lg lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                  <CiBookmarkCheck size={18} />
                  <span className="font-inter text-md pl-2">
                    Always Accessible
                  </span>
                </span>
                <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm  lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:text-lg 2xl:tracking-[-0.25px]">
                  <AiOutlineSound />
                  <span className="font-inter text-md pl-2">
                    Completely{" "}
                    <span className="bg-gray-900 text-gray-200 font-mono px-2 py-1 rounded-xl">
                      FREE!
                    </span>
                  </span>
                </span>
              </div>


              {/* 4 paragraphsection hidden for mobile */}

              <div className=" hidden sm:flex flex-col justify-start items-start">


              <p className=" text-sm lg:text-base xl:text-sm 2xl:text-lg xl:my-[0.5rem] 2xl:my-[1rem] font-inter lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px] text-gray-500">
  This is founded by renowned yogi and spiritual teacher,{" "}
  <span className="font-inter font-bold">Yogi Maharaj</span>, who also serves as the Editor. Our publication is dedicated to exploring the transformative and sacred practices of shamanism from around the world. Each month, we offer a deep dive into the mystical realms of healing, self-discovery, and spiritual awakening.
</p>


              <p className="text-sm lg:text-base xl:text-sm  2xl:text-lg xl:my-[0.5rem]  2xl:my-[1rem] text-gray-500">
                At The Shamanic Path, we aim to bridge the gap between ancient
                traditions and modern seekers. Through insightful articles,
                expert interviews, and inspiring personal stories, we bring you
                knowledge and practices that reconnect us with nature, spirit,
                and our own true selves. Whether you’re an experienced
                practitioner or just beginning your journey into shamanism, our
                content is designed to guide, inspire, and awaken.
              </p>

              <div className="w-full sm:w-auto mt-8 sm:mt-0 flex flex-col items-center sm:items-start">
              <p className="text-sm leading-relaxed sm:leading-normal lg:text-base xl:text-sm 2xl:text-lg mb-4 text-center sm:text-left font-inter lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px] text-gray-500">
                  <span className="font-extrabold">
                    Don’t miss a single issue!
                  </span>{" "}
                  Subscribe now and be the first to receive The Shamanic Path in
                  your inbox each month. Stay connected with a community that
                  celebrates the spirit of the earth and the magic within.
                </p>

                </div>
                <Button
                  className="font-mono uppercase lg:rounded-md xl:rounded-md xl:py-[0.15rem] xl:px-3 2xl:rounded-lg lg:text-base xl:text-sm 2xl:text-lg  xl-mt-1 2xl:mt-2 bg-[#F2842D] hover:bg-[#F2842D]"
                  onClick={() => {
                    const newsletterSection = document.getElementById(
                      "newsletter-subscription"
                    );
                    if (newsletterSection) {
                      newsletterSection.scrollIntoView({
                        behavior: "smooth",
                        block: "center", // This will center the newsletter section in the viewport
                      });
                      // Optional: Focus on the input field
                      const inputField =
                        newsletterSection.querySelector("input");
                      if (inputField) {
                        inputField.focus();
                      }
                    }
                  }}
                >
                  Subscribe Today
                </Button>
              </div>
            </div>
            

            <div className=" w-full sm:w-auto sm:flex justify-end  xl:w-[30vw] 2xl:w-[30vw] h-[300px]  sm:h-[65vh] xl:h-[72vh]  relative bg-red-300 rounded-lg overflow-hidden  mt-6 sm:mt-0">
              <Image
                fill
                src="/images/homepage/homepage_ancient_wisdom.jpg"
                alt="Shamanic Wisdom"
                className="object-cover"
                priority
              />
              <div className="absolute bg-gradient-to-b from-gray-100/0 to-gray-900/100 w-full h-full"></div>
              <div className="absolute bottom-5 left-5 text-gray-50">
                <p className="font-inter text-xl lg:text-2xl font-bold text-gray-200">
                  Sacred Earth
                </p>
                <p className="font-inter text-sm text-gray-200">
                  Connecting with nature's rhythms and celebrating Earth's
                  awakening
                </p>
              </div>


             
            </div>

            {/* Mobile subscription section */}
<div className="block sm:hidden w-full mt-8">
  <p className="text-sm leading-relaxed text-center px-4 text-gray-500 mb-4">
    <span className="font-extrabold">Don't miss a single issue!</span>{" "}
    Subscribe now and be the first to receive The Shamanic Path in your inbox each month.
  </p>
  <div className="flex justify-center">
    <Button 
      className="font-mono uppercase bg-[#F2842D] hover:bg-[#F2842D]/80 text-sm py-3 px-6 rounded-md"
      onClick={() => {
        const newsletterSection = document.getElementById("newsletter-subscription");
        if (newsletterSection) {
          newsletterSection.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          const inputField = newsletterSection.querySelector("input");
          if (inputField) {
            inputField.focus();
          }
        }
      }}
    >
      Subscribe Today
    </Button>
  </div>
</div>
          </div>
        </section>
        {/** Articles Content */}
        <section className="grid grid-cols-1 lg:grid-cols-[70%_30%] w-[90%] 2xl:w-[80%] xl:w-[88%] mx-auto   2xl:mx-auto my-[5rem] xl:my-[5rem] 2xl:my-[10rem] gap-8 lg:gap-0">
          {/** Left column */}
          <div className="flex flex-col 2xl:pr-[8rem]">
            {[1, 2].map((_, index) => (
              <div
                className="flex flex-col sm:flex-row items-start mb-8"
                key={index}
              >
                <Image
                  width={200}
                  height={200}
                  src="/images/homepage/homepage_1.jpg"
                  alt="Shamanic Wisdom"
                  className="w-full sm:w-[50%] xl:w-[40%] xl:h-[75%] h-[200px] object-cover rounded-md"
                />
                <div className="mt-4 sm:mt-0 sm:ml-4">
                  <h3 className="text-xl xl:text-xl 2xl:text-2xl font-polysans font-medium xl:mb-2 2xl:mb-4">
                    Honoring the Forgotten Spirits
                  </h3>
                  <p className="flex items-center text-xs xl:text-[10px] 2xl:text-xs text-gray-500 font-polysans xl:mb-2 2xl:mb-4">
                    <span className="block pr-2">Rajesh Basnet</span>
                    <span className="block pr-2">
                      <FaCircle size={4} />
                    </span>
                    <span className="block">September 8th, Sunday</span>
                  </p>
                  <p className="text-sm xl:w-[90%] 2xl:w-auto lg:text-sm xl:text-xs 2xl:text-base font-inter text-gray-600">
                    Navigating the flow of spiritual energies can be
                    challenging. While seeking harmony, one may encounter
                    moments of discomfort and contemplation. Yet, every journey
                    holds the potential for growth and renewed clarity
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/** Right column */}
          <div className="flex flex-col justify-start items-center">
            {[1, 2, 3, 4].map((_, index) => (
              <div key={index} className="w-full">
                <div className="flex items-center">
                  <Image
                    width={400}
                    height={400}
                    src="/images/homepage/homepage_1.jpg"
                    alt="Shamanic Wisdom"
                    className="w-[40%] xl:w-[30%] xl:h-[75px] h-[100px]  object-cover rounded-md"
                  />
                  <div className="ml-4">
                    <p className="flex items-center text-xs xl:text-[10px] 2xl:text-xs text-gray-500 font-polysans">
                      <span className="block pr-2">Rajesh Basnet</span>
                      <span className="block pr-2">
                        <FaCircle size={4} />
                      </span>
                      <span className="block">September 8th, Sunday</span>
                    </p>
                    <h3 className="text-base xl:text-sm 2xl:text-lg font-polysans font-medium mt-2 xl:mt-1 2xl:mt-2 text-gray-700 tracking-tight">
                      Believing in Sacred Guidance and Support
                    </h3>
                  </div>
                </div>
                <hr className="h-[1px] bg-gray-200 w-full my-[1.5rem] xl:my-[1rem] 2xl:my-[1.5rem]" />
              </div>
            ))}
          </div>
        </section>
        {/** Astrology Component */}
        <ZodiacSign />
      </div>
    </div>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageContent />
    </Suspense>
  );
};

export default Page;
