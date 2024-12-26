"use client";

import React, { useEffect, useState } from "react";
import { FaCircle, FaLongArrowAltRight } from "react-icons/fa";
import Masonry from "react-responsive-masonry";
import Image from "next/image";
import axios from "axios";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import Link from "next/link";
import { ArticleFormData } from "../dashboard/editor/page";

const oddBottomHeight = "311px";
const evenBottomHeight = "289px";

const oddHeight = "450px";
const evenHeight = "350px";

const bgColors = [
  "#354A18",
  "#118592",
  "#611A5F",
  "#2269B8",
  "#354A18",
  "#118592",
];

export interface Article extends ArticleFormData {
  _id: string;
  createdAt: string;
}

const Articles = () => {
  const [showMore, setShowMore] = useState(false);

  const toggleArticles = () => {
    setShowMore(!showMore);
  };

  const articlesToShow = showMore ? 12 : 6;

  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/articles");
        setArticles(response.data.articles);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div className="w-full h-full">
      <section className="relative w-full h-full flex justify-center">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: "url('/images/articles/article_bg.jpg')",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-black opacity-80"></div>
        </div>
        {/* Content */}
        <div className="z-10 w-[55%] mx-auto mt-[15rem]">
          <h1
            className="text-[60px] ml-2 leading-[1] font-polysans font-extrabold text-gray-300"
            style={{ marginBottom: "4rem" }}
          >
            <span className="block">Discovering the Harmony</span>
            <span className="block">Between Spirit and Nature</span>
          </h1>

          {/* Card section */}
          <Masonry columnsCount={2}>
            {articles.length > 0 &&
              articles.map((article, index) => {
                const {
                  heading,
                  subHeading,
                  content,
                  author,
                  createdAt,
                  category,
                } = article;

                return (
                  <Link href={`/articles/${article._id}`} key={index}>
                    <div
                      key={index}
                      className="hidden lg:block"
                      style={{ margin: "1rem" }}
                    >
                      <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
                        {/* Top Image */}
                        <Image
                          height={700}
                          width={700}
                          src="/images/articles/article_2.jpg" // todo: fix
                          alt=""
                          className="w-full object-center object-cover"
                          style={{
                            height: `${
                              index % 2 === 0 ? evenHeight : oddHeight
                            }`,
                          }}
                        />

                        {/* Bottom content */}
                        <div
                          className="button-content px-4 pt-8 pb-10"
                          style={{
                            backgroundColor: bgColors[index % bgColors.length],
                            height: `${
                              index % 2 === 0
                                ? evenBottomHeight
                                : oddBottomHeight
                            }`,
                          }}
                        >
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
                          <h2 className="text-gray-100 mt-4 text-xl font-polysans font-semibold">
                            {heading} - {subHeading}
                          </h2>
                          <p className="mt-4 text-sm text-gray-200">
                            {content[0].visibleFields.paragraph &&
                              content[0].paragraph?.slice(0, 320)}
                            ...more
                          </p>
                          <p className="font-mono uppercase text-xs text-gray-800 py-1 px-2 rounded-lg mt-4 bg-gray-100 w-fit">
                            {category}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
          </Masonry>

          <Masonry columnsCount={1}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
              .slice(0, articlesToShow)
              .map((_, index) => (
                <div
                  key={index}
                  className="lg:hidden"
                  style={{ margin: "1rem" }}
                >
                  <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
                    {/* Top Image */}
                    <Image
                      height={700}
                      width={700}
                      src="/images/articles/article_2.jpg"
                      alt=""
                      className="w-full object-center object-cover"
                      style={{
                        height: `${index % 2 === 0 ? evenHeight : oddHeight}`,
                      }}
                    />

                    {/* Bottom content */}
                    <div
                      className="button-content px-4 pt-8 pb-10"
                      style={{
                        backgroundColor: bgColors[index % bgColors.length],
                        height: `${
                          index % 2 === 0 ? evenBottomHeight : oddBottomHeight
                        }`,
                      }}
                    >
                      <p className="flex items-center text-xs text-gray-300 font-polysans">
                        <span className="block pr-2">Rajesh Basnet</span>
                        <span className="block pr-2">
                          <FaCircle size={4} />
                        </span>
                        <span className="block">September 8th, Sunday</span>
                      </p>
                      <h2 className="text-gray-100 mt-4 text-xl font-polysans font-semibold">
                        Exploring Shamanic Traditions: A Deep Dive into Ancient
                        Practices and Modern Interpretations
                      </h2>
                      <p className="mt-4 text-sm text-gray-200">
                        The journey into shamanism delves beyond spiritual
                        rituals. Here’s a closer look at the timeless practices
                        and how they are being embraced in today’s world...
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </Masonry>

          <div className="flex justify-center py-12">
            <button
              onClick={toggleArticles}
              className="font-polysans-median text-gray-200 flex items-center gap-2 hover:text-[#F2842D] transition-colors"
            >
              <span className="text-lg">
                {showMore ? "View Less" : "View More"}
              </span>
              <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                <FaLongArrowAltRight
                  style={{
                    transform: `rotate(${showMore ? "270deg" : "90deg"})`,
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Articles;
