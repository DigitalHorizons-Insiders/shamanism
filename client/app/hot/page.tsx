import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";

export interface HotItem {
  _id: string;
  title: string;
  description: string;
  month: string;
  year: string;
  coverImage: string;
}

// metadata for better SEO
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "What's Hot | Trending Content This Month",
    description: "Discover the hottest trends, articles, and content curated for this month. Stay up-to-date with what's trending right now.",
    openGraph: {
      title: "What's Hot | Trending Content This Month",
      description: "Discover the hottest trends, articles, and content curated for this month. Stay up-to-date with what's trending right now.",
      type: "website",
      images: [
        {
          url: "/images/hot/background.jpg",
          width: 1200,
          height: 630,
          alt: "What's Hot Banner Image",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "What's Hot | Trending Content",
      description: "Discover the hottest trends, articles, and content curated for this month.",
      images: ["/images/hot/background.jpg"],
    },
    alternates: {
      canonical: "/hot",
    },
  };
}

export default async function WhatsHot() {
  const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  // Fetched hot items from API
  let hotItems: HotItem[] = [];
  let error: string | null = null;

  try {
    const response = await fetch(
      `${process.env.BACKEND_BASE_URL}/posts/getallposts`,
      {
        next: {
          revalidate: 3600 
        }
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch hot items');
    }

    hotItems = await response.json();
  } catch (err) {
    error = err instanceof Error ? err.message : 'An error occurred';
    console.error("Error fetching hot items:", error);
  }

  //JSON-LD schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "headline": "What's Hot This Month",
    "description": "Discover the hottest trends and content this month",
    "url": process.env.NEXT_PUBLIC_SITE_URL + "/hot",
    "datePublished": new Date().toISOString(),
    "dateModified": new Date().toISOString(),
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": hotItems.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `${process.env.NEXT_PUBLIC_SITE_URL}/hot/${item._id}`,
        "item": {
          "@type": "Article",
          "headline": item.title,
          "description": item.description,
          "image": item.coverImage,
          "datePublished": `${item.month} ${item.year}`
        }
      }))
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto w-full">
        {/* Hero Section */}
        <div className="relative h-[50vh] sm:h-[40vh] mb-8 sm:mb-12 flex justify-center snap-start">
          <div
            className="absolute inset-0 w-full"
            style={{
              backgroundImage: "url('/images/hot/background.jpg')",
              backgroundSize: "cover",
              backgroundAttachment: "fixed",
              backgroundPosition: "center center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-black"></div>
          </div>

          <div className="z-10 mx-auto px-4 w-full">
            <div className="absolute left-[50%] translate-x-[-50%] w-[90%] sm:w-[80%] md:w-[70%] bottom-[20%] sm:bottom-[30%]">
              <p className="text-gray-800 bg-white w-fit mx-auto px-2 py-1 rounded-lg font-mono text-sm sm:text-lg xl:text-xs 2xl:text-lg tracking-wider text-center mt-4 uppercase">
                Explore what&apos;s hot right now
              </p>
              <h1 className="text-gray-200 text-4xl sm:text-4xl lg:text-6xl mb-4 sm:mb-6 uppercase text-center mt-3 md:mt-0 xl:mt-1 2xl:mt-0">
                <span className="font-primary text-5xl sm:text-6xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                  What&apos;s{" "}
                </span>
                <span className="font-primary font-extrabold text-5xl sm:text-6xl lg:text-8xl xl:text-6xl 2xl:text-8xl">
                  Hot
                </span>
              </h1>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-16 max-w-5xl mx-auto px-4 py-16">
          {error ? (
            <div className="flex justify-center items-center min-h-[30vh]">
              <div className="text-center space-y-4">
                <p className="text-red-600">{error}</p>
                <form action={async () => {
                  'use server';
                  // This creates a server action to refresh the page
                  // Next.js 15 feature
                }}>
                  <button
                    className="px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"
                  >
                    Try Again
                  </button>
                </form>
              </div>
            </div>
          ) : hotItems.length === 0 ? (
            <p className="text-center text-gray-600">No hot items found for this period.</p>
          ) : (
            hotItems.map((item: HotItem, index: number) => (
              <div
                key={item._id}
                className="flex flex-col lg:flex-row gap-8 items-start group"
              >
                {index % 2 === 0 ? (
                  <>
                    {/* Item Image */}
                    <div className="w-full lg:w-64 h-[25vh] sm:h-[20vh] lg:h-[30vh] bg-gray-100 flex-shrink-0 order-1 lg:order-2 relative">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                        priority={index < 2}
                      />
                    </div>

                    {/* Item Content */}
                    <div className="flex-1 space-y-2 sm:space-y-3 order-2 lg:order-1 px-2 sm:px-0">
                      <div
                        className={`font-mono text-xs tracking-wider ${item.month === currentMonth
                            ? 'inline-block px-4 py-2 rounded-2xl bg-[#fbf9f4] border text-[#f07930] border-[#f07930] font-bold'
                            : 'text-gray-600'
                          }`}
                      >
                        WHAT&apos;S HOT {item.month} {item.year}
                      </div>

                      <h2 className="text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-gray-900 font-primary">
                        {item.title}
                      </h2>

                      <p className="font-secondary text-sm sm:text-base text-gray-600 leading-relaxed">
                        {item.description}
                      </p>

                      <Link href={`/hot/${item._id}`} prefetch={true}>
                        <button className="text-base mt-6 lg:mt-4 lg:text-base tracking-wider font-mono hover:text-white transition-colors bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800">
                          READ MORE →
                        </button>
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Item Content */}
                    <div className="flex-1 space-y-2 sm:space-y-3 order-2 lg:order-1 px-2 sm:px-0">
                      <div
                        className={`font-mono text-xs tracking-wider ${item.month === currentMonth
                            ? 'inline-block px-4 py-2 rounded-2xl bg-[#fbf9f4] border text-[#f07930] border-[#f07930] font-bold'
                            : 'text-gray-600'
                          }`}
                      >
                        WHAT&apos;S HOT {item.month} {item.year}
                      </div>

                      <h2 className="text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-gray-900 font-primary">
                        {item.title}
                      </h2>

                      <p className="font-secondary text-sm sm:text-base text-gray-600 leading-relaxed">
                        {item.description}
                      </p>

                      <Link href={`/hot/${item._id}`} prefetch={true}>
                        <button className="text-base mt-6 lg:mt-4 lg:text-base tracking-wider font-mono hover:text-white transition-colors bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800">
                          READ MORE →
                        </button>
                      </Link>
                    </div>

                    {/* Item Image */}
                    <div className="w-full lg:w-64 h-[25vh] sm:h-[20vh] lg:h-[30vh] bg-gray-100 flex-shrink-0 order-1 lg:order-2 relative">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                        priority={index < 2}
                      />
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}