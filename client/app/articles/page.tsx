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
import { Book, FileText, Mic, Video } from "lucide-react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const [showMore, setShowMore] = useState(false);

  const toggleArticles = () => {
    setShowMore(!showMore);
  };

  const articlesToShow = showMore ? 12 : 6;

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

  const handleViewAll = () => {
    router.push("/articles/allarticles");
  }

  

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
        <div className="z-10 w-[55%] mx-auto mt-[15rem]">
          <h1
            className="text-[60px] xl:text-[40px] 2xl:text-[60px] ml-2 leading-[1] font-polysans font-extrabold text-gray-300"
            style={{ marginBottom: "4rem" }}
          >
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
                className="px-3 py-1 md:px-4 md:py-2 border border-spacing-2 font-polysans border-gray-300 text-gray-300 font-bold rounded-full hover:bg-gray-300 hover:text-black transition-colors flex items-center gap-2 text-sm md:text-base"
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>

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
                  backgroundImageUrl,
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
                          loading="lazy"
                          height={700}
                          width={700}
                          src={backgroundImageUrl}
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
                          <h2 className="text-gray-100 mt-4 text-xl font-polysans font-semibold">
                            {heading} {subHeading && ` - ${subHeading}`}
                          </h2>
                          <p className="mt-4 text-sm text-gray-200">
                            {content.length > 0 &&
                              content[0].visibleFields &&
                              content[0].visibleFields.paragraph &&
                              content[0].paragraph?.slice(0, 300)}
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
                    </div>
                  </Link>
                );
              })}
          </Masonry>

          {/** Use pagination to view articles todo */}
          {/* <div className="flex justify-center py-12">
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
          </div> */}
          <div className="flex bottom-1 justify-center py-12">
            <button onClick={handleViewAll} className="font-polysans-median  text-gray-200 flex items-center gap-2 hover:text-[#F2842D] transition-colors">
              View All Articles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Articles;
