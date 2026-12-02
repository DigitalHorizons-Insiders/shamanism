import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface AdjacentArticle {
  _id: string;
  heading: string;
  backgroundImageUrl: string | null;
}

interface ArticleNavigationProps {
  adjacentArticles: {
    next: AdjacentArticle | null;
    previous: AdjacentArticle | null;
  };
}

const ArticleNavigation: React.FC<ArticleNavigationProps> = ({ adjacentArticles }) => {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const { previous, next } = adjacentArticles || {};

  const handleNavigation = async (articleId: string) => {
    if (isNavigating) return;
    
    try {
      setIsNavigating(true);
      console.log(`Button navigation to article: ${articleId}`);
      router.push(`/articles/${articleId}`);
    } catch (error) {
      console.error('Navigation error:', error);
      setIsNavigating(false);
    }
  };

  if (!previous && !next) return null;

  return (
    <div className="w-full bg-gray-100 mt-8 py-4 sm:mt-12 sm:py-8">
      <div className="max-w-[95%] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 sm:max-w-[90%] xl:max-w-[70%]">
        {previous ? (
          <button
            type="button"
            onClick={() => handleNavigation(previous._id)}
            disabled={isNavigating}
            className="group flex items-center space-x-2 sm:space-x-4 hover:opacity-90 transition-all disabled:opacity-50 bg-white rounded-lg overflow-hidden shadow-md w-full sm:w-[300px]"
            aria-label="Previous Article"
          >
            <div className="relative w-16 h-16 sm:w-24 sm:h-24 bg-gray-200">
              {previous.backgroundImageUrl && (
                <Image
                  src={previous.backgroundImageUrl}
                  alt={previous.heading}
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex items-center p-2 sm:p-4 flex-1">
              <ChevronLeft className={`w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0 ${isNavigating ? 'opacity-50' : ''}`} />
              <div className="ml-2">
                <div className="text-xs sm:text-sm text-gray-500">Previous Article</div>
                <div className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2">
                  {previous.heading}
                </div>
              </div>
            </div>
          </button>
        ) : (
          <div className="w-full sm:w-[300px]" />
        )}

        {next ? (
          <button
            type="button"
            onClick={() => handleNavigation(next._id)}
            disabled={isNavigating}
            className="group flex items-center hover:opacity-90 transition-all disabled:opacity-50 bg-white rounded-lg overflow-hidden shadow-md w-full sm:w-[300px]"
            aria-label="Next Article"
          >
            <div className="flex items-center p-2 sm:p-4 flex-1 justify-end">
              <div className="mr-2 text-right">
                <div className="text-xs sm:text-sm text-gray-500">Next Article</div>
                <div className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2">
                  {next.heading}
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0 ${isNavigating ? 'opacity-50' : ''}`} />
            </div>
            <div className="relative w-16 h-16 sm:w-24 sm:h-24 bg-gray-200">
              {next.backgroundImageUrl && (
                <Image
                  src={next.backgroundImageUrl}
                  alt={next.heading}
                  fill
                  className="object-cover"
                />
              )}
            </div>
          </button>
        ) : (
          <div className="w-full sm:w-[300px]" />
        )}
      </div>

      {/* Swipe Instructions */}
      <div className="flex justify-center mt-4 text-sm text-gray-500">
        {(adjacentArticles?.next || adjacentArticles?.previous) && (
          <div className="flex items-center gap-2">
            <span></span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleNavigation;