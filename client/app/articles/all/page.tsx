"use client";
import React, { useState, useEffect } from "react";
import { LayoutGrid, List, User, Calendar } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { PuffLoader } from "react-spinners";

interface ContentBlock {
  visibleFields?: {
    paragraph?: boolean;
  };
  paragraph?: string;
}

interface Article {
  _id: string;
  author: string;
  backgroundImageUrl: string;
  category: string;
  createdAt: string;
  heading: string;
  subHeading: string;
  content: string | ContentBlock[];  // Updated to handle both types
}

const AllArticles = () => {
  const router = useRouter();
  const [isGridView, setIsGridView] = useState(true);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.BACKEND_BASE_URL}/articles`
        );
        setArticles(response.data.articles);
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const handleReadArticle = (articleId: string) => {
    router.push(`/articles/${articleId}`);
  };

  const renderParagraphs = (content: string | ContentBlock[]) => {
    if (typeof content === "string") {
      return (
        <p className="line-clamp-2 text-gray-600">
          {content.slice(0, 320)}
          <span className="text-orange-500 hover:text-orange-600 hover:underline font-medium ml-1">
            Read more
          </span>
        </p>
      );
    }

    if (!Array.isArray(content)) {
      return null;
    }

    return content.map((contentBlock, idx: number) => {
      if (contentBlock?.visibleFields?.paragraph && contentBlock?.paragraph) {
        return (
          <p key={idx} className="line-clamp-2 text-gray-600">
            {contentBlock.paragraph.slice(0, 320)}
            <span className="text-orange-500 hover:text-orange-600 hover:underline font-medium ml-1">
              Read more
            </span>
          </p>
        );
      }
      return null;
    });
  };

  return (
    <div className="container mt-[10rem] mx-auto p-10">
      {/* View toggle buttons Grid/List */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Articles</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">
            Showing {articles.length} Articles
          </span>
          <div className="flex gap-2">
            <button
              className={`p-2 rounded transition-colors ${
                isGridView
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setIsGridView(true)}
              aria-label="Grid View"
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              className={`p-2 rounded transition-colors ${
                !isGridView
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setIsGridView(false)}
              aria-label="List View"
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Article display area */}
      {loading ? (
        <div className="flex h-screen justify-center items-center mt-10">
          <PuffLoader color="rgb(249 115 22)" />
        </div>
      ) : (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {articles.map((article) => (
            <div
              key={article._id}
              className={`p-5 overflow-hidden transition-all hover:shadow-lg shadow-md cursor-pointer hover:scale-[1.02]
                ${isGridView ? "" : "flex flex-col md:flex-row"}`}
              onClick={() => handleReadArticle(article._id)}
            >
              <div
                className={`relative ${
                  !isGridView ? "md:w-72 md:h-96 flex-shrink-0" : ""
                }`}
              >
                <Image
                  width={800}
                  height={800}
                  src={article.backgroundImageUrl}
                  alt={`Article cover`}
                  className={`object-cover ${
                    isGridView
                      ? "w-full h-[200px]"
                      : "w-full h-full md:w-72 md:h-96"
                  }`}
                />
              </div>
              {isGridView && (
                <div className="flex items-center mt-4 gap-2 text-gray-600">
                  <User className="w-4 h-4" />
                  <span className="text-sm">By {article.author}</span>
                  <span className="text-sm">•</span>
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}

              {/* Article details */}
              <div className="p-4 flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-orange-500 font-semibold">
                    {article.category}
                  </span>
                  <h2 className="font-semibold text-lg mb-2 hover:text-orange-500 text-gray-800">
                    {article.heading}
                  </h2>
                  <h3 className="text-lg text-gray-600">
                    {article.subHeading}
                  </h3>
                  {!isGridView && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-4 h-4" />
                      <span className="text-sm">{article.author}</span>
                      <span className="text-sm">•</span>
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">
                        {new Date(article.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  {/* Content preview for both grid and list views */}
                  <div className="text-gray-700 mt-2">
                    {article.content && renderParagraphs(article.content)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllArticles;