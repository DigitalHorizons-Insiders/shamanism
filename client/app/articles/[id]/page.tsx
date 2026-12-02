"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import parse from "html-react-parser";
import ArticleNavigation from "./articlenavigation";
import ArticleDetail from "./articledetail";
import GifLoader from "@/components/ui/loader";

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
  month?: number;
  year?: number;
  createdAt?: string;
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

// Articles from the old uploader are complete designed pages with their own styles, hero
// and title. Articles written in the admin panel's editor are plain rich text.
const hasOwnDesign = (html: string) =>
  /<(style|link|title|body|header|section|main|footer)[\s>]/i.test(html) ||
  /class="[^"]*\b(content-para|image-container|content-cursive-h3)\b|<div style="/i.test(
    html
  );

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const [articleId, setArticleId] = useState<string | null>(null);
  const [articleInfo, setArticleInfo] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const router = useRouter();

  // Swipe detection
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const minSwipeDistance = 80;

  // Function to hide the global loader
  const hideGlobalLoader = () => {
    const globalLoader = document.getElementById("global-loader");
    if (globalLoader) {
      globalLoader.style.display = "none";
    }
  };

  const getArticleId = async () => {
    const id = (await params).id;
    setArticleId(id);
  };

  useEffect(() => {
    getArticleId();

    // Component cleanup
    return () => {
      hideGlobalLoader();
    };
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
        // Hide the global loader after data is loaded
        hideGlobalLoader();
      }
    };

    if (articleId) {
      fetchArticle();
    }
  }, [articleId]);

  // Swipe navigation
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
      if (isNavigating) return;

      const swipeDistance = touchEndX.current - touchStartX.current;

      if (Math.abs(swipeDistance) < minSwipeDistance) return;

      const isLeftSwipe = swipeDistance < 0;
      const isRightSwipe = swipeDistance > 0;

      if (isRightSwipe && articleInfo?.adjacentArticles?.previous) {
        navigateToArticle(articleInfo.adjacentArticles.previous._id);
      } else if (isLeftSwipe && articleInfo?.adjacentArticles?.next) {
        navigateToArticle(articleInfo.adjacentArticles.next._id);
      }
    };

    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [articleInfo, isNavigating]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isNavigating) return;

      if (e.key === "ArrowLeft" && articleInfo?.adjacentArticles?.previous) {
        navigateToArticle(articleInfo.adjacentArticles.previous._id);
      }

      if (e.key === "ArrowRight" && articleInfo?.adjacentArticles?.next) {
        navigateToArticle(articleInfo.adjacentArticles.next._id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [articleInfo, isNavigating]);

  const renderHTMLContent = (htmlContent: string) => {
    return <div>{parse(htmlContent)}</div>;
  };

  const navigateToArticle = async (articleId: string) => {
    if (isNavigating) return;

    try {
      setIsNavigating(true);
      console.log(`Navigating to article: ${articleId}`);
      router.push(`/articles/${articleId}`);
    } catch (error) {
      console.error("Navigation error:", error);
      setIsNavigating(false);
    }
  };

  if ((!articleId && !articleInfo) || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <GifLoader width={200} height={200} text="Loading article..." />
      </div>
    );
  }

  if (articleInfo?._id) {
    const {
      author,
      authorInfo,
      authorBookImgUrl,
      htmlContent,
      adjacentArticles,
    } = articleInfo;

    return (
      <div className="article-container">
        <section className="max-w-[90%] xl:max-w-[70%] mx-auto">
          
           
        </section>

        <hr className="mt-[4rem]" />

        {/* Article Section */}
        <section className="max-lg:max-w-[100%] lg:max-w-[70%] xl:max-w-[65%] 2xl:max-w-[70%] mx-auto mb-[4rem] font-inter">
          <div>
            {htmlContent && hasOwnDesign(htmlContent) ? (
              renderHTMLContent(htmlContent)
            ) : (
              <ArticleDetail article={articleInfo} />
            )}
          </div>
        </section>

        {/* Author Information */}
        {author && authorInfo && (
          <>
            <hr className="mt-8" />
            <section className="flex flex-col sm:flex-row gap-6 sm:gap-10 my-8 sm:my-[4rem] w-[90%] xl:w-[85%] mx-auto">
              {authorBookImgUrl && (
                <div className="shadow-xl  rounded-sm overflow-hidden w-full sm:w-[400px] h-[200px] sm:h-[250px] rotate-[-5deg] sm:rotate-[-10deg] hover:scale-105 sm:hover:scale-110 transition-transform duration-500 ease-in-out">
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
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-primary text-xl text-gray-700">
        We couldn&apos;t find this article.
      </p>
      <Link
        href="/articles"
        className="font-primary text-[#F2842D] hover:text-[#F2842D]/80 hover:underline"
      >
        Back to Shamanic Wisdom
      </Link>
    </div>
  );
}
