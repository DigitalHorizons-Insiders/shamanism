import Link from 'next/link'
import Image from 'next/image'
import { FaCircle } from 'react-icons/fa'
import { format } from 'date-fns'
import { enUS } from 'date-fns/locale'

interface Article {
    _id: string
    backgroundImageUrl: string
    heading: string
    subHeading?: string
    author?: string
    authorInfo?: string
    authorBookImgUrl?: string
    htmlContent?: string
    content?: string
    category?: string
    createdAt: string
    updatedAt: string
    views: number
}

interface ArticlesResponse {
    articles: Article[]
}

async function getArticles(): Promise<Article[]> {
    const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/articles?limit=6`,
        {
            next: {
                revalidate: 3600 // Revalidate every hour
            }
        }
    )

    if (!response.ok) {
        throw new Error(`Failed to fetch articles: ${response.status}`)
    }

    const data: ArticlesResponse = await response.json()
    return data.articles
}

export async function ArticlesContent() {
    const articles = await getArticles()

    if (!articles || articles.length === 0) {
        return (
            <div className="w-full px-4 lg:px-0 py-8">
                <div className="w-[90%] 2xl:w-[80%] xl:w-[88%] mx-auto">
                    <p className="text-center text-gray-600">No articles available at the moment.</p>
                </div>
            </div>
        )
    }

    return (
        <section className="w-full px-4 lg:px-0 py-0 sm:py-0 md:py-0 lg:py-[0.1rem]">
            <div className="w-[90%] 2xl:w-[80%] xl:w-[88%] mx-auto my-8 lg:my-[5rem] xl:my-[5rem] 2xl:my-[10rem]">
                {/* Mobile View (Less than lg breakpoint) */}
                <div className="lg:hidden space-y-8">
                    {/* Featured Articles */}
                    {articles.slice(0, 2).map((article, index) => (
                        <Link
                            href={`/articles/${article._id}`}
                            key={index}
                            className="block mb-8 w-full"
                        >
                            <div className="flex flex-col sm:flex-row items-start">
                                <div className="w-full sm:w-[200px] h-[250px] sm:h-[200px] mb-4 sm:mb-0 sm:mr-4 overflow-hidden rounded-md">
                                    <Image
                                        width={400}
                                        height={300}
                                        src={article?.backgroundImageUrl || "/placeholder-image.jpg"}
                                        alt={article?.heading}
                                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                        sizes="(max-width: 640px) 100vw, 200px"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-primary font-medium mb-3 line-clamp-2">
                                        {article?.heading}
                                    </h3>
                                    <p className="flex items-center text-xs text-gray-500 font-primary mb-3">
                                        {article.author && (
                                            <>
                                                <span className="block pr-2">{article.author}</span>
                                                <span className="block pr-2">
                                                    <FaCircle size={4} />
                                                </span>
                                            </>
                                        )}
                                        <span className="block">
                                            {format(new Date(article.createdAt), "MMMM do, EEEE", {
                                                locale: enUS,
                                            })}
                                        </span>
                                    </p>
                                    <p className="text-sm font-secondary text-gray-600 line-clamp-3">
                                        {article?.content && (
                                            <>
                                                {typeof article.content === "string"
                                                    ? article.content.slice(0, 250)
                                                    : String(article.content).slice(0, 320)}
                                                <span className="text-[#F2842D] hover:text-[#F2842D]/80 hover:underline font-medium ml-1">
                                                    Read more
                                                </span>
                                            </>
                                        )}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {/* Secondary Articles */}
                    <div className="space-y-4">
                        {articles.slice(2, 6).map((article, index) => (
                            <Link
                                href={`/articles/${article._id}`}
                                key={index}
                                className="block w-full transition-transform duration-300 hover:scale-[1.01]"
                            >
                                <div className="w-full">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 w-[120px] h-[90px] overflow-hidden rounded-md mr-4">
                                            <Image
                                                width={120}
                                                height={90}
                                                src={article?.backgroundImageUrl || "/placeholder-image.jpg"}
                                                alt={article?.heading}
                                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                                sizes="(max-width: 640px) 120px"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <p className="flex items-center text-xs text-gray-500 font-primary mb-1">
                                                {article.author && (
                                                    <>
                                                        <span className="block pr-2">{article.author}</span>
                                                        <span className="hidden pr-2 2xl:inline">
                                                            <FaCircle size={4} />
                                                        </span>
                                                        <span className="hidden 2xl:inline">
                                                            {format(new Date(article.createdAt), "MMMM do, EEEE", {
                                                                locale: enUS,
                                                            })}
                                                        </span>
                                                    </>
                                                )}
                                            </p>
                                            <h3 className="text-base font-primary font-medium mt-1 text-gray-700 tracking-tight line-clamp-2">
                                                {article?.heading}
                                            </h3>
                                        </div>
                                    </div>
                                    <hr className="h-[1px] bg-gray-200 w-full my-4" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Desktop View (lg and above breakpoint) */}
                <div className="hidden lg:grid lg:grid-cols-[70%_30%] gap-8 xl:grid-cols-[62.5%_37%] 2xl:grid-cols-[70%_30%]">
                    {/* Left Column */}
                    <div className="flex flex-col lg:pr-2rem] 2xl:pr-[8rem]">
                        {articles.slice(0, 2).map((article, index) => (
                            <Link
                                href={`/articles/${article._id}`}
                                key={index}
                                className="block mb-8"
                            >
                                <div className="flex flex-col sm:flex-row items-start">
                                    <div className="flex-shrink-0 w-[200px] h-[200px] overflow-hidden rounded-md">
                                        <Image
                                            width={200}
                                            height={200}
                                            src={article.backgroundImageUrl}
                                            alt={article?.heading}
                                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                        />
                                    </div>
                                    <div className="mt-4 sm:mt-0 sm:ml-4 flex-1">
                                        <h3 className="text-xl lg:text-2xl font-primary font-medium mb-4 transition-colors">
                                            {article?.heading}
                                        </h3>
                                        <p className="flex items-center text-xs text-gray-500 font-primary mb-4">
                                            {article.author && (
                                                <>
                                                    <span className="block pr-2">{article?.author}</span>
                                                    <span className="block pr-2">
                                                        <FaCircle size={4} />
                                                    </span>
                                                </>
                                            )}
                                            <span className="block">
                                                {format(new Date(article?.createdAt), "MMMM do, EEEE", {
                                                    locale: enUS,
                                                })}
                                            </span>
                                        </p>
                                        <p className="text-sm lg:text-base font-secondary text-gray-600">
                                            {article?.content && (
                                                <>
                                                    {typeof article.content === "string"
                                                        ? article.content.slice(0, 320)
                                                        : String(article.content).slice(0, 320)}
                                                    <span className="text-[#F2842D] hover:text-[#F2842D]/80 hover:underline font-medium ml-1">
                                                        Read more
                                                    </span>
                                                </>
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col justify-start items-center">
                        {articles.slice(2, 6).map((article, index) => (
                            <Link
                                href={`/articles/${article._id}`}
                                key={index}
                                className="block w-full transition-transform duration-300 hover:scale-[1.01]"
                            >
                                <div className="w-full">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 w-[100px] h-[80px] overflow-hidden rounded-md">
                                            <Image
                                                width={100}
                                                height={80}
                                                src={article?.backgroundImageUrl}
                                                alt={article?.heading}
                                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                            />
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <p className="flex items-center text-xs text-gray-500 font-primary mb-1">
                                                {article.author && (
                                                    <>
                                                        <span className="block pr-2">{article?.author}</span>
                                                        <span className="hidden 2xl:inline">
                                                            <FaCircle size={4} />
                                                        </span>
                                                        <span className="hidden 2xl:inline">
                                                            {format(new Date(article?.createdAt), "MMMM do, EEEE", {
                                                                locale: enUS,
                                                            })}
                                                        </span>
                                                    </>
                                                )}
                                            </p>
                                            <h3 className="text-base lg:text-lg font-primary font-medium mt-1 text-gray-700 tracking-tight">
                                                {article?.heading}
                                            </h3>
                                        </div>
                                    </div>
                                    <hr className="h-[1px] bg-gray-200 w-full my-[1.5rem]" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}