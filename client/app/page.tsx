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
import { Article } from "./articles/page";

const PageContent = () => {
  const searchParams = useSearchParams();
  const [latestMagazine, setLatestMagazine] = useState(null);
  const [magazines, setMagazines] = useState([{ title: "Loading..." }]);
  const [articles, setArticles] = useState<Article[]>([]);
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

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/articles?limit=6`
        );
        const data = await response.json();
        setArticles(data?.articles);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("An unknown error occurred.");
        }
      }
    };

    fetchArticles();
  }, []);

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      month: "long",
      day: "numeric",
    };

    const formatted = new Date(date).toLocaleDateString("en-US", options);
    const [month, day, weekday] = formatted.replace(",", "").split(" ");

    const nth = (d: number): string => {
      if (d > 3 && d < 21) return "th";
      switch (d % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    const dayNum = parseInt(day);
    return `${month} ${dayNum}${nth(dayNum)}, ${weekday}`;
  };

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
          className="object-fit inset-0"
        />
        {/* Content */}
        <div className="container z-10 flex flex-col lg:flex-row justify-between mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[95%] py-8 lg:py-0">
          <div className="flex justify-between w-full lg:w-[70%] items-center lg:items-end mb-12 lg:mb-18">
            <div className="mb-8 lg:mb-[2rem]">
              <h2 className="text-white font-polysans xl:text-[7rem] sm:text-6xl md:text-7xl lg:text-[7rem] font-extrabold">
                <span className="block">The</span>
                <span className="block">Shamanic Path</span>
              </h2>
              <p className="font-polysans text-base sm:text-lg md:text-2xl lg:text-[2.5rem] text-gray-200 mt-4 xl:text-justify leading-relaxed">
                Exploring Ancient Wisdom for Modern Times
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-3 lg:gap-8 lg:mr-12">
            <p className="font-polysans font-medium text-[2.8rem] text-gray-200 text-left">
              <span className="block uppercase mono bg-gray-950 w-fit px-2 rounded-lg">
                Free!
              </span>
              <span className="block">monthly magazine</span>
            </p>
            <Image
              alt="magazine-monthly"
              height={800}
              width={800}
              src="/images/homepage/shamanic_magazine_cover.jpg"
              className="w-[280px] h-[400px] lg:w-[384px] lg:h-[537px] rounded-sm overflow-hidden"
            />
            <Button className="bg-[#F2842D] font-mono uppercase text-lg  py-6 px-6 rounded-xl hover:bg-[#F2842D]/80">
              Read this month's issue
            </Button>
          </div>
        </div>
      </section>
      <div>
        {/** Shamanism */}
        <section className="w-full flex items-center min-h-screen bg-gray-50 py-8 lg:py-[2rem]">
          <div className="flex flex-col lg:flex-row justify-between items-center h-auto  w-[90%] lg:w-[80%] mx-auto gap-8 lg:gap-0">
            <div className="flex flex-col items-start flex-1 lg:pr-[8rem]">
              <h2 className="xl:text-4xl lg:text-3xl font-polysans mb-4 text-gray-800 leading-tight lg:leading-[3.5rem]">
                <span className="font-light">
                  We are proud to present{" "}
                  <span className="font-medium">The Shamanic Path</span>
                </span>
              </h2>

              <div className="flex flex-col sm:flex-row items-start mb-[1rem] mt-[2rem] gap-4 sm:gap-8">
                <span className="flex items-center font-medium text-base lg:text-lg tracking-[-0.25px]">
                  <GoBook size={18} />
                  <span className="font-inter text-md pl-2">
                    Monthly Magazine
                  </span>
                </span>
                <span className="flex items-center font-medium text-base lg:text-lg tracking-[-0.25px]">
                  <CiBookmarkCheck size={18} />
                  <span className="font-inter text-md pl-2">
                    Always Accessible
                  </span>
                </span>
                <span className="flex items-center font-medium text-base lg:text-lg tracking-[-0.25px]">
                  <AiOutlineSound />
                  <span className="font-inter text-md pl-2">
                    Completely{" "}
                    <span className="bg-gray-900 text-gray-200 font-mono px-2 py-1 rounded-xl">
                      FREE!
                    </span>
                  </span>
                </span>
              </div>

              <p className="text-base lg:text-lg my-[1rem] font-inter tracking-[-0.25px] text-gray-500">
                This is founded by renowned yogi and spiritual teacher,{" "}
                <span className="font-satisfy text-2xl">
                  Yogi Maharaj & Shaman{" "}
                </span>
                who also serves as the Editor. Our publication is dedicated to
                exploring the transformative and sacred practices of shamanism
                from around the world. Each month, we offer a deep dive into the
                mystical realms of healing, self-discovery, and spiritual
                awakening.
              </p>

              <p className="text-base lg:text-lg my-[1rem] text-gray-500 tracking-[-0.25px]">
                At{" "}
                <span className="font-satisfy font-light text-2xl">
                  The Shamanic Path
                </span>
                , we aim to bridge the gap between ancient traditions and modern
                seekers. Through insightful articles, expert interviews, and
                inspiring personal stories, we bring you knowledge and practices
                that reconnect us with nature, spirit, and our own true selves.
                Whether you’re an experienced practitioner or just beginning
                your journey into shamanism, our content is designed to guide,
                inspire, and awaken.
              </p>

              <div className="mb-6">
                <p className="text-base lg:text-lg my-[1rem] text-gray-500 tracking-[-0.25px]">
                  <span className="font-light font-satisfy text-2xl">
                    Don’t miss a single issue!
                  </span>{" "}
                  Subscribe now and be the first to receive The Shamanic Path in
                  your inbox each month. Stay connected with a community that
                  celebrates the spirit of the earth and the magic within.
                </p>
                <Button className="font-mono uppercase rounded-lg text-lg mt-2 bg-[#F2842D] hover:bg-[#F2842D]">
                  {/** todo: open stickynewsletter */}
                  Subscribe now for free
                </Button>
              </div>
            </div>

            <div className="flex justify-end w-full lg:w-[30vw] h-[65vh] relative bg-red-300 rounded-lg overflow-hidden">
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
          </div>
        </section>
        {/** Articles Content */}
        <section className="grid grid-cols-1 lg:grid-cols-[70%_30%] w-[90%] lg:w-[80%] mx-auto my-[5rem] lg:my-[10rem] gap-8 lg:gap-0">
          {/** Left column */}
          {articles && articles.length === 6 && (
            <>
              {/* Left Column */}
              <div className="flex flex-col lg:pr-[8rem]">
                {articles.slice(0, 2).map((article, index) => (
                  <div
                    className="flex flex-col sm:flex-row items-start mb-8"
                    key={index}
                  >
                    <div className="flex-shrink-0 w-[200px] h-[200px] overflow-hidden rounded-md">
                      <Image
                        width={200}
                        height={200}
                        src={article?.backgroundImageUrl}
                        alt={article?.heading}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="mt-4 sm:mt-0 sm:ml-4 flex-1">
                      <h3 className="text-xl lg:text-2xl font-polysans font-medium mb-4">
                        {article?.heading}
                      </h3>
                      <p className="flex items-center text-xs text-gray-500 font-polysans mb-4">
                        <span className="block pr-2">{article?.author}</span>
                        <span className="block pr-2">
                          <FaCircle size={4} />
                        </span>
                        <span className="block">
                          {formatDate(new Date(article?.createdAt))}
                        </span>
                      </p>
                      <p className="text-sm lg:text-base font-inter text-gray-600">
                        {article?.content.length > 0 &&
                          article?.content[0].visibleFields.paragraph &&
                          article?.content[0].paragraph?.slice(0, 320)}
                        ...more
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Right Column */}
              <div className="flex flex-col justify-start items-center">
                {articles.slice(2, 6).map((article, index) => (
                  <div key={index} className="w-full">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-[100px] h-[80px] overflow-hidden rounded-md">
                        <Image
                          width={100}
                          height={80}
                          src={article?.backgroundImageUrl}
                          alt={article?.heading}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="flex items-center text-xs text-gray-500 font-polysans">
                          <span className="block pr-2">{article?.author}</span>
                          <span className="block pr-2">
                            <FaCircle size={4} />
                          </span>
                          <span className="block">
                            {formatDate(new Date(article?.createdAt))}
                          </span>
                        </p>
                        <h3 className="text-base lg:text-lg font-polysans font-medium mt-2 text-gray-700 tracking-tight">
                          {article?.heading}
                        </h3>
                      </div>
                    </div>
                    <hr className="h-[1px] bg-gray-200 w-full my-[1.5rem]" />
                  </div>
                ))}
              </div>
            </>
          )}

          {articles && articles.length !== 6 && (
            <>
              <div className="flex flex-col lg:pr-[8rem]">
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
                      className="w-full sm:w-[50%] h-[200px] object-cover rounded-md"
                    />
                    <div className="mt-4 sm:mt-0 sm:ml-4">
                      <h3 className="text-xl lg:text-2xl font-polysans font-medium mb-4">
                        Honoring the Forgotten Spirits
                      </h3>
                      <p className="flex items-center text-xs text-gray-500 font-polysans mb-4">
                        <span className="block pr-2">Rajesh Basnet</span>
                        <span className="block pr-2">
                          <FaCircle size={4} />
                        </span>
                        <span className="block">September 8th, Sunday</span>
                      </p>
                      <p className="text-sm lg:text-base font-inter text-gray-600">
                        Navigating the flow of spiritual energies can be
                        challenging. While seeking harmony, one may encounter
                        moments of discomfort and contemplation. Yet, every
                        journey holds the potential for growth and renewed
                        clarity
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
                        className="w-[40%] h-[100px] object-cover rounded-md"
                      />
                      <div className="ml-4">
                        <p className="flex items-center text-xs text-gray-500 font-polysans">
                          <span className="block pr-2">Rajesh Basnet</span>
                          <span className="block pr-2">
                            <FaCircle size={4} />
                          </span>
                          <span className="block">September 8th, Sunday</span>
                        </p>
                        <h3 className="text-base lg:text-lg font-polysans font-medium mt-2 text-gray-700 tracking-tight">
                          Believing in Sacred Guidance and Support
                        </h3>
                      </div>
                    </div>
                    <hr className="h-[1px] bg-gray-200 w-full my-[1.5rem]" />
                  </div>
                ))}
              </div>
            </>
          )}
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
