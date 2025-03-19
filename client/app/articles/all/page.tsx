"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  LayoutGrid,
  List,
  User,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { PuffLoader } from "react-spinners";
import debounce from "lodash/debounce";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

// Helper function to convert numeric month to name
const getMonthName = (monthNumber) => {
  if (!monthNumber || monthNumber < 1 || monthNumber > 12) return "Unknown";

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return months[monthNumber - 1];
};

// Get issue month display text in "Month Issue, Year" format
const getIssueDisplay = (month, year) => {
  if (month && year) {
    return `${getMonthName(parseInt(month))} Issue, ${year}`;
  }
  return "Latest Issue";
};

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
  content: string | ContentBlock[];
  month?: number;
  year?: number;
}

const AllArticles = () => {
  const router = useRouter();
  const currentDate = new Date();
  const [isGridView, setIsGridView] = useState(true);
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [month, setMonth] = useState<string>(
    (currentDate.getMonth() + 1).toString()
  );
  const [year, setYear] = useState<string>(
    currentDate.getFullYear().toString()
  );
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (query: string) => {
      if (!query.trim()) {
        setFilteredArticles(articles);
        return;
      }

      try {
        setSearchLoading(true);
        const response = await axios.get(
          `${
            process.env.BACKEND_BASE_URL
          }/articles/search/articles?query=${encodeURIComponent(query)}`
        );
        if (response.data.success) {
          setFilteredArticles(response.data.results);
          setPage(1); // Reset to first page when search results change
        }
      } catch (error) {
        console.error("Search error:", error);
        // Fallback to original articles if search fails
        setFilteredArticles(articles);
      } finally {
        setSearchLoading(false);
      }
    }, 300),
    [articles]
  );

  // Handle search input
  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (!query.trim()) {
      setFilteredArticles(articles);
      return;
    }

    debouncedSearch(query);
  };

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.BACKEND_BASE_URL}/articles`,
          {
            params: {
              month,
              year,
              page,
              limit: 10,
            },
          }
        );
<<<<<<< HEAD

        // Ensure we're using the month and year directly from the backend response
        const articlesWithMonthYear = response.data.articles.map((article) => {
          // If the backend doesn't provide month/year, we'll ensure we have those properties
          // This is just a safeguard - ideally the backend should always return these values
          return {
            ...article,
            month:
              article.month !== undefined ? article.month : parseInt(month),
            year: article.year !== undefined ? article.year : parseInt(year),
          };
        });

        setArticles(articlesWithMonthYear);
=======
        setArticles(response.data.articles);
        setFilteredArticles(response.data.articles);
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, [month, year, page]);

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

  const monthNames = {
    "1": "January",
    "2": "February",
    "3": "March",
    "4": "April",
    "5": "May",
    "6": "June",
    "7": "July",
    "8": "August",
    "9": "September",
    "10": "October",
    "11": "November",
    "12": "December",
  };

  return (
    <div className="container mt-20 md:mt-[10rem] mx-auto px-4 md:p-10">
      {/* Filters */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold">Articles</h1>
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
              <LayoutGrid className="w-4 h-4 md:w-5 md:h-5" />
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
              <List className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={handleSearchInput}
              className="w-full p-2 pl-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            {searchLoading && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <PuffLoader color="rgb(249 115 22)" size={20} />
              </div>
            )}
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <Select value={month} onValueChange={(value) => setMonth(value)}>
              <SelectTrigger className="w-full sm:w-[140px] md:w-[180px]">
                <SelectValue placeholder="Select month">
                  {monthNames[month as keyof typeof monthNames]}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {Object.entries(monthNames).map(([value, name]) => (
                  <SelectItem key={value} value={value}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={year} onValueChange={(value) => setYear(value)}>
              <SelectTrigger className="w-full sm:w-[100px] md:w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from(
                  { length: 5 },
                  (_, i) => currentDate.getFullYear() - i
                ).map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="text-sm md:text-base text-gray-600 whitespace-nowrap">
            Showing {filteredArticles.length} Articles
          </span>
        </div>
      </div>

      {/* Article display area */}
      {loading ? (
        <div className="flex h-[50vh] justify-center items-center">
          <PuffLoader color="rgb(249 115 22)" />
        </div>
      ) : (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
              : "flex flex-col gap-4"
          }
        >
          {filteredArticles.map((article) => (
            <div
              key={article._id}
              className={`p-4 md:p-5 overflow-hidden transition-all hover:shadow-lg shadow-md cursor-pointer hover:scale-[1.02]
              ${isGridView ? "" : "flex flex-col sm:flex-row"}`}
              onClick={() => handleReadArticle(article._id)}
            >
              <div
                className={`relative ${
                  !isGridView
                    ? "sm:w-64 md:w-72 sm:h-64 md:h-96 flex-shrink-0"
                    : ""
                }`}
              >
                <Image
                  width={800}
                  height={800}
                  src={article.backgroundImageUrl}
                  alt={`Article cover`}
                  className={`object-cover ${
                    isGridView
                      ? "w-full h-[150px] sm:h-[200px]"
                      : "w-full h-[200px] sm:h-full sm:w-64 md:w-72"
                  }`}
                />
              </div>

              {/* Article metadata for grid view */}
              {isGridView && (
                <div className="flex flex-wrap items-center mt-3 gap-2 text-gray-600">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="text-xs md:text-sm">
                      By {article.author}
                    </span>
                  </div>
                  <span className="text-xs md:text-sm">•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                    {/* Format: Month Issue, Year */}
                    <span className="text-xs md:text-sm">
                      {getIssueDisplay(
                        article.month?.toString(),
                        article.year?.toString()
                      )}
                    </span>
                  </div>
                </div>
              )}

              {/* Article details */}
              <div className="p-2 sm:p-4 flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <span className="text-xs md:text-sm text-orange-500 font-semibold">
                    {article.category}
                  </span>
                  <h2 className="font-semibold text-base md:text-lg mb-1 md:mb-2 hover:text-orange-500 text-gray-800">
                    {article.heading}
                  </h2>
                  <h3 className="text-sm md:text-lg text-gray-600">
                    {article.subHeading}
                  </h3>

                  {/* Article metadata for list view */}
                  {!isGridView && (
                    <div className="flex flex-wrap items-center gap-2 text-gray-600 mt-2">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="text-xs md:text-sm">
                          {article.author}
                        </span>
                      </div>
                      <span className="text-xs md:text-sm">•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                        {/* Format: Month Issue, Year */}
                        <span className="text-xs md:text-sm">
                          {getIssueDisplay(
                            article.month?.toString(),
                            article.year?.toString()
                          )}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Content preview */}
                  <div className="text-sm md:text-base text-gray-700 mt-2">
                    {article.content && renderParagraphs(article.content)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-6 md:mt-8">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                className={`${
                  page === 1
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                } text-sm md:text-base`}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink className="text-sm md:text-base">
                {page}
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                onClick={() =>
                  setPage((prev) => Math.min(prev + 1, totalPages))
                }
                className={`${
                  page === totalPages
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                } text-sm md:text-base`}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default AllArticles;