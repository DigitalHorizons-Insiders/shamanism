"use client";

import { useRouter } from "next/navigation";
import { FileText, Book, Mic, Video } from "lucide-react";

const navigationItems = [
    { name: "Articles", icon: <FileText /> },
    { name: "Books", icon: <Book /> },
    { name: "Podcasts", icon: <Mic /> },
    { name: "Videos", icon: <Video /> },
];

export default function ArticleNavigation({ currentCategory }: { currentCategory: string }) {
    const router = useRouter();

    const handleNavigation = (category: string) => {
        router.push(`/articles?category=${category}`);
    };

    return (
        <div className="flex flex-wrap justify-start gap-2 md:gap-4 mb-8">
            {navigationItems.map((item) => (
                <button
                    key={item.name}
                    onClick={() => handleNavigation(item.name)}
                    className={`px-3 py-1 md:px-4 md:py-2 border border-spacing-2 font-primary border-gray-300 font-bold rounded-full hover:bg-gray-300 hover:text-black transition-colors flex items-center gap-2 text-xs md:text-base ${currentCategory === item.name ? "bg-gray-300 text-black" : "text-gray-300"
                        }`}
                >
                    {item.icon}
                    {item.name}
                </button>
            ))}
        </div>
    );
}
