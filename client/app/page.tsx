import ZodiacSign from "@/components/astrology/zodiacSign";
import { HeroSection } from "@/components/homeClient/heroSection";
import { AboutShamanism } from "@/components/homeClient/aboutShamanism";
import { ArticlesContent } from "@/components/homeClient/articleContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Shamanic Path - Free Digital Magazine & Articles Platform",
  description: "Discover a world of knowledge with The Shamanic Path's free digital magazines and articles. Read insightful content on spirituality, astrology, and more.",
  keywords: [
    "digital magazine",
    "free articles",
    "shamanism",
    "spiritual content",
    "astrology",
    "online reading",
    "digital publication",
    "shamanic path"
  ],
  openGraph: {
    title: "The Shamanic Path - Digital Magazine Platform",
    description: "Access free digital magazines and articles on spirituality, astrology, and more.",
    url: "https://theshamanicpath.co.uk",
    siteName: "The Shamanic Path",
    images: [
      {
        url: "https://theshamanicpath.co.uk/_next/image?url=%2Fimages%2Fshared%2Fprimary_logo.png&w=96&q=75",
        width: 96,
        height: 96,
        alt: "The Shamanic Path Digital Magazine Platform",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Shamanic Path - Digital Magazine Platform",
    description: "Access free digital magazines and articles on spirituality, astrology, and more.",
    images: ["https://theshamanicpath.co.uk/_next/image?url=%2Fimages%2Fshared%2Fprimary_logo.png&w=96&q=75"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://theshamanicpath.co.uk",
  },
};

// JSON-LD Schema Markup
export const generateSchemaMarkup = () => {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://theshamanicpath.co.uk/#website",
        "url": "https://theshamanicpath.co.uk",
        "name": "The Shamanic Path",
        "description": "Free Digital Magazine & Articles Platform",
        "publisher": {
          "@type": "Organization",
          "name": "The Shamanic Path",
          "logo": {
            "@type": "ImageObject",
            "url": "https://theshamanicpath.co.uk/_next/image?url=%2Fimages%2Fshared%2Fprimary_logo.png&w=96&q=75",
            "width": 96,
            "height": 96
          }
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://theshamanicpath.co.uk/#webpage",
        "url": "https://theshamanicpath.co.uk",
        "name": "The Shamanic Path - Free Digital Magazine & Articles Platform",
        "isPartOf": {
          "@id": "https://theshamanicpath.co.uk/#website"
        },
        "about": {
          "@type": "Thing",
          "name": "Digital Magazine Platform"
        },
        "description": "Discover a world of knowledge with The Shamanic Path's free digital magazines and articles. Read insightful content on spirituality, astrology, and more.",
        "inLanguage": "en-GB"
      },
    ]
  };
};

const Page = () => {


  return (
    <><script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateSchemaMarkup())
      }}
    />
      <div className="flex flex-col min-h-screen w-full overflow-x-hidden">


        {/**Hero Section */}
        <HeroSection />
        <div>
          {/** Shamanism */}
          <AboutShamanism />

          {/** Articles Content */}
          <ArticlesContent />
          {/** Astrology Component */}
          <ZodiacSign />
        </div>
      </div>
    </>
  );
};


export default Page;
