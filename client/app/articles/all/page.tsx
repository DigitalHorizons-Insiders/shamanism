"use client";
import React, {
  useState,
  useEffect,
  TouchEvent,
  useCallback,
  KeyboardEvent,
  WheelEvent,
} from "react";
import {
  LayoutGrid,
  List,
  User,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { PuffLoader } from "react-spinners";
import { format, parseISO } from "date-fns";
import debounce from "lodash/debounce";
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
}

interface YearMonthFilter {
  year: string | number;
  months: string[];
}

const AllArticles = () => {
  const router = useRouter();
  const [isGridView, setIsGridView] = useState(true);
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [displayedArticle, setDisplayedArticle] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Article[]>([]);
  // Pagination states (only for desktop)
  const [currentPage, setCurrentPage] = useState(1);
  const [articlesPerPage] = useState(9);

  // Enhanced filter states
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [yearMonthFilters, setYearMonthFilters] = useState<YearMonthFilter[]>(
    []
  );

  // Check for mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Calculate total pages (only for desktop)
  const totalPages = Math.ceil(displayedArticle.length / articlesPerPage);

  // Fetch articles
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.BACKEND_BASE_URL}/articles`
        );
        const fetchedArticles = response.data.articles;
        setArticles(fetchedArticles);
        setFilteredArticles(fetchedArticles);

        // Organize articles by year and month
        const yearsAndMonths = fetchedArticles.reduce(
          (acc: YearMonthFilter[], article: Article) => {
            const date = parseISO(article.createdAt);
            const year = format(date, "yyyy");
            const month = format(date, "MMMM");

            const yearFilter = acc.find((yf) => yf.year === year);
            if (yearFilter) {
              if (!yearFilter.months.includes(month)) {
                yearFilter.months.push(month);
                yearFilter.months.sort((a, b) => {
                  return (
                    new Date(Date.parse(`${a} 1, ${year}`)).getTime() -
                    new Date(Date.parse(`${b} 1, ${year}`)).getTime()
                  );
                });
              }
            } else {
              acc.push({ year, months: [month] });
            }

            return acc;
          },
          []
        );

        yearsAndMonths.sort(
          (
            a: { year: string; month: string },
            b: { year: string; month: string }
          ) => parseInt(b.year) - parseInt(a.year)
        );
        setYearMonthFilters(yearsAndMonths);
        setFilteredArticles(fetchedArticles);
      } catch (error) {
        console.error("Error fetching articles:", error);
        setArticles([]); // Set empty arrays on error
        setFilteredArticles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  // Filter articles
  const filterArticles = (year: string, month: string) => {
    setSelectedYear(year);
    setSelectedMonth(month);

    // If there's an active search, don't apply filters
    if (searchQuery.trim()) {
      return;
    }

    let filtered = articles;

    if (year) {
      filtered = filtered.filter(
        (article) => format(parseISO(article.createdAt), "yyyy") === year
      );
    }

    if (month) {
      filtered = filtered.filter(
        (article) => format(parseISO(article.createdAt), "MMMM") === month
      );
    }

    setFilteredArticles(filtered);
    if (!isMobile) {
      setCurrentPage(1);
    }
  };
  const handleReadArticle = (articleId: string) => {
    router.push(`/articles/${articleId}`);
  };
  const debouncedSearch = debounce(async (query: string) => {
    if (!query.trim()) {
      setResults(articles); // Show all articles when search is empty
      setFilteredArticles(articles);
      return;
    }
    try {
      setIsSearching(true);
      // Search in all articles regardless of month/year filters
      const searchTerms = query.toLowerCase().split(" ");
      const searchResults = articles.filter((article) => {
        const searchableText = `
          ${article.heading} 
          ${article.subHeading} 
          ${article.author} 
          ${article.category}
          ${format(parseISO(article.createdAt), "MMMM d, yyyy")}
        `.toLowerCase();

        return searchTerms.every((term) => searchableText.includes(term));
      });

      setResults(searchResults);
      setFilteredArticles(searchResults);
    } catch (error) {
      console.error("Error searching articles:", error);
    } finally {
      setIsSearching(false);
    }
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    debouncedSearch(query);
  };

  // Clear search results
  const handleClearSearch = () => {
    setSearchQuery("");
    setResults(articles);
  };

  // Get current articles for pagination (desktop only)
  const displayedArticles = isMobile
    ? filteredArticles || []
    : (filteredArticles || []).slice(
        (currentPage - 1) * articlesPerPage,
        currentPage * articlesPerPage
      );

  return (
    <div className="container mt-[10rem] mx-auto px-4 md:px-10 mb-6">
      {/* Enhanced Header with filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Articles</h1>
        <div className="flex flex-col w-full md:w-auto md:flex-row items-start md:items-center gap-4">
          {/* Search input */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search articles..."
              className="w-full p-2 pl-10 border rounded-md"
            />
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-600" />
            {isSearching && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <PuffLoader color="rgb(249 115 22)" size={50} />
              </div>
            )}
            {searchQuery && !isSearching && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-orange-400 hover:text-orange-600"
              >
                <X />
              </button>
            )}
          </div>

          {/* Year and Month filters */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-2 w-full md:w-auto">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-4 h-4 text-gray-600" />
              <select
                value={selectedYear}
                onChange={(e) => filterArticles(e.target.value, selectedMonth)}
                className="p-2 border rounded-md w-full md:w-auto"
              >
                <option value="">All Years</option>
                {yearMonthFilters.map((yearFilter) => (
                  <option key={yearFilter.year} value={yearFilter.year}>
                    {yearFilter.year}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={selectedMonth}
              onChange={(e) => filterArticles(selectedYear, e.target.value)}
              className="p-2 border rounded-md w-full md:w-auto"
              disabled={!selectedYear}
            >
              <option value="">All Months</option>
              {yearMonthFilters
                .find((yf) => yf.year === selectedYear)
                ?.months.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
            </select>
          </div>

          {!isMobile && (
            <div className="flex items-center gap-4">
              <span className="text-gray-600">
                Showing {filteredArticles.length} Articles
              </span>
              {/* View toggle buttons - only show on desktop */}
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
          )}
        </div>
      </div>

      {/* Articles display */}
      {loading ? (
        <div className="flex h-screen justify-center items-center mt-10">
          <PuffLoader color="rgb(249 115 22)" />
        </div>
      ) : (
        <>
          <div
            className={
              isMobile
                ? "flex flex-col gap-4"
                : isGridView
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {displayedArticles.map((article) => (
              <div
                key={article._id}
                className={`p-4 md:p-5 overflow-hidden transition-all hover:shadow-lg shadow-md cursor-pointer hover:scale-[1.02]
                  ${
                    isMobile
                      ? "w-full"
                      : isGridView
                      ? ""
                      : "flex flex-col md:flex-row"
                  }`}
                onClick={() => handleReadArticle(article._id)}
              >
                <div
                  className={`relative ${
                    !isGridView && !isMobile
                      ? "md:w-72 md:h-96 flex-shrink-0"
                      : ""
                  }`}
                >
                  <Image
                    width={800}
                    height={800}
                    src={article.backgroundImageUrl}
                    alt={`Article cover`}
                    className={`object-cover ${
                      isMobile
                        ? "w-full h-[200px]"
                        : isGridView
                        ? "w-full h-[200px]"
                        : "w-full h-full md:w-72 md:h-96"
                    }`}
                  />
                </div>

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
                    <div className="flex items-center gap-2 text-gray-600 flex-wrap">
                      <User className="w-4 h-4" />
                      <span className="text-sm">{article.author}</span>
                      <span className="text-sm">•</span>
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">
                        {format(parseISO(article.createdAt), "MMMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination - only show on desktop */}
          {!isMobile && totalPages > 1 && (
            <div className="flex flex-col items-center gap-4 mt-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 rounded-full ${
                          currentPage === page
                            ? "bg-orange-500 text-white"
                            : "hover:bg-gray-100"
                        }`}
                        aria-label={`Page ${page}`}
                        aria-current={currentPage === page ? "page" : undefined}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AllArticles;
