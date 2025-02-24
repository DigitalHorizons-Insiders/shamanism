import Image from "next/image";
import Link from "next/link";
import { FaCircle } from "react-icons/fa";
import { CircleChevronRight } from "lucide-react";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";

interface ArticleProps {
    article: {
        _id: string;
        heading: string;
        subHeading?: string;
        content: string;
        author: string;
        createdAt: string;
        category: string;
        backgroundImageUrl: string;
    };
    index: number;
}

export function ArticleCard({ article, index }: ArticleProps) {
    const {
        _id,
        heading,
        subHeading,
        content,
        author,
        createdAt,
        category,
        backgroundImageUrl,
    } = article;

    return (
        <Link href={`/articles/${_id}`} >
            <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
                <Image
                    loading="lazy"
                    height={700}
                    width={700}
                    src={backgroundImageUrl}
                    alt={heading}
                    className="w-full object-center object-cover"
                    style={{
                        height: index % 2 === 0 ? heights.even.mobile : heights.odd.mobile,
                    }}
                />
                <div
                    className="button-content w-full px-4 pt-6 pb-8"
                    style={{
                        backgroundColor: bgColors[index % bgColors.length],
                        minHeight: index % 2 === 0 ? "250px" : "250px",
                    }}
                >
                    {author && (
                        <p className="flex items-center text-xs text-gray-300 font-primary">
                            <span className="block pr-2">{author}</span>
                            <span className="block pr-2">
                                <FaCircle size={4} />
                            </span>
                            <span className="block">
                                {format(new Date(createdAt), "MMMM do, EEEE", {
                                    locale: enUS,
                                })}
                            </span>
                        </p>
                    )}
                    <h2 className="text-gray-100 mt-3 text-lg font-primary font-semibold">
                        {heading} {subHeading && ` - ${subHeading}`}
                    </h2>
                    <p className="mt-4 text-sm text-gray-200">
                        {content && content.slice(0, 350)}...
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
}

interface BookProps {
    book: {
        _id: string;
        bookName: string;
        description: string;
        imageUrl: string;
        price: string;
        author: string;
        link: string;
    };
    index: number;
}

export function BookCard({ book, index }: BookProps) {
    const { bookName, description, imageUrl, price, author, link } = book;

    return (
        <a href={link} target="_blank" rel="noopener noreferrer">
            <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
                <Image
                    loading="lazy"
                    height={700}
                    width={700}
                    src={imageUrl}
                    alt={bookName}
                    className="w-full h-full object-center object-contain bg-[#e6f1f8]"
                    style={{
                        height: index % 2 === 0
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
                        minHeight: "250px",
                    }}
                >
                    <h2 className="text-gray-100 mt-3 text-lg font-primary font-semibold">
                        {bookName}
                    </h2>
                    <p className="mt-4 text-sm text-gray-200">
                        {description.slice(0, 200)}...
                    </p>
                    <div className="flex mt-4 items-center justify-start">
                        <p className="text-gray-100 font-semibold w-[255px]">{price}</p>
                        <span className="block pr-2">
                            <FaCircle size={4} className="text-[#cacaca]" />
                        </span>
                        <span className="block pr-2 text-[#cacaca] w-[40%]">{author}</span>
                    </div>
                </div>
            </div>
        </a>
    );
}

// Move these to a separate constants file
const bgColors = ["#354A18", "#118592", "#611A5F", "#2269B8", "#354A18", "#118592"];
const heights = {
    odd: {
        mobile: "300px",
        default: "450px",
    },
    even: {
        mobile: "250px",
        default: "350px",
    },
};

async function getArticles() {
    const res = await fetch(`${process.env.BACKEND_BASE_URL}/articles`, {
        next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch articles");
    const data = await res.json();
    return data.articles;
}

async function getBooks() {
    const dummyBooks = [
        {
            _id: "book1",
            bookName: "The Way of the Shaman",
            description: "Considered a foundational text in modern shamanic studies, Harner's book introduces core shamanism principles and provides practical exercises for beginners.  His anthropological insights offer a bridge between indigenous practices and contemporary spiritual seekers.",
            imageUrl: "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737453958976-51LfYqU4JIL._SY445_SX342_.jpg",
            price: "£12.99 (Paperback)",
            availableOn: "Available from all major books stores and online retailers.  Available on Amazon UK",
            link: "https://www.amazon.com",
            author: "Michael Harner"
        },
        {
            _id: "book2",
            bookName: "Shamanism: Archaic Techniques of Ecstasy",
            description: "This comprehensive study delves into shamanic traditions across various cultures, exploring rituals, symbols, and the role of shamans in society. Eliade's scholarly approach makes it a valuable resource for those seeking an in-depth understanding of shamanic practices.",
            imageUrl: "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737454068519-71HWmDBgkyL._SL1500_.jpg",
            price: "£16.50 (Paperback)",
            availableOn: "Available from all major book stores and online retailers.",
            link: "https://www.amazon.com",
            author: "Mircea Eliade"
        }
    ];
    return dummyBooks;
}

export default async function ArticleContent({ category }: { category: string }) {
    let content;

    if (category === "Articles") {
        content = await getArticles();
    } else if (category === "Books") {
        content = await getBooks();
    }

    if (!content) {
        return <div>No content available</div>;
    }

    return (
        <>
            {/* Desktop Masonry Layout */}
            <div className="hidden lg:block">
                <div className="columns-2 gap-4">
                    {content.map((item: any, index: number) =>
                        category === "Articles" ? (
                            <div key={item._id} className="break-inside-avoid mb-4">
                                <ArticleCard article={item} index={index} />
                            </div>
                        ) : (
                            <div key={item._id} className="break-inside-avoid mb-4">
                                <BookCard book={item} index={index} />
                            </div>
                        )
                    )}
                </div>
            </div>

            {/* Mobile List */}
            <div className="lg:hidden">
                <div className="flex flex-col gap-6">
                    {content.map((item: any, index: number) =>
                        category === "Articles" ? (
                            <ArticleCard key={item._id} article={item} index={index} />
                        ) : (
                            <BookCard key={item._id} book={item} index={index} />
                        )
                    )}
                </div>
            </div>

            {/* View All Button */}
            <div className="w-full flex justify-center mt-12 mb-16">
                <Link
                    href={`/${category.toLowerCase()}/all`}
                    className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200/10 hover:bg-gray-200/20 text-gray-200 rounded-full transition-all duration-300 font-primary text-lg backdrop-blur-sm border border-gray-200/20"
                >
                    View All {category}
                    <CircleChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
            </div>
        </>
    );
}