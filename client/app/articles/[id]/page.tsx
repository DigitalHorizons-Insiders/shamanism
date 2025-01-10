"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { PuffLoader } from "react-spinners";
import { Article } from "../page";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import Image from "next/image";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const [articleId, setArticleId] = useState<string | null>(null);
  const [articleInfo, setArticleInfo] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getArticleId = async () => {
    const id = (await params).id;
    setArticleId(id);
  };

  useEffect(() => {
    getArticleId();
  }, []);

  useEffect(() => {
    const fetchArticle = async () => {
      setIsLoading(true);
      const response = await axios.get(
        `${process.env.BACKEND_BASE_URL}/articles/${articleId}`
      );
      if (response.status === 200) {
        setArticleInfo(response.data);
        setIsLoading(false);
      }
    };
    if (articleId) {
      fetchArticle();
    }
  }, [articleId]);

  if ((!articleId && !articleInfo) || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div>
          <PuffLoader />
        </div>
      </div>
    );
  }

  if (articleInfo?._id) {
    const {
      heading,
      subHeading,
      backgroundImageUrl,
      category,
      author,
      authorInfo,
      authorBookImgUrl,
      content,
    } = articleInfo;

    return (
      <React.Fragment>
        <section
          style={{
            position: "relative",
            background: `url(${backgroundImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
          className="min-h-[40vh] sm:h-[40vh]"
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none z-0" />

          {/* Content container */}
          <div className="container flex h-full px-4  sm:px-6 lg:px-8 max-w-[80%] relative z-10">
            <div className="flex ml-0  mt-36 md:mt-0 sm:ml-40 flex-col justify-end w-[100%] pb-8 sm:pb-12 xl:pb-1 2xl:pb-12 ">
              <h1 className="font-polysans text-2xl  sm:text-[3.5rem] xl:text-[1.9rem] 2xl:text-[3.5rem] font-extrabold text-[#FFFFFF] leading-tight sm:leading-[7rem]">
                {heading}
              </h1>
              <h3 className="font-polysans font-medium text-xl sm:text-[2rem] text-white leading-snug sm:leading-[29.26px]">
                {subHeading}
              </h3>
              <div className="mt-4 sm:mt-8">
                <p className="font-mono uppercase text-white font-normal text-sm">
                  {author ? `By ${author}` : ""}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Article Section */}
        <section className="flex ml-0 sm:ml-40 mt-6 sm:mt-[2rem] mb-[5rem]">
          <div className="flex flex-col px-4 sm:px-6 lg:px-8 max-w-full sm:max-w-[70%] relative z-10">
            {content &&
              content.length > 0 &&
              content.map((item, index) => {
                const { title, paragraph, imageUrl, quote } = item;

                return (
                  <React.Fragment key={index}>
                    {title && (
                      <h2 className="font-inter text-lg sm:text-xl text-orange-600 font-bold mt-8 sm:mt-12">
                        {title}
                      </h2>
                    )}

                    {!title && <p className="my-4"></p>}

                    {paragraph && (
                      <p className="font-inter text-base sm:text-lg tracking-tight mt-3 mr-4 sm:mr-[8rem]">
                        {paragraph}
                      </p>
                    )}

                    {quote && (
                      <div className="flex gap-2 text-gray-500 w-full sm:w-[80%] my-6 sm:my-[3rem]">
                        <FaQuoteLeft className="w-6 h-6 sm:w-8 sm:h-8" />
                        <h1 className="font-satisfy font-extralight text-2xl sm:text-[3rem] leading-[1.2] sm:leading-[1]">
                          {quote}
                        </h1>
                      </div>
                    )}

                    {imageUrl && (
                      <div className="rounded-sm overflow-hidden mt-6 sm:mt-8 w-full sm:w-[600px] h-[250px] sm:h-[400px]">
                        <Image
                          loading="lazy"
                          src={imageUrl}
                          alt="article image"
                          width={800}
                          height={800}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
          </div>
        </section>

        {/** Author Information */}
        {author && authorInfo && (
          <>
            <hr className="mt-8" />
            <section className="flex flex-col sm:flex-row gap-6 sm:gap-10 my-8 sm:my-[4rem] w-[90%] xl:w-[85%] mx-auto">
              {authorBookImgUrl && (
                <div className="shadow-xl rounded-sm overflow-hidden w-full sm:w-[400px] h-[200px] sm:h-[250px] rotate-[-5deg] sm:rotate-[-10deg] hover:scale-105 sm:hover:scale-110 transition-transform duration-500 ease-in-out">
                  <img
                    loading="lazy"
                    src={authorBookImgUrl}
                    alt="Author book"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="w-full">
                <h1 className="font-polysans font-medium text-gray-700 mb-3 sm:mb-5 text-xl sm:text-[24px] leading-tight sm:leading-[26.5px]">
                  Author: {author}
                </h1>
                <p className="font-inter mb-4 sm:mb-5 max-w-full sm:max-w-[90%] text-sm sm:text-base text-gray-500 tracking-tight">
                  {authorInfo}
                </p>
              </div>
            </section>
          </>
        )}
      </React.Fragment>
    );
  }
}
