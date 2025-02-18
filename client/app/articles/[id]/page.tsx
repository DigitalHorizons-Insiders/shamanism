"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { PuffLoader } from "react-spinners";
import Image from "next/image";
import parse from "html-react-parser";
import ArticleNavigation from "./articlenavigation";

interface Article {
  _id: string;
  heading: string;
  subHeading?: string;
  backgroundImageUrl: string;
  category?: string;
  author?: string;
  authorInfo?: string;
  authorBookImgUrl?: string;
  htmlContent?: string;
  adjacentArticles?: {
    next: {
      _id: string;
      heading: string;
      backgroundImageUrl: string;
    } | null;
    previous: {
      _id: string;
      heading: string;
      backgroundImageUrl: string;
    } | null;
  };
}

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
      try {
        const response = await axios.get(
          `${process.env.BACKEND_BASE_URL}/articles/${articleId}`
        );
        if (response.status === 200) {
          setArticleInfo(response.data);
        }
      } catch (error) {
        console.error("Error fetching article:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (articleId) {
      fetchArticle();
    }
  }, [articleId]);

  const renderHTMLContent = (htmlContent: string) => {
    return <div>{parse(htmlContent)}</div>;
  };

  if ((!articleId && !articleInfo) || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <PuffLoader />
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
      htmlContent,
      adjacentArticles,
    } = articleInfo;

    return (
      <React.Fragment>
        <section className="max-w-[90%] xl:max-w-[70%] mx-auto">
          <div className="flex flex-col w-full">
            {/* Content container */}
            <div className="container w-full mt-32 sm:mt-32 lg:mt-24 relative z-10">
              <div className="flex flex-col justify-end w-full pb-8 sm:pb-12 xl:pb-1 2xl:pb-12">
                <h1 className="font-secondary text-2xl md:text-4xl lg:text-5xl xl:text-6xl  mt-8 2xl:text-7xl font-extrabold text-gray-900 leading-[2rem] md:leading-[4rem] text-left">
                  {heading}
                </h1>
                {subHeading && (
                  <h3 className="font-secondary font-regular text-xl sm:text-2xl text-gray-700 leading-snug sm:leading-[29.26px] my-[2rem]">
                    {subHeading}
                  </h3>
                )}
                <p className="font-inter uppercase text-gray-500 font-normal text-sm mt-[2rem] lg:mb-4">
                  {author ? `By ${author}` : ""}
                </p>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative w-full max-lg:min-h-[40vh] lg:h-[600px] xl:h-[750px] 2xl:h-[1000px]">
              <Image
                src={backgroundImageUrl}
                alt={heading}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none z-0" />
            </div>
          </div>
        </section>

        <hr className="mt-[4rem]" />

        {/* Article Section */}
        <section className="max-lg:max-w-[100%] lg:max-w-[70%] xl:max-w-[65%] 2xl:max-w-[70%] mx-auto mb-[4rem] font-inter">
          {" "}
          <div>
            {htmlContent &&
              htmlContent.trim() !== "" &&
              renderHTMLContent(htmlContent)}
          </div>
        </section>

       

        {/* Author Information */}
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
                <h1 className="font-primary font-medium text-gray-700 mb-3 sm:mb-5 text-xl sm:text-[24px] leading-tight sm:leading-[26.5px]">
                  Author: {author}
                </h1>
                <p className="font-secondary mb-4 sm:mb-5 max-w-full sm:max-w-[90%] text-sm sm:text-base text-gray-500 tracking-tight">
                  {authorInfo}
                </p>
              </div>
            </section>
          </>
        )}

         {/* Article Navigation */}
         {adjacentArticles && (
          <ArticleNavigation adjacentArticles={adjacentArticles} />
        )}
      </React.Fragment>
    );
  }

  return null;
}
