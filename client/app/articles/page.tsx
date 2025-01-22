"use client";

import React, { useEffect, useState } from "react";
import { FaCircle } from "react-icons/fa";
import Masonry from "react-responsive-masonry";
import Image from "next/image";
import axios from "axios";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import Link from "next/link";
import { Book, FileText, Mic, Video,CircleChevronRight } from "lucide-react";

const heights = {
  odd: {
    mobile: "300px",
    default: "450px",
    xl: "400px", // Added xl specific height
    "2xl": "450px",
  },
  even: {
    mobile: "250px",
    default: "350px",
    xl: "300px", // Added xl specific height
    "2xl": "350px",
  },
  bottom: {
    oddMobile: "250px",
    evenMobile: "250px",
    odd: "311px",
    even: "289px",
    xl: {
      // Added xl specific bottom heights
      odd: "290px",
      even: "270px",
    },
  },
};

const bgColors = [
  "#354A18",
  "#118592",
  "#611A5F",
  "#2269B8",
  "#354A18",
  "#118592",
];

export interface Article {
  _id: string;
  createdAt: string;
  heading: string;
  subHeading: string;
  content: string;
  backgroundImageUrl: string;
  category: string;
  author: string;
  authorInfo: string;
  authorBookImgUrl: string;
  htmlContent: string;
}

const Articles = () => {
  const [showMore, setShowMore] = useState(false);
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(
          `${process.env.BACKEND_BASE_URL}/articles`
        );
        setArticles(response.data.articles);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div className="w-full min-h-screen">
      <section className="relative w-full h-full flex justify-center">
        <div
          className="absolute inset-0 w-full min-h-screen"
          style={{
            backgroundImage: "url('/images/articles/article_bg.jpg')",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-black opacity-80"></div>
        </div>
        {/* Content */}
        <div className="z-10 w-full px-4 md:px-6 lg:w-[65%] xl:w-[60%] 2xl:w-[55%] mx-auto mt-28 lg:mt-[8rem] xl:mt-[9rem] 2xl:mt-[15rem]">
          <h1 className="text-2xl md:text-4xl lg:text-[50px] xl:text-[50px] 2xl:text-[60px] ml-2 leading-tight lg:leading-[1] font-polysans font-extrabold text-gray-300 mb-8 lg:mb-12 xl:mb-14 2xl:mb-16">
            <span className="block">Discovering the Harmony</span>
            <span className="block">Between Spirit and Nature</span>
          </h1>

          <div className="flex flex-wrap justify-start gap-2 md:gap-4 mb-8">
            {[
              { name: "Articles", icon: <FileText /> },
              { name: "Books", icon: <Book /> },
              { name: "Podcasts", icon: <Mic /> },
              { name: "Videos", icon: <Video /> },
            ].map((item) => (
              <button
                key={item.name}
                className="px-3 py-1 md:px-4 md:py-2 border border-spacing-2 font-polysans border-gray-300 text-gray-300 font-bold rounded-full hover:bg-gray-300 hover:text-black transition-colors flex items-center gap-2 text-xs md:text-base"
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>

          {/* Desktop View */}
          <div className="hidden lg:block">
            <Masonry columnsCount={2} gutter="1rem">
              {articles.length > 0 &&
                articles.map((article, index) => {
                  const {
                    heading,
                    subHeading,
                    content,
                    author,
                    createdAt,
                    category,
                    backgroundImageUrl,
                  } = article;

                  console.log(article.backgroundImageUrl);

                  return (
                    <Link href={`/articles/${article._id}`} key={index}>
                      <div className="mb-4">
                        <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
                          <Image
                            loading="lazy"
                            height={700}
                            width={700}
                            src={backgroundImageUrl}
                            alt=""
                            className="w-full object-center object-cover transition-all duration-300"
                            style={{
                              height: `clamp(
                                ${
                                  index % 2 === 0
                                    ? heights.even.default
                                    : heights.odd.default
                                },
                                ${
                                  index % 2 === 0
                                    ? heights.even.xl
                                    : heights.odd.xl
                                },
                                ${
                                  index % 2 === 0
                                    ? heights.even["2xl"]
                                    : heights.odd["2xl"]
                                }
                              )`,
                            }}
                          />
                          <div
                            className="button-content px-4 pt-8 pb-10 w-full transition-all duration-300"
                            style={{
                              backgroundColor:
                                bgColors[index % bgColors.length],
                              height: `clamp(
                                ${
                                  index % 2 === 0
                                    ? heights.bottom.even
                                    : heights.bottom.odd
                                },
                                ${
                                  index % 2 === 0
                                    ? heights.bottom.xl.even
                                    : heights.bottom.xl.odd
                                },
                                ${
                                  index % 2 === 0
                                    ? heights.bottom.even
                                    : heights.bottom.odd
                                }
                              )`,
                            }}
                          >
                            {author && (
                              <p className="flex items-center text-xs text-gray-300 font-polysans">
                                <span className="block pr-2">{author}</span>
                                <span className="block pr-2">
                                  <FaCircle size={4} />
                                </span>
                                <span className="block">
                                  {format(
                                    new Date(createdAt),
                                    "MMMM do, EEEE",
                                    {
                                      locale: enUS,
                                    }
                                  )}
                                </span>
                              </p>
                            )}
                            <h2 className="text-gray-100 mt-4 text-lg xl:text-xl font-polysans font-semibold">
                              {heading} {subHeading && ` - ${subHeading}`}
                            </h2>
                            <p className="mt-4 text-sm xl:text-base text-gray-200">
                              {content &&
                                content.length > 0 &&
                                content &&
                                content.slice(0, 300)}
                              ...
                              <span className="text-blue-400"> more</span>
                            </p>
                            {category && (
                              <p className="font-mono uppercase text-[0.6rem] xl:text-xs text-gray-800 py-1 px-2 rounded-lg mt-4 bg-gray-100 w-fit">
                                {category}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
            </Masonry>
          </div>

          {/* Mobile View */}
          <div className="lg:hidden">
            <div className="flex flex-col gap-6">
              {articles.length > 0 &&
                articles.map((article, index) => {
                  const {
                    heading,
                    subHeading,
                    content,
                    author,
                    createdAt,
                    category,
                    backgroundImageUrl,
                  } = article;

                  return (
                    <Link href={`/articles/${article._id}`} key={index}>
                      <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
                        <Image
                          loading="lazy"
                          height={700}
                          width={700}
                          src={backgroundImageUrl}
                          alt=""
                          className="w-full object-center object-cover"
                          style={{
                            height:
                              index % 2 === 0
                                ? heights.even.mobile
                                : heights.odd.mobile,
                          }}
                        />
                        <div
                          className="button-content w-full px-4 pt-6 pb-8"
                          style={{
                            backgroundColor: bgColors[index % bgColors.length],
                            minHeight:
                              index % 2 === 0
                                ? heights.bottom.evenMobile
                                : heights.bottom.oddMobile,
                          }}
                        >
                          {author && (
                            <p className="flex items-center text-xs text-gray-300 font-polysans">
                              <span className="block pr-2">{author}</span>
                              <span className="block pr-2">
                                <FaCircle size={4} />
                              </span>
                              <span className="block">
                                {format(new Date(createdAt), "MMMM do, EEEE", {
                                  locale: enUS,
                                })}
                              </span>
                            </p>
                          )}
                          <h2 className="text-gray-100 mt-3 text-lg font-polysans font-semibold">
                            {heading} {subHeading && ` - ${subHeading}`}
                          </h2>
                          <p className="mt-4 text-sm text-gray-200">
                            {content &&
                              content.length > 0 &&
                              content &&
                              content.slice(0, 300)}
                            ...
                            <span className="text-blue-400"> more</span>
                          </p>
                          {category && (
                            <p className="font-mono uppercase text-[0.6rem] text-gray-800 py-1 px-2 rounded-lg mt-4 bg-gray-100 w-fit">
                              {category}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
            </div>
            hello
          </div>



          <div className="w-full flex justify-center mt-12 mb-16">
  <Link 
    href="/articles/all" 
    className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200/10 hover:bg-gray-200/20 text-gray-200 rounded-full transition-all duration-300 font-polysans text-lg backdrop-blur-sm border border-gray-200/20"
  >
    View All Articles
    <CircleChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
  </Link>
</div>
        </div>
      </section>
    </div>
  );
};

export default Articles;
