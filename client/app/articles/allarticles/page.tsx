"use client";
import React, { useState, useEffect } from "react";
import { LayoutGrid, List } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { PuffLoader } from "react-spinners";

interface Article {
  _id: string;
  author: string;
  backgroundImageUrl: string;
  category: string;
  createdAt: string;
  heading: string;
  subHeading: string;
  content: any[];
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

  return (
    <div className="container mt-[10rem] mx-auto p-10">
      {/* View toggle buttons Grid/List */}
      <div className="flex justify-between items-center mb-6">
        <span className="font-mono">Showing {articles.length} articles</span>
        <div className="flex gap-2">
          <button
            className={`p-2 rounded ${
              isGridView ? "bg-orange-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsGridView(true)}
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button
            className={`p-2 rounded ${
              !isGridView ? "bg-orange-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsGridView(false)}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Article display area */}
      {loading ? (
        <div className="flex h-screen justify-center items-center mt-10">
          <PuffLoader />
        </div>
      ) : (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 md:grid-cols-2 text-center lg:grid-cols-3 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {articles.length > 0 &&
            articles.map((article, index) => (
              <div
                key={index}
                className={`bg-yellow-50 p-5 rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]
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
                    <span className="text-sm">By {article.author}</span>
                    <span className="text-sm">•</span>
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
                    <h2 className="text-xl hover:text-orange-500 font-polysans text-gray-800 font-semibold">
                      {article.heading}
                    </h2>
                    <h3 className="text-lg text-gray-600">
                      {article.subHeading}
                    </h3>
                    {!isGridView && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="text-sm">By {article.author}</span>
                        <span className="text-sm">•</span>
                        <span className="text-sm">
                          {new Date(article.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {/* Render only paragraphs */}
                    {!isGridView && (
                      <div className="text-gray-700 mt-2">
                        {article.content.map(
                          (contentBlock: any, idx: number) => {
                            if (
                              contentBlock?.visibleFields?.paragraph &&
                              contentBlock?.paragraph
                            ) {
                              return (
                                <p
                                  className="line-clamp-1"
                                  key={idx}
                                >{`${contentBlock?.paragraph}`}</p>
                              );
                            }
                            return null;
                          }
                        )}
                      </div>
                    )}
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
