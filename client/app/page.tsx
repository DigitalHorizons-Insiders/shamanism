"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Toaster, toast } from "sonner";
import Image from "next/image";
import { FaCircle, FaLongArrowAltRight } from "react-icons/fa";
import { GoBook } from "react-icons/go";
import { CiBookmarkCheck } from "react-icons/ci";
import { AiOutlineSound } from "react-icons/ai";
import ZodiacSign from "@/components/astrology/zodiacSign";

import Books from "@/components/book/Books";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import StickerBadge from "./StickerBadge";

interface Magazine {
  _id: string;
  category: string;
  coverImage: string;
  createdAt: string;
  description: string;
  filePath: string;
  isActive: boolean;
  price: number;
  publishDate: string;
  title: string;
  updatedAt: string;
}

interface Article {
  _id: string;
  backgroundImageUrl: string;
  heading: string;
  subHeading?: string;
  author?: string;
  authorInfo?: string;
  authorBookImgUrl?: string;
  htmlContent?: string;
  content?: string;
  category?: string;
  month?: number;
  year?: number;
  createdAt: string;
  updatedAt: string;
  views: number;
}

// Helper function to convert numeric month to name
const getMonthName = (monthNumber) => {
  if (!monthNumber || monthNumber < 1 || monthNumber > 12) return "Unknown";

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

  return months[monthNumber - 1];
};

// Updated to display "Month Issue, Year" format
const getIssueDisplay = (article) => {
  // Default fallback
  let displayText = "Latest Issue";

  // Check if month is available
  if (article.month) {
    displayText = `${getMonthName(article.month)} Issue`;

    // Add year if available with comma separator
    if (article.year) {
      displayText += `, ${article.year}`;
    }
  }
  // Fallback to extracting from createdAt if it exists
  else if (article.createdAt) {
    try {
      const date = new Date(article.createdAt);
      const month = date.getMonth() + 1; // JavaScript months are 0-indexed
      const year = date.getFullYear();

      return `${getMonthName(month)} Issue, ${year}`;
    } catch (error) {
      console.error("Error parsing createdAt date:", error);
    }
  }

  return displayText;
};

const PageContent = () => {
  const router = useRouter();

  const searchParams = useSearchParams();
  const [latestMagazine, setLatestMagazine] = useState<Magazine | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [magazineLoading, setMagazineLoading] = useState(true);
  const [articlesLoaded, setArticlesLoaded] = useState(false);

  useEffect(() => {
    const fetchLatestMagazine = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/magazine/latest`
        );
        // 404 means no magazine has been published yet, which is not an error
        if (response.status === 404) return;
        if (!response.ok) throw new Error("Failed to fetch latest magazine");
        const data = await response.json();
        setLatestMagazine(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
          console.error("Error fetching latest magazine:", error);
        } else {
          toast.error("An unknown error occurred.");
        }
      } finally {
        setMagazineLoading(false);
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

        if (!response.ok) {
          console.error("Response not OK:", response.status);
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Received data:", data);

        // Check if data has the articles property
        if (data && data.articles) {
          // Log first article to verify month and year data
          if (data.articles.length > 0) {
            console.log("First article sample:", {
              month: data.articles[0].month,
              year: data.articles[0].year,
              createdAt: data.articles[0].createdAt,
            });
          }
          setArticles(data.articles);
          setArticlesLoaded(true);
        } else {
          console.error("Invalid data format:", data);
          toast.error("Error loading articles");
        }
      } catch (error) {
        console.error("Error fetching articles:", error);
        toast.error(
          error instanceof Error ? error.message : "An unknown error occurred"
        );
      }
    };

    fetchArticles();
  }, []);

  const handleRead = (magazineFilePath: string | undefined) => {
    if (!magazineFilePath) return;
    const flipBookRoute = btoa(magazineFilePath);
    router.push("/magazine?route=" + flipBookRoute);
  };

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden ">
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
        {/* Dark overlay */}
        <div className="absolute inset-0 3xl:bg-black/30 max-lg:bg-black/50" />

        {/** Content */}
        <div className="container z-10 flex 2xl:flex-row max-xl:flex-col justify-between max-xl:justify-center mx-auto px-4 sm:px-6 lg:px-8 2xl:max-w-[95%] xl:max-w-[100%] py-8 lg:py-0">
          {/* Left title */}
          <div className="flex justify-between max-xl:hidden w-full items-center lg:items-end mb-12 lg:mb-4 lg:mt-12">
            <div className="mb-8 lg:mb-[1rem] xl:mb-[1rem] 2xl:mb-[2rem]">
              <h2 className="text-white font-primary 2xl:text-[6rem] sm:text-6xl md:text-7xl lg:text-[4.48rem] xl:text-[5.3rem] font-extrabold">
                <span className="block">The</span>
                <span className="block">Shamanic Path</span>
              </h2>
              <p className="font-primary text-base sm:text-lg md:text-2xl lg:text-[1.6rem] xl:text-[1.9rem] 2xl:text-[2.1rem] text-gray-200 2xl:mt-4 xl:text-justify leading-relaxed">
                Exploring Ancient Wisdom for Modern Times
              </p>
            </div>
          </div>

          {/* Right content */}
          <div className="flex flex-col max-lg:justify-start lg:justify-center 2xl:items-end max-xl:items-center items-end gap-3 lg:gap-8 lg:mr-12 xl:mr-6 2xl:mr-12 cursor-pointer w-full  max-sm:mt-8">
            <div className="max-sm:w-full max-sm:flex max-sm:flex-col max-sm:items-center  max-sm:space-y-4">
              <div className="relative max-sm:flex max-sm:justify-center max-sm:w-[80%]">
                <Image
                  onClick={() => handleRead(latestMagazine?.filePath)}
                  alt="Latest Shamanic Magazine"
                  height={400}
                  width={400}
                  src={
                    (latestMagazine && latestMagazine.coverImage) ||
                    "/images/homepage/shamanic_magazine_cover.jpg"
                  }
                  className="w-full xl:w-[250px] 2xl:w-[350px] rounded-lg overflow-hidden shadow-xl object-contain border-2"
                />
                <div className="absolute transform scale-75 sm:scale-100 max-sm:left-[-15%] max-sm:top-[-6rem] sm:right-[70%] sm:top-[-6rem] z-[-1]">
                  <StickerBadge />
                </div>
              </div>
              <Button
                className="bg-[#F2842D] font-mono uppercase 2xl:text-md 2xl:rounded-xl hover:bg-[#F2842D]/80 xl:text-xs 2xl:text-lg xl:py-4 xl:w-[250px] 2xl:w-[360px] xl:rounded-lg mt-4 max-sm:w-[80%] flex 2xl:py-6 items-center justify-center w-full"
                disabled={!latestMagazine?.filePath}
                onClick={() => handleRead(latestMagazine?.filePath)}
              >
                {magazineLoading || latestMagazine?.filePath
                  ? "Read this month's issue"
                  : error
                  ? "Latest issue unavailable"
                  : "New issue coming soon"}
              </Button>

              <Button
                className="shadow-none underline bg-transparent border-0 font-mono uppercase 2xl:text-md hover:bg-transparent xl:text-xs 2xl:text-lg xl:py-4 xl:w-[250px] 2xl:w-[360px] xl:rounded-lg mt-1 max-sm:w-[80%] flex 2xl:py-6 items-center justify-center w-full"
                onClick={() => router.push("/magazines")}
              >
                View all
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div>
        {/** Shamanism */}

        {/** Shamanism */}
        <section className="w-full flex items-center max-sm:min-h-[60vh] min-h-screen bg-gray-50  sm:py-20 md:py-24 lg:py-[2rem] xl:py-[3rem] 2xl:py-[4rem] py-20 pt-20 md:pt-[10rem] mx-auto px-4 md:p-10">
          <div className="flex flex-col lg:flex-row justify-between items-stretch h-auto w-[95%] sm:w-[90%] xl:w-[88%] 2xl:w-[85%] 3xl:w-[80%] 4xl:w-[75%] mx-auto gap-3 lg:gap-0">
            {/* Left Content Column */}
            <div className="flex flex-col items-start  flex-1 w-full px-3 sm:px-0 xl:pr-[5.5rem] 2xl:pr-[6rem] 3xl:pr-[7rem] 4xl:pr-[8rem]">
              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-2xl xl:text-[1.95rem] 2xl:text-[2.5rem] 3xl:text-[3rem] 4xl:text-[3.5rem] font-primary mb-2 sm:mb-4 xl:mb-1 2xl:mb-4 3xl:mb-6 4xl:mb-8 text-gray-800 leading-tight sm:leading-normal xl:leading-[4rem] 2xl:leading-[3rem] 3xl:leading-[3.5rem] 4xl:leading-[4rem]">
                <span className="font-light">
                  We are proud to present{" "}
                  <span className="font-medium">The Shamanic Path</span>
                </span>
              </h2>

              {/* Features */}
              <div className="flex flex-col gap-2 sm:flex-row items-start w-full xl:mb-[0.3rem] 2xl:mb-[1rem] 3xl:mb-[1.5rem] 4xl:mb-[2rem] xl:mt-[0.5rem] 2xl:mt-[1rem] 3xl:mt-[1.5rem] 4xl:mt-[2rem] xl:gap-3 2xl:gap-5 3xl:gap-8 4xl:gap-10 sm:gap-8 my-3 sm:my-6">
                <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-base 3xl:text-lg 4xl:text-xl lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                  <GoBook className="w-[18px] h-[18px] 2xl:w-[20px] 2xl:h-[20px] 3xl:w-[24px] 3xl:h-[24px] 4xl:w-[28px] 4xl:h-[28px]" />
                  <span className="font-secondary pl-2 3xl:pl-3 4xl:pl-4">
                    Monthly Magazine
                  </span>
                </span>
                <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-base 3xl:text-lg 4xl:text-xl lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                  <CiBookmarkCheck className="w-[18px] h-[18px] 2xl:w-[20px] 2xl:h-[20px] 3xl:w-[24px] 3xl:h-[24px] 4xl:w-[28px] 4xl:h-[28px]" />
                  <span className="font-secondary pl-2 3xl:pl-3 4xl:pl-4">
                    Always Accessible
                  </span>
                </span>
                <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-base 3xl:text-lg 4xl:text-xl lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                  <AiOutlineSound className="w-[18px] h-[18px] 2xl:w-[20px] 2xl:h-[20px] 3xl:w-[24px] 3xl:h-[24px] 4xl:w-[28px] 4xl:h-[28px]" />
                  <span className="font-secondary pl-2 3xl:pl-3 4xl:pl-4">
                    Completely{" "}
                    <span className="bg-gray-900 text-gray-200 font-mono px-2 py-1 3xl:px-3 3xl:py-1.5 4xl:px-4 4xl:py-2 rounded-xl">
                      FREE!
                    </span>
                  </span>
                </span>
              </div>

              {/* First Paragraph */}
              <p className="text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-base 3xl:text-lg 4xl:text-xl my-2 sm:my-[1rem] xl:my-[0.5rem] 2xl:my-[1rem] 3xl:my-[1.5rem] 4xl:my-[2rem] font-secondary tracking-[-0.25px] text-gray-500">
                This is founded by renowned yogi and spiritual teacher,{" "}
                <span className="font-satisfy text-xl sm:text-2xl 2xl:text-2xl 3xl:text-3xl 4xl:text-4xl">
                  Yogi Maharaj & Shaman{" "}
                </span>
                who also serves as the Editor. Our publication is dedicated to
                exploring the transformative and sacred practices of shamanism
                from around the world. Each month, we offer a deep dive into the
                mystical realms of healing, self-discovery, and spiritual
                awakening.
              </p>

              {/* Second Paragraph */}
              <p className="text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-base 3xl:text-lg 4xl:text-xl my-2 sm:my-[1rem] xl:my-[0.5rem] 2xl:my-[1rem] 3xl:my-[1.5rem] 4xl:my-[2rem] text-gray-500 tracking-[-0.25px]">
                At{" "}
                <span className="font-satisfy font-light text-xl sm:text-2xl 2xl:text-2xl 3xl:text-3xl 4xl:text-4xl">
                  The Shamanic Path
                </span>
                , we aim to bridge the gap between ancient traditions and modern
                seekers. Through insightful articles, expert interviews, and
                inspiring personal stories, we bring you knowledge and practices
                that reconnect us with nature, spirit, and our own true selves.
                Whether you're an experienced practitioner or just beginning
                your journey into shamanism, our content is designed to guide,
                inspire, and awaken.
              </p>

              {/* CTA Section */}
              <div className="mb-4 sm:mb-6 w-full 2xl:mb-6 3xl:mb-8 4xl:mb-10 2xl:mt-4 3xl:mt-6 4xl:mt-8">
                <p className="text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-base 3xl:text-lg 4xl:text-xl my-2 sm:my-[1rem] xl:my-[0.5rem] 2xl:my-[1rem] 3xl:my-[1.5rem] 4xl:my-[2rem] text-gray-500 tracking-[-0.25px]">
                  <span className="font-light font-satisfy text-xl sm:text-2xl 2xl:text-2xl 3xl:text-3xl 4xl:text-4xl">
                    Don't miss a single issue!
                  </span>{" "}
                  Subscribe now and be the first to receive The Shamanic Path in
                  your inbox each month. Stay connected with a community that
                  celebrates the spirit of the earth and the magic within.
                </p>
                <Button
                  className="w-full sm:w-auto font-mono uppercase lg:rounded-md xl:rounded-md xl:py-[0.15rem] xl:px-3 2xl:rounded-lg lg:text-base xl:text-sm 2xl:text-base 3xl:text-lg 4xl:text-xl xl-mt-1 2xl:mt-3 3xl:mt-4 4xl:mt-6 bg-[#F2842D] hover:bg-[#F2842D] 2xl:py-2 2xl:px-5 3xl:py-3 3xl:px-6 4xl:py-4 4xl:px-8 3xl:rounded-xl 4xl:rounded-2xl"
                  onClick={() => {
                    const newsletterSection = document.getElementById(
                      "newsletter-subscription"
                    );
                    if (newsletterSection) {
                      newsletterSection.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                      const inputField =
                        newsletterSection.querySelector("input");
                      if (inputField) {
                        inputField.focus();
                      }
                    }
                  }}
                >
                  Free Subscription
                </Button>
              </div>
            </div>

            {/* Right Image Column - Hidden on mobile, visible from sm breakpoint */}
            <div className="hidden sm:flex justify-end w-full lg:w-[45%] xl:w-[30vw] 2xl:w-[28vw] 3xl:w-[25vw] 4xl:w-[22vw] h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[65vh] xl:h-[40rem] 2xl:h-[40rem] 3xl:h-[85vh] 4xl:h-[90vh] relative bg-red-300 rounded-lg overflow-hidden mt-4 lg:mt-0">
              <Image
                fill
                src="/images/homepage/homepage_ancient_wisdom.jpg"
                alt="Shamanic Wisdom"
                className="object-cover"
                priority
              />
              <div className="absolute bg-gradient-to-b from-gray-100/0 to-gray-900/100 w-full h-full"></div>
              <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 2xl:bottom-6 2xl:left-6 3xl:bottom-8 3xl:left-8 4xl:bottom-10 4xl:left-10 text-gray-50">
                <p className="font-secondary text-base sm:text-xl lg:text-2xl 2xl:text-2xl 3xl:text-3xl 4xl:text-4xl font-bold text-gray-200">
                  Sacred Earth
                </p>
                <p className="font-secondary text-xs sm:text-sm 2xl:text-sm 3xl:text-base 4xl:text-lg text-gray-200">
                  Connecting with nature's rhythms and celebrating Earth's
                  awakening
                </p>
              </div>
            </div>
          </div>
        </section>

        {/** Articles Content - Updated to use month and year */}
        <section className="w-full px-4 lg:px-0 py-0 sm:py-0 md:py-0 lg:py-[0.1rem]">
          <div className="w-[90%] 2xl:w-[80%] xl:w-[88%] mx-auto my-8 lg:my-[5rem] xl:my-[5rem] 2xl:my-[10rem]">
            {/* Just the View All link aligned to the right */}
            <div className="flex justify-end mb-6">
              <Link
                href="/articles/all"
                className="flex items-center text-[#0D477A] hover:text-[#0D477A]/80 font-medium"
              >
                View All
                <FaLongArrowAltRight className="ml-2" />
              </Link>
            </div>

            {articlesLoaded && articles.length === 0 && (
              <p className="text-center text-gray-500 font-secondary py-10">
                No articles published yet. Please check back soon.
              </p>
            )}

            {articles.length > 0 && (
              <>
                {/* Mobile View (Less than lg breakpoint) */}
                <div className="lg:hidden space-y-8">
                  {/* Featured Articles */}
                  {articles.slice(0, 2).map((article, index) => (
                    <Link
                      href={`/articles/${article._id}`}
                      key={index}
                      className="block mb-8 w-full"
                    >
                      <div className="flex flex-col sm:flex-row items-start">
                        <div className="w-full sm:w-[200px] h-[250px] sm:h-[200px] mb-4 sm:mb-0 sm:mr-4 overflow-hidden rounded-md">
                          <Image
                            width={400}
                            height={300}
                            src={
                              article?.backgroundImageUrl ||
                              "/images/homepage/homepage_1.jpg"
                            }
                            alt={article?.heading}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 200px"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-primary font-medium mb-3 line-clamp-2">
                            {article?.heading}
                          </h3>
                          <p className="flex items-center text-xs text-gray-500 font-primary mb-3">
                            {article.author && (
                              <>
                                <span className="block pr-2">
                                  {article.author}
                                </span>
                                <span className="block pr-2">
                                  <FaCircle size={4} />
                                </span>
                              </>
                            )}
                            <span className="block">
                              {getIssueDisplay(article)}
                            </span>
                          </p>
                          <p className="text-sm font-secondary text-gray-600 line-clamp-3">
                            {article?.content && (
                              <>
                                {typeof article.content === "string"
                                  ? article.content.slice(0, 250)
                                  : String(article.content).slice(0, 320)}
                                <span className="text-[#F2842D] hover:text-[#F2842D]/80 hover:underline font-medium ml-1">
                                  Read more
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}

                  {/* Secondary Articles */}
                  <div className="space-y-4">
                    {articles.slice(2, 6).map((article, index) => (
                      <Link
                        href={`/articles/${article._id}`}
                        key={index}
                        className="block w-full transition-transform duration-300 hover:scale-[1.01]"
                      >
                        <div className="w-full">
                          <div className="flex items-start">
                            <div className="flex-shrink-0 w-[120px] h-[90px] overflow-hidden rounded-md mr-4">
                              <Image
                                width={120}
                                height={90}
                                src={
                                  article?.backgroundImageUrl ||
                                  "/images/homepage/homepage_1.jpg"
                                }
                                alt={article?.heading}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                sizes="(max-width: 640px) 120px"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="flex items-center text-xs text-gray-500 font-primary mb-1">
                                {article.author && (
                                  <>
                                    <span className="block pr-2">
                                      {article.author}
                                    </span>
                                    <span className="hidden pr-2 2xl:inline">
                                      <FaCircle size={4} />
                                    </span>
                                    <span className="hidden 2xl:inline">
                                      {getIssueDisplay(article)}
                                    </span>
                                  </>
                                )}
                              </p>
                              <h3 className="text-base font-primary font-medium mt-1 text-gray-700 tracking-tight line-clamp-2">
                                {article?.heading}
                              </h3>
                            </div>
                          </div>
                          <hr className="h-[1px] bg-gray-200 w-full my-4" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Desktop View (lg and above breakpoint) */}
                <div className="hidden lg:grid lg:grid-cols-[70%_30%] gap-8 xl:grid-cols-[62.5%_37%] 2xl:grid-cols-[70%_30%]">
                  {/* Left Column */}
                  <div className="flex flex-col lg:pr-2rem] 2xl:pr-[8rem]">
                    {articles.slice(0, 2).map((article, index) => (
                      <Link
                        href={`/articles/${article._id}`}
                        key={index}
                        className="block mb-8"
                      >
                        <div className="flex flex-col sm:flex-row items-start">
                          <div className="flex-shrink-0 w-[200px] h-[200px] overflow-hidden rounded-md">
                            <Image
                              width={200}
                              height={200}
                              src={article.backgroundImageUrl || "/images/homepage/homepage_1.jpg"}
                              alt={article?.heading}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </div>
                          <div className="mt-4 sm:mt-0 sm:ml-4 flex-1">
                            <h3 className="text-xl lg:text-xl font-primary font-medium mb-4 transition-colors">
                              {article?.heading}
                            </h3>
                            <p className="flex items-center text-xs text-gray-500 font-primary mb-4">
                              {article.author && (
                                <>
                                  <span className="block pr-2">
                                    {article?.author}
                                  </span>
                                  <span className="block pr-2">
                                    <FaCircle size={4} />
                                  </span>
                                </>
                              )}
                              <span className="block">
                                {getIssueDisplay(article)}
                              </span>
                            </p>
                            <p className="text-sm lg:text-base font-secondary text-gray-600">
                              {article?.content && (
                                <>
                                  {typeof article.content === "string"
                                    ? article.content.slice(0, 320)
                                    : String(article.content).slice(0, 320)}
                                  <span className="text-[#F2842D] hover:text-[#F2842D]/80 hover:underline font-medium ml-1">
                                    Read more
                                  </span>
                                </>
                              )}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Right Column */}
                  <div className="flex flex-col justify-start items-center">
                    {articles.slice(2, 6).map((article, index) => (
                      <Link
                        href={`/articles/${article._id}`}
                        key={index}
                        className="block w-full transition-transform duration-300 hover:scale-[1.01]"
                      >
                        <div className="w-full">
                          <div className="flex items-start">
                            <div className="flex-shrink-0 w-[100px] h-[70px] overflow-hidden rounded-md">
                              <Image
                                width={100}
                                height={80}
                                src={article?.backgroundImageUrl || "/images/homepage/homepage_1.jpg"}
                                alt={article?.heading}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                              />
                            </div>
                            <div className="ml-4 flex-1">
                              <p className="flex items-center text-xs text-gray-500 font-primary mb-1">
                                {article.author && (
                                  <>
                                    <span className="block pr-2">
                                      {article?.author}
                                    </span>
                                    <span className="hidden pr-2 2xl:inline">
                                      <FaCircle size={4} />
                                    </span>
                                  </>
                                )}
                                <span
                                  className={
                                    article.author
                                      ? "hidden 2xl:inline"
                                      : "block"
                                  }
                                >
                                  {getIssueDisplay(article)}
                                </span>
                              </p>
                              <h3 className="text-base lg:text-lg font-primary font-medium mt-1 text-gray-700 tracking-tight">
                                {article?.heading}
                              </h3>
                            </div>
                          </div>
                          <hr className="h-[1px] bg-gray-200 w-full my-[1.5rem]" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <Books />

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
