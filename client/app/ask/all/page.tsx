"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  List,
  LayoutGrid,
  User,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PuffLoader } from "react-spinners";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import YearMonthSelector from "@/components/ui/YearMonthSelector";

// Updated interface to include month field
interface QnA {
  _id: string;
  question: string;
  firstname: string;
  lastname?: string;
  createdAt: string;
  answer?: string;
  isAnswered: boolean;
  month?: string;
}

interface Pagination {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

// Month names array
export const validMonths = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December",
];

const AllQnA = () => {
  const [isGridView, setIsGridView] = useState<boolean>(false);
  const [qnas, setQnas] = useState<QnA[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pagination, setPagination] = useState<Pagination>({
    total: 0,
    page: 1,
    limit: 10,
    pages: 0,
  });

  // Add filters state for year and month
  const [filters, setFilters] = useState({
    year: String(new Date().getFullYear()),
    month: validMonths[new Date().getMonth()],
    page: 1,
    limit: 10,
<<<<<<< HEAD
    isAnswered: "true", // Keep this as is, since we're only showing answered questions
=======
    isAnswered: "true"
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
  });

  const fetchQnas = async (page = 1) => {
    try {
      setLoading(true);
      const response = await axios.post<{
        success: boolean;
        data: QnA[];
        pagination: Pagination;
      }>(`${process.env.BACKEND_BASE_URL}/qna/search`, {
        ...filters,
        page: page,
      });

      if (response.data.success) {
        setQnas(response.data.data);
        setPagination(
          response.data.pagination || {
            total: response.data.data.length,
            page: page,
            limit: filters.limit,
            pages: Math.ceil(response.data.data.length / filters.limit),
          }
        );
      }
    } catch (error) {
      console.error("Error fetching QnAs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQnas(filters.page);
  }, [filters]);

  // Get month issue text - uses month from backend or falls back to createdAt
  const getMonthIssue = (qna: QnA): string => {
    if (qna.month) {
      return `${qna.month} issue`;
    }
<<<<<<< HEAD

    // Fallback to extracting from createdAt if month isn't provided
=======
    
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
    try {
      const date = new Date(qna.createdAt);
      if (isNaN(date.getTime())) {
        return "Unknown issue";
      }
      return `${date.toLocaleString("en-US", { month: "long" })} issue`;
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Unknown issue";
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      setFilters((prev) => ({
        ...prev,
        page: newPage,
      }));
      
      // Scroll to top of results
      window.scrollTo({
        top: document.getElementById('results-container')?.offsetTop || 0,
        behavior: 'smooth'
      });
    }
  };

  // Generate pagination buttons efficiently
  const getPaginationButtons = () => {
    const maxButtons = window.innerWidth < 640 ? 3 : 5;
    const allPages = Array.from({ length: pagination.pages }, (_, i) => i + 1);
    
    if (pagination.pages <= maxButtons) {
      return allPages;
    }
    
    // Always include first, last and current page
    let pages = [1, pagination.page, pagination.pages];
    
    // Add adjacent pages
    if (pagination.page > 1) pages.push(pagination.page - 1);
    if (pagination.page < pagination.pages) pages.push(pagination.page + 1);
    
    // Deduplicate and sort
    return [...new Set(pages)].sort((a, b) => a - b);
  };

  return (
    <main className="w-full min-h-screen bg-gray-50/50">
      <div className="container mx-auto px-2 sm:px-4 pt-20 sm:pt-28 pb-16 max-w-6xl">
        {/* Header section - Improved responsiveness */}
        <div className="flex flex-col gap-4 mb-8 sticky top-16 sm:top-20 z-10 bg-gray-50/95 py-4 backdrop-blur-sm border-b">
          {/* Question count */}
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-600">
              {pagination.total} Questions
            </span>
<<<<<<< HEAD
          </div>

          {/* Add Year and Month filters */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Year and Month selector */}
            <YearMonthSelector
              onSelection={({ year, month }) => {
                setFilters((prev) => ({
                  ...prev,
                  year,
                  month,
                  page: 1, // Reset to first page when filter changes
                }));
              }}
              currentYear={filters.year}
              currentMonth={filters.month}
              disabled={false}
              showReset={true}
            />

            {/* View toggle */}
            <div className="inline-flex bg-white rounded-lg shadow-sm border ml-auto">
=======
            
            {/* View toggle moved here for better mobile layout */}
            <div className="inline-flex bg-white rounded-lg shadow-sm border">
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
              <button
                className={cn(
                  "px-3 py-2 rounded-l-lg transition-all duration-200",
                  !isGridView
                    ? "bg-orange-500 text-white shadow-sm border-orange-500"
                    : "text-gray-600 hover:bg-gray-50"
                )}
                onClick={() => setIsGridView(false)}
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                className={cn(
                  "px-3 py-2 rounded-r-lg transition-all duration-200",
                  isGridView
                    ? "bg-orange-500 text-white shadow-sm border-orange-500"
                    : "text-gray-600 hover:bg-gray-50"
                )}
                onClick={() => setIsGridView(true)}
                aria-label="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Year and Month selector - full width on mobile */}
          <div className="w-full">
            <YearMonthSelector
              onSelection={({ year, month }) => {
                setFilters(prev => ({
                  ...prev,
                  year,
                  month,
                  page: 1
                }));
              }}
              currentYear={filters.year}
              currentMonth={filters.month}
              disabled={false}
              showReset={true}
            />
          </div>
        </div>

<<<<<<< HEAD
        {loading ? (
          <div className="flex justify-center items-center h-[60vh]">
            <PuffLoader color="rgb(249 115 22)" size={60} />
          </div>
        ) : qnas.length === 0 ? (
          <div className="flex justify-center items-center h-[60vh]">
            <div className="text-center">
              <p className="text-lg font-medium text-gray-500">
                No questions found
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Try adjusting your filters
              </p>
=======
        {/* Results section */}
        <div id="results-container">
          {loading ? (
            <div className="flex justify-center items-center h-[60vh]">
              <PuffLoader color="rgb(249 115 22)" size={60} />
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
            </div>
          ) : qnas.length === 0 ? (
            <div className="flex justify-center items-center h-[60vh]">
              <div className="text-center">
                <p className="text-lg font-medium text-gray-500">No questions found</p>
                <p className="text-sm text-gray-400 mt-2">Try adjusting your filters</p>
              </div>
            </div>
          ) : (
            <>
              <div
                className={cn(
                  "gap-4 sm:gap-6",
                  isGridView
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col"
                )}
              >
                {qnas.map((qna) => (
                  <Card
                    key={qna._id}
                    className={cn(
                      "overflow-hidden transition-all duration-300 hover:shadow-lg bg-white border-gray-100 cursor-pointer",
                      isGridView
                        ? "flex flex-col w-full"
                        : "flex flex-col sm:flex-row w-full"
                    )}
                  >
<<<<<<< HEAD
                    <Image
                      src="/images/ask/yogi-maharaj-ask.jpeg"
                      alt="Q&A illustration"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      priority
                    />
                  </div>

                  <CardContent className="flex-1 p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        <span>
                          {qna.firstname} {qna.lastname || ""}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{getMonthIssue(qna)}</span>
                      </div>
                    </div>

                    <h2 className="text-base font-semibold text-gray-900 mb-3 leading-relaxed">
                      {qna.question}
                    </h2>

                    {qna.isAnswered && qna.answer && (
                      <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 hover:line-clamp-none transition-all duration-300">
                        {qna.answer}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination Controls */}
            {pagination.pages > 1 && (
              <div className="flex justify-center mt-8">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className={cn(
                      "p-2 rounded-md border",
                      pagination.page === 1
                        ? "text-gray-400 border-gray-200 cursor-not-allowed"
                        : "text-gray-700 border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from(
                    { length: pagination.pages },
                    (_, i) => i + 1
                  ).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
=======
                    <div
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
                      className={cn(
                        "relative",
                        !isGridView
                          ? "sm:w-52 flex-shrink-0 h-40 sm:h-auto"
                          : "w-full aspect-[16/9]"
                      )}
                    >
<<<<<<< HEAD
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                    className={cn(
                      "p-2 rounded-md border",
                      pagination.page === pagination.pages
                        ? "text-gray-400 border-gray-200 cursor-not-allowed"
                        : "text-gray-700 border-gray-300 hover:bg-gray-50"
                    )}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
=======
                      <Image
                        src="/images/ask/yogi-maharaj-ask.jpeg"
                        alt="Q&A illustration"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        priority
                      />
                    </div>

                    <CardContent className="flex-1 p-4 sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{qna.firstname} {qna.lastname || ""}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{getMonthIssue(qna)}</span>
                        </div>
                      </div>

                      <h2 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3 leading-relaxed">
                        {qna.question}
                      </h2>

                      {qna.isAnswered && qna.answer && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3 hover:line-clamp-none transition-all duration-300">
                          {qna.answer}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
>>>>>>> c770ff0b0e2f5c84da8fcdeb7cb621d8e85236cb
              </div>

              {/* Improved Pagination Controls */}
              {pagination.pages > 1 && (
                <div className="flex justify-center mt-8 overflow-x-auto py-2">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      className={cn(
                        "p-1.5 sm:p-2 rounded-md border",
                        pagination.page === 1
                          ? "text-gray-400 border-gray-200 cursor-not-allowed"
                          : "text-gray-700 border-gray-300 hover:bg-gray-50"
                      )}
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    
                    {getPaginationButtons().map((page, i, arr) => (
                      <React.Fragment key={page}>
                        {i > 0 && arr[i - 1] !== page - 1 && (
                          <span className="text-gray-400">...</span>
                        )}
                        <button
                          onClick={() => handlePageChange(page)}
                          className={cn(
                            "w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-md text-xs sm:text-sm",
                            pagination.page === page
                              ? "bg-orange-500 text-white"
                              : "text-gray-700 hover:bg-gray-100"
                          )}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    ))}
                    
                    <button
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.pages}
                      className={cn(
                        "p-1.5 sm:p-2 rounded-md border",
                        pagination.page === pagination.pages
                          ? "text-gray-400 border-gray-200 cursor-not-allowed"
                          : "text-gray-700 border-gray-300 hover:bg-gray-50"
                      )}
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
};

export default AllQnA;
