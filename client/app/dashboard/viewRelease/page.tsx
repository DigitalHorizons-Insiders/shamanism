"use client";
import React, { useState, useEffect } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter,
} from "@/components/ui/card";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { ExternalLink, Calendar, MapPin } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

interface Article {
    _id: string;
    heading: string;
    content: string;
    htmlContent: string;
    backgroundImageUrl: string;
    month: number;
    year: number;
    author: string;
}

interface ArticlesResponse {
    articles: Article[];
    totalPages: number;
}

interface QNA {
    _id: string;
    question: string;
    answer: string;
    firstname: string;
    lastname: string;
    country: string;
    city: string;
    month: string;
    year: string;
    isAnswered: boolean;
    createdAt: string;
}

interface QNAResponse {
    success: boolean;
    data: QNA[];
    totalPages?: number;
}

interface Retreat {
    number: string;
    website: string | undefined;
    topPara: any;
    inn: string;
    _id: string;
    location: string;
    imgUrl: string;
}

interface RetreatsResponse {
    data: Retreat[];
    totalPages: number;
}
interface HotItem {
    _id: string;
    month: string;
    year: string;
    title: string;
    description: string;
    body: string;
    coverImage: string;
}
export default function ContentPage() {
    const [contentType, setContentType] = useState<
        "articles" | "qna" | "retreats" | "whatsHot"
    >("articles");

    const [selectedMonth, setSelectedMonth] = useState<string>("1");
    const [selectedYear, setSelectedYear] = useState<string>("2025");
    const [isAnswered, setIsAnswered] = useState<boolean>(true);
    const [currentPage, setCurrentPage] = useState(1);

    const [articles, setArticles] = useState<Article[]>([]);
    const [qnas, setQnas] = useState<QNA[]>([]);
    const [retreats, setRetreats] = useState<Retreat[]>([]);
    const [hotItems, setHotItems] = useState<HotItem[]>([]);
    const [totalPages, setTotalPages] = useState(0);
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
    const [selectedRetreat, setSelectedRetreat] = useState<Retreat | null>(null);
    const [expandedQna, setExpandedQna] = useState<{
        id: string;
        expanded: boolean;
    }>({ id: "", expanded: false });
    const [loading, setLoading] = useState(false);

    // Months and Years for dropdown
    const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
    const qnamonth = [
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
    const years = ["2024", "2025", "2026", "2027"];

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const response = await axios.get<ArticlesResponse>(
                `${process.env.BACKEND_BASE_URL}/articles/?page=${currentPage}&limit=6&month=${selectedMonth}&year=${selectedYear}`
            );

            setArticles(response.data.articles);
            setTotalPages(response.data.totalPages);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching articles:", error);
            setLoading(false);
        }
    };

    const fetchQnas = async () => {
        try {
            setLoading(true);
            let monthIndex = parseInt(selectedMonth);
            let monthSelected = qnamonth[monthIndex - 1];
            const response = await axios.post<QNAResponse>(
                `${process.env.BACKEND_BASE_URL}/qna/search`,
                {
                    month: monthSelected,
                    year: selectedYear,
                    isAnswered: isAnswered,
                    page: currentPage,
                    limit: 6,
                }
            );

            if (response.data.success) {
                setQnas(response.data.data);
                setTotalPages(response.data.totalPages || 1);
            } else {
                setQnas([]);
                setTotalPages(0);
            }
            setLoading(false);
        } catch (error) {
            console.error("Error fetching QNAs:", error);
            setQnas([]);
            setLoading(false);
        }
    };

    const fetchRetreats = async () => {
        try {
            setLoading(true);
            let monthIndex = parseInt(selectedMonth);
            let monthSelected = qnamonth[monthIndex - 1];
            const response = await axios.get<RetreatsResponse>(
                `${process.env.BACKEND_BASE_URL}/retreats/byMonthandYear?year=${selectedYear}&month=${monthSelected}`
            );

            setRetreats(response.data.data);
            setTotalPages(response.data.totalPages || 1);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching retreats:", error);
            setRetreats([]);
            setTotalPages(0);
            setLoading(false);
        }
    };
    const fetchHotItems = async () => {
        try {
            setLoading(true);
            let monthIndex = parseInt(selectedMonth);
            let monthSelected = qnamonth[monthIndex - 1];
            const response = await axios.get(
                `${process.env.BACKEND_BASE_URL}/posts/fetchPostOnly?year=${selectedYear}&month=${monthSelected}`
            );
            setHotItems(response.data);
            setTotalPages(response.data.totalPages || 1);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching hot items:", error);
            setHotItems([])
            setTotalPages(0);
            setLoading(false);
        }
    };

    const fetchContent = () => {
        if (contentType === "articles") {
            fetchArticles();
        } else if (contentType === "qna") {
            fetchQnas();
        } else if (contentType === "retreats") {
            fetchRetreats();
        } else if (contentType === "whatsHot") {
            fetchHotItems();

        }
    };

    useEffect(() => {
        fetchContent();
    }, [contentType, currentPage, selectedMonth, selectedYear, isAnswered]);

    const handleContentTypeChange = (value: string) => {
        setContentType(value as "articles" | "qna" | "retreats" | "retreats");
        setCurrentPage(1);
    };


    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
        }
    };

    const openArticlePreview = (articleId: string) => {
        window.open(
            `https://theshamanicpath.co.uk/articles/${articleId}`,
            "_blank"
        );
    };

    const openRetreatPage = (retreatId: string) => {
        window.open(
            `https://theshamanicpath.co.uk/retreats/${retreatId}`,
            "_blank"
        );
    };

    const handleArticleSelect = (article: Article) => {
        setSelectedArticle(article);
    };

    const handleQnaExpand = (id: string) => {
        if (expandedQna.id === id && expandedQna.expanded) {
            setExpandedQna({ id: "", expanded: false });
        } else {
            setExpandedQna({ id, expanded: true });
        }
    };

    const currentMonth = new Date().toLocaleString("en-US", {
        month: "long",
    });
    const ItemContent: React.FC<{ item: HotItem }> = ({ item }) => (
        <div className="flex-1 space-y-2 sm:space-y-3 order-2 lg:order-1 px-2 sm:px-0 ">
            <div
                className={`font-mono text-xs tracking-wider ${item.month === currentMonth
                    ? "inline-block px-4 py-2 rounded-2xl bg-[#fbf9f4] border text-[#f07930] border-[#f07930] font-bold"
                    : "text-gray-600"
                    }`}
            >
                WHAT'S HOT {item.month} {item.year}
            </div>

            <h2 className="text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-gray-900 font-primary ">
                {item.title}
            </h2>

            <p className="font-secondary text-sm sm:text-base text-gray-600 leading-relaxed">
                {item.description}
            </p>

            <Link href={`/hot/${item._id}`} target="_blank" rel="noopener noreferrer">
                <button className="text-base mt-6 lg:mt-4 lg:text-base tracking-wider font-mono hover:text-white transition-colors bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800">
                    READ MORE →
                </button>
            </Link>
        </div>
    );

    const ItemImage: React.FC<{ item: HotItem; index: number }> = ({
        item,
    }) => (
        <div className="w-full lg:w-64 h-[25vh] sm:h-[20vh] lg:h-[30vh] bg-gray-100 flex-shrink-0 order-1 lg:order-2 relative">
            <img
                src={item.coverImage}
                alt={item.title}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            />
        </div>
    );
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">Every Months Release</h1>
            <Tabs
                defaultValue="articles"
                value={contentType}
                onValueChange={handleContentTypeChange}
                className="w-full mb-6"
            >
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-4">
                    <TabsTrigger value="articles">Articles</TabsTrigger>
                    <TabsTrigger value="qna">Q&A</TabsTrigger>
                    <TabsTrigger value="retreats">Retreats</TabsTrigger>
                    <TabsTrigger value="whatsHot">WhatsHot</TabsTrigger>
                </TabsList>
            </Tabs>

            <div className="flex flex-wrap gap-4 mb-8 justify-center">
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Month" />
                    </SelectTrigger>
                    <SelectContent>
                        {months.map((month) => (
                            <SelectItem key={month} value={month}>
                                {qnamonth[parseInt(month) - 1]}

                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                        {years.map((year) => (
                            <SelectItem key={year} value={year}>
                                {year}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {contentType === "qna" && (
                    <Select
                        value={isAnswered ? "true" : "false"}
                        onValueChange={(value) => setIsAnswered(value === "true")}
                    >
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="true">Answered</SelectItem>
                            <SelectItem value="false">Unanswered</SelectItem>
                        </SelectContent>
                    </Select>
                )}
            </div>

            {contentType === "articles" && (
                <>
                    {articles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {articles.map((article) => (
                                <Card
                                    key={article._id}
                                    className="overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow"
                                >
                                    <div className="h-48 overflow-hidden">
                                        <img
                                            src={
                                                article.backgroundImageUrl || "/api/placeholder/400/200"
                                            }
                                            alt={article.heading}
                                            className="w-full h-full object-cover transition-transform hover:scale-105"
                                        />
                                    </div>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="line-clamp-2">
                                            {article.heading}
                                        </CardTitle>
                                        <p className="text-sm text-gray-500">
                                            By {article.author}
                                        </p>
                                    </CardHeader>
                                    <CardContent className="flex-grow">
                                        <p className="text-gray-700 line-clamp-3">
                                            {article.content.substring(0, 150)}...
                                        </p>
                                    </CardContent>
                                    <CardFooter className="flex justify-between pt-2">
                                        <Button
                                            variant="outline"
                                            onClick={() => handleArticleSelect(article)}
                                        >
                                            Read More
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            onClick={() => openArticlePreview(article._id)}
                                            className="text-primary flex items-center gap-1"
                                        >
                                            <ExternalLink size={16} />
                                            Preview
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-500">
                                {loading
                                    ? "Loading articles..."
                                    : "No articles found for the selected filters."}
                            </p>
                        </div>
                    )}
                </>
            )}
            {contentType === "qna" && (
                <>
                    {qnas.length > 0 ? (
                        <div className="flex flex-col gap-6 mb-8">
                            {qnas.map((qna) => (
                                <Card
                                    key={qna._id}
                                    className="overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8 p-6">
                                        {/* Left side - Image */}
                                        <div className="relative w-full lg:w-auto lg:flex-shrink-0">
                                            <img
                                                loading="lazy"
                                                src="/images/ask/ask.jpg"
                                                alt="Shaman Icon"
                                                className="w-full lg:w-[300px] h-[200px] object-cover rounded-md overflow-hidden object-top"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50 rounded-md"></div>
                                        </div>

                                        {/* Right side - Content */}
                                        <div className="flex-grow">
                                            {/* Header row */}
                                            <div className="font-mono uppercase text-gray-400 text-xs">
                                                <span>
                                                    By {qna.firstname ? qna.firstname : ""}{" "}
                                                    {qna.lastname ? qna.lastname : ""}
                                                    {!qna.firstname && !qna.lastname
                                                        ? "ANONYMOUS"
                                                        : ""}
                                                    {qna.city && qna.country
                                                        ? ` • ${qna.city}, ${qna.country}`
                                                        : ""}
                                                </span>
                                            </div>

                                            <p className="text-gray-800 text-lg font-medium tracking-tight mt-4">
                                                <span>{qna.question}</span>
                                            </p>

                                            {qna.isAnswered && qna.answer && (
                                                <div className="mt-4">
                                                    <p className="text-sm tracking-tight text-gray-600">
                                                        {expandedQna.id === qna._id &&
                                                            expandedQna.expanded ? (
                                                            <>
                                                                <span className="block transition-opacity duration-500 ease-in-out opacity-100">
                                                                    {qna.answer}
                                                                </span>
                                                                <Button
                                                                    variant="link"
                                                                    className="p-0 h-auto text-blue-900 font-normal mt-2"
                                                                    onClick={() => handleQnaExpand(qna._id)}
                                                                >
                                                                    View less
                                                                </Button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <span className="relative block transition-opacity duration-500 ease-in-out opacity-100">
                                                                    {qna.answer.substring(0, 400)}...
                                                                    <span className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent"></span>
                                                                </span>
                                                                <Button
                                                                    variant="link"
                                                                    className="p-0 h-auto text-blue-800 font-normal mt-2"
                                                                    onClick={() => handleQnaExpand(qna._id)}
                                                                >
                                                                    View more
                                                                </Button>
                                                            </>
                                                        )}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-500">
                                {loading
                                    ? "Loading Q&As..."
                                    : "No Q&As found for the selected filters."}
                            </p>
                        </div>
                    )}
                </>
            )}
            {contentType === "retreats" && (
                <>
                    {retreats && retreats.length > 0 ? (
                        <section className=" mt-4">
                            <div className="container mx-auto px-4">
                                {retreats && retreats.length > 0 ? (
                                    <div className="mx-auto grid grid-cols-3 gap-y-10">

                                        {retreats.map((retreat, index) => (
                                            <div key={index} className="px-4 group">
                                                <div className="relative h-[450px] overflow-hidden">
                                                    <div
                                                        className="absolute inset-0 w-full h-full bg-cover bg-center transform transition-transform duration-700 group-hover:scale-110"
                                                        style={{
                                                            backgroundImage: `url('${retreat.imgUrl}')`,
                                                        }}
                                                    >
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                                                    </div>

                                                    <div className="relative h-full flex flex-col justify-between p-8 text-white">
                                                        <div className="space-y-4">
                                                            <div className="">
                                                                <h3 className="font-primary h-[30px] overflow-hidden text-3xl transform translate-y-[18rem] group-hover:h-full group-hover:translate-y-0 transition-transform duration-500">
                                                                    {retreat.inn}
                                                                </h3>
                                                            </div>
                                                            <div className="overflow-hidden">
                                                                <p className="font-primary-slim text-xl text-gray-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                                                    {retreat.location}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="max-w-md">
                                                            <p className="font-primary-slim text-sm leading-relaxed opacity-0 transform translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                                                {retreat.topPara[0].slice(0, 300)}
                                                            </p>
                                                        </div>

                                                        <div className="space-y-4">
                                                            <div className="h-[1px] w-0 bg-white group-hover:w-full transition-all duration-700"></div>
                                                            <div className="flex items-center justify-between">
                                                                <a
                                                                    href={retreat.website}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-sm uppercase tracking-wider hover:text-gray-300 transition-colors duration-300"
                                                                >
                                                                    Visit Website
                                                                </a>
                                                                <span className="text-sm font-primary-slim opacity-75">
                                                                    {retreat.number}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                    </div>
                                ) : (
                                    <div className="h-[450px] w-full flex items-center justify-center">
                                        <div className="relative h-full w-full flex items-center justify-center">
                                            <p className="text-center text-gray-600 font-primary text-xl md:text-2xl lg:text-3xl px-4">
                                                Our next series of transformative shamanic retreats is
                                                currently being planned.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </section>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-500">
                                {loading
                                    ? "Loading retreats..."
                                    : "No retreats found for the selected filters."}
                            </p>
                        </div>
                    )}
                </>
            )}
            {contentType === "whatsHot" && (<div className="mx-auto w-full ">
                <div className="space-y-16 max-w-5xl mx-auto px-4 py-16">
                    {hotItems.length === 0 ? (
                        <p className="text-center text-gray-600">
                            No hot items found for this period.
                        </p>
                    ) : (
                        hotItems.map((item: HotItem, index) => (
                            <div
                                key={item._id}
                                className="flex flex-col lg:flex-row gap-8 items-start group"
                            >
                                {index % 2 === 0 ? (
                                    <>
                                        <ItemImage item={item} index={index} />
                                        <ItemContent item={item} />
                                    </>
                                ) : (
                                    <>
                                        <ItemContent item={item} />
                                        <ItemImage item={item} index={index} />
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>)}

            {/* Pagination */}
            {totalPages > 1 && (
                <Pagination className="mt-8">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious
                                onClick={handlePrevPage}
                                className={
                                    currentPage === 1
                                        ? "pointer-events-none opacity-50"
                                        : "cursor-pointer"
                                }
                            />
                        </PaginationItem>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                            (page) => (
                                <PaginationItem key={page}>
                                    <PaginationLink
                                        isActive={currentPage === page}
                                        onClick={() => setCurrentPage(page)}
                                    >
                                        {page}
                                    </PaginationLink>
                                </PaginationItem>
                            )
                        )}

                        <PaginationItem>
                            <PaginationNext
                                onClick={handleNextPage}
                                className={
                                    currentPage === totalPages
                                        ? "pointer-events-none opacity-50"
                                        : "cursor-pointer"
                                }
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            )}

            <Dialog
                open={!!selectedArticle}
                onOpenChange={(open) => !open && setSelectedArticle(null)}
            >
                {selectedArticle && (
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold">
                                {selectedArticle.heading}
                            </DialogTitle>
                            <p className="text-sm text-gray-500">
                                By {selectedArticle.author}
                            </p>
                        </DialogHeader>

                        <div className="my-4">
                            <img
                                src={
                                    selectedArticle.backgroundImageUrl ||
                                    "/api/placeholder/800/400"
                                }
                                alt={selectedArticle.heading}
                                className="w-full h-64 object-cover rounded-md"
                            />
                        </div>

                        <DialogDescription className="text-sm text-gray-500 mb-4">
                            Article preview
                        </DialogDescription>

                        <div
                            dangerouslySetInnerHTML={{
                                __html: selectedArticle.htmlContent,
                            }}
                            className="prose max-w-none text-gray-800"
                        />

                        <div className="mt-6 flex justify-end">
                            <Button
                                onClick={() => openArticlePreview(selectedArticle._id)}
                                className="flex items-center gap-2"
                            >
                                <ExternalLink size={16} />
                                View Full Article
                            </Button>
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </div>
    );
}
