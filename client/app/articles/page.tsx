"use client";

import React, { useEffect, useState } from "react";
import { FaCircle } from "react-icons/fa";
import Masonry from "react-responsive-masonry";
import Image from "next/image";
import axios from "axios";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import Link from "next/link";
import { Book, FileText, Mic, Video, CircleChevronRight } from "lucide-react";

const heights = {
  odd: {
    mobile: "300px",
    default: "450px",
    xl: "400px",
    "2xl": "450px",
  },
  even: {
    mobile: "250px",
    default: "350px",
    xl: "300px",
    "2xl": "350px",
  },
  bottom: {
    oddMobile: "250px",
    evenMobile: "250px",
    odd: "311px",
    even: "289px",
    xl: {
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

interface Book {
  _id: string;
  bookName: string;
  description: string;
  imageUrl: string;
  price: string;
  availableOn: string;
  link: string;
  author: string;
}

const dummyBooks = [
  {
    _id: "book1",
    bookName: "The Way of the Shaman",
    description:
      "Considered a foundational text in modern shamanic studies, Harner's book introduces core shamanism principles and provides practical exercises for beginners.  His anthropological insights offer a bridge between indigenous practices and contemporary spiritual seekers.",
    imageUrl:
      "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737453958976-51LfYqU4JIL._SY445_SX342_.jpg",
    price: "£12.99 (Paperback)",
    availableOn:
      "Available from all major books stores and online retailers.  Available on Amazon UK",
    link: "https://www.amazon.com",
    author: "Michael Harner",
  },
  {
    _id: "book2",
    bookName: "Shamanism: Archaic Techniques of Ecstasy",
    description:
      "This comprehensive study delves into shamanic traditions across various cultures, exploring rituals, symbols, and the role of shamans in society. Eliade's scholarly approach makes it a valuable resource for those seeking an in-depth understanding of shamanic practices.",
    imageUrl:
      "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737454068519-71HWmDBgkyL._SL1500_.jpg",
    price: "£16.50 (Paperback)",
    availableOn: "Available from all major book stores and online retailers.",
    link: "https://www.amazon.com",
    author: "Mircea Eliade",
  },
];

const Articles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeItem, setActiveItem] = useState("Articles");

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

  const handleDataFetch = (item: String) => {
    if (item === "Articles") {
      if (articles.length === 0) {
        fetchArticles();
      } else {
        setActiveItem("Articles");
      }
    }
    if (item === "Books") {
      setActiveItem("Books");
    }
  };

  useEffect(() => {
    handleDataFetch("Articles");
  }, []);

  const renderArticleContent = (article: Article, index: number) => {
    const {
      heading,
      subHeading,
      content,
      author,
      createdAt,
      category,
      backgroundImageUrl,
      _id,
    } = article;

    return (
      <Link href={`/articles/${_id}`} key={_id}>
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
                index % 2 === 0 ? heights.even.mobile : heights.odd.mobile,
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
            <p className="flex items-center text-xs text-gray-300 font-polysans">
              {author && (
                <>
                  <span className="block pr-2">{author}</span>
                  <span className="block pr-2">
                    <FaCircle size={4} />
                  </span>
                </>
              )}
              <span className="block">
                {format(new Date(createdAt), "MMMM do, EEEE", {
                  locale: enUS,
                })}
              </span>
            </p>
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
  };

  const renderBookContent = (book: Book, index: number) => {
    return (
      <a
        href={book.link}
        target="_blank"
        rel="noopener noreferrer"
        key={book._id}
      >
        <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
          <Image
            loading="lazy"
            height={700}
            width={700}
            src={book.imageUrl}
            alt={book.bookName}
            className="w-full h-full object-center object-contain bg-[#e6f1f8]"
            style={{
              height:
                index % 2 === 0
                  ? heights.even.mobile === "250px"
                    ? "350px"
                    : heights.even.mobile
                  : heights.odd.mobile === "300px"
                  ? "400px"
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
            <h2 className="text-gray-100 mt-3 text-lg font-polysans font-semibold">
              {book.bookName}
            </h2>
            <p className="mt-4 text-sm text-gray-200">
              {book.description.slice(0, 200)}...
            </p>
            <div className="flex mt-4 items-center justify-start">
              <p className="text-gray-100 font-semibold w-[255px]">
                {book.price}
              </p>
              <span className="block pr-2">
                <FaCircle size={4} className="text-[#cacaca] " />
              </span>
              <span className="block pr-2 text-[#cacaca] w-[40%]">
                {book.author}
              </span>
            </div>
          </div>
        </div>
      </a>
    );
  };

  const renderViewAllButton = () => {
    switch (activeItem) {
      case "Articles":
        return (
          <Link
            href="/articles/all"
            className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200/10 hover:bg-gray-200/20 text-gray-200 rounded-full transition-all duration-300 font-polysans text-lg backdrop-blur-sm border border-gray-200/20"
          >
            View All Articles
            <CircleChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        );
      case "Books":
        return (
          <Link
            href="/books/all"
            className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200/10 hover:bg-gray-200/20 text-gray-200 rounded-full transition-all duration-300 font-polysans text-lg backdrop-blur-sm border border-gray-200/20"
          >
            View All Books
            <CircleChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        );
      default:
        return null;
    }
  };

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
                onClick={() => handleDataFetch(item.name)}
                className={` px-3 py-1 md:px-4 md:py-2 border border-spacing-2 font-polysans border-gray-300  font-bold rounded-full hover:bg-gray-300 hover:text-black transition-colors flex items-center gap-2 text-xs md:text-base ${
                  activeItem === item.name
                    ? "bg-gray-300 text-black"
                    : "text-gray-300"
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>

          {activeItem === "Articles" && (
            <>
              <div className="hidden lg:block">
                <Masonry columnsCount={2} gutter="1rem">
                  {articles.length > 0 &&
                    articles.map((article, index) =>
                      renderArticleContent(article, index)
                    )}
                </Masonry>
              </div>
              <div className="lg:hidden">
                <div className="flex flex-col gap-6">
                  {articles.length > 0 &&
                    articles.map((article, index) =>
                      renderArticleContent(article, index)
                    )}
                </div>
              </div>
            </>
          )}

          {activeItem === "Books" && (
            <>
              <div className="hidden lg:block">
                <Masonry columnsCount={2} gutter="1rem">
                  {dummyBooks.map((book, index) =>
                    renderBookContent(book, index)
                  )}
                </Masonry>
              </div>
              <div className="lg:hidden">
                <div className="flex flex-col gap-6">
                  {dummyBooks.map((book, index) =>
                    renderBookContent(book, index)
                  )}
                </div>
              </div>
            </>
          )}

          {/* View All Button */}
          {/* Conditional View All Button */}
          <div className="w-full flex justify-center mt-12 mb-16">
            {renderViewAllButton()}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Articles;
