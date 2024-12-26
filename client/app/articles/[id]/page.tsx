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
        `http://localhost:8000/api/articles/${articleId}`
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
      quote,
    } = articleInfo;

    return (
      <React.Fragment>
        <section
          style={{
            position: "relative",
            background: `url('http://localhost:8000/uploads/articleImages/${backgroundImageUrl}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none z-0" />

          {/* Content container */}
          <div className="container flex h-[40vh] px-4 sm:px-6 lg:px-8 max-w-[80%] relative z-10">
            <div className="flex ml-40 flex-col gap-4 justify-end w-[100%] pb-12">
              <h1 className="font-polysans text-[5rem] font-extrabold text-[#FFFFFF] leading-[7rem]">
                {heading}
              </h1>
              <h3 className="font-polysans font-medium text-[2.5rem] text-white leading-[29.26px]">
                {subHeading}
              </h3>
              <div className="mt-8">
                <p className="font-mono uppercase text-white font-normal text-sm">
                  by {author}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Article Section */}
        <section className="flex ml-40 mt-[3rem] mb-[5rem]">
          <div className="flex flex-col px-4 sm:px-6 lg:px-8 max-w-[70%] relative z-10">
            {content.map((item, index) => {
              const { title, paragraph, imageUrl, visibleFields } = item;

              return (
                <>
                  {title && (
                    <h2 className="font-inter text-xl text-orange-600 font-bold">
                      {title}
                    </h2>
                  )}

                  {!title && <p className="my-4"></p>}

                  {quote &&
                    content.length > 2 &&
                    index === 1 && ( //todo: need to change logic
                      <div className="flex gap-2 text-gray-500 w-[80%] my-[3rem]">
                        <FaQuoteLeft className="w-8 h-8" />
                        <h1 className="font-cookie font-extralight text-[4rem] leading-[1]">
                          Lorem ipsum dolor sit amet massa varius porta viverra
                          lobortis justo magna donec gravida mattis dictum.
                        </h1>
                      </div>
                    )}

                  {paragraph && (
                    <p className="font-inter text-lg tracking-tight mt-3 mr-[8rem]">
                      {paragraph}
                    </p>
                  )}

                  {imageUrl && (
                    <div className="rounded-sm overflow-hidden mt-8 w-[600px] h-[400px]">
                      <Image
                        loading="lazy"
                        src={`http://localhost:8000/uploads/articleImages/${authorBookImgUrl}`}
                        alt="avatar"
                        width={800}
                        height={800}
                        className=""
                      />
                    </div>
                  )}
                </>
              );
            })}
          </div>
        </section>

        <hr className="mt-8" />

        {/** Author Information */}
        <section className="flex flex-col md:flex-row gap-10 ml-40 my-[4rem] w-[90%]">
          <div className="shadow-xl rounded-sm overflow-hidden w-[400] h-[180] rotate-[-10deg] hover:scale-110 transition-transform duration-500 ease-in-out">
            <Image
              src={`http://localhost:8000/uploads/articleImages/${authorBookImgUrl}`}
              alt="avatar"
              fill
            />
          </div>
          <div>
            <h1 className="font-polysans font-medium text-gray-700 mb-5 text-[24px] leading-[26.5px]">
              {author}
            </h1>
            <p className="font-inter mb-5 max-w-[90%] text-base text-gray-500 tracking-tight">
              {authorInfo}
            </p>
          </div>
        </section>

        {/* Latest Articles */}
        {/* <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[90rem]">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-[42px] font-[500] font-montserrat text-black leading-[50px] mb-2">
                Our Latest Blog Posts
              </h2>
            </div>
            <Button
              variant="outline"
              className="rounded-[10px]  bg-[#F2842D] w-[240px] h-[50px] leading-[25.94px] text-white border-none font-titilliumWeb  font-[500]"
              asChild
            >
              <Link href="/articles" className="text-[24px] py-2">
                SEE ALL ARTICLES
              </Link>
            </Button>
          </div>
          <LatestArticles />
        </div>
      </section> */}
      </React.Fragment>
    );
  }
}
