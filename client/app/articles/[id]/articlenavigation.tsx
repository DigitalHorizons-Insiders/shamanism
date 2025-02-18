"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AdjacentArticle {
  _id: string;
  heading: string;
  backgroundImageUrl: string;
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
    try {
      setIsNavigating(true);
      await router.push(`/articles/${articleId}`);
    } catch (error) {
      console.error('Navigation error:', error);
    } finally {
      setIsNavigating(false);
    }
  };

  return (
    <div className="w-full bg-gray-100 mt-12 py-8">
      <div className="max-w-[90%] xl:max-w-[70%] mx-auto flex justify-between items-center">
        {previous ? (
          <button
            type="button"
            onClick={() => handleNavigation(previous._id)}
            disabled={isNavigating}
            className="group flex items-center space-x-4 hover:opacity-70 transition-opacity disabled:opacity-50"
            aria-label="Previous Article"
          >
            <ChevronLeft className={`w-6 h-6 ${isNavigating ? 'opacity-50' : ''}`} />
            <div className="text-left">
              <div className="text-sm text-gray-500">Previous Article</div>
              <div className="text-lg font-semibold text-gray-900 line-clamp-1">
                {previous.heading}
              </div>
            </div>
          </button>
        ) : (
          <div className="w-[150px]" /> // Empty div with width to maintain spacing
        )}

        {next ? (
          <button
            type="button"
            onClick={() => handleNavigation(next._id)}
            disabled={isNavigating}
            className="group flex items-center space-x-4 hover:opacity-70 transition-opacity disabled:opacity-50"
            aria-label="Next Article"
          >
            <div className="text-right">
              <div className="text-sm text-gray-500">Next Article</div>
              <div className="text-lg font-semibold text-gray-900 line-clamp-1">
                {next.heading}
              </div>
            </div>
            <ChevronRight className={`w-6 h-6 ${isNavigating ? 'opacity-50' : ''}`} />
          </button>
        ) : (
          <div className="w-[150px]" /> // Empty div with width to maintain spacing
        )}
      </div>
    </div>
  );
};

export default ArticleNavigation;