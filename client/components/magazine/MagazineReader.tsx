"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import HTMLFlipBook from "react-pageflip";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Home,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { useMediaQuery } from "@/app/hooks/useMediaQuery";
import { debounce } from "lodash";

interface PageProps {
  number: number;
  image: string;
  alt?: string;
  priority?: boolean;
}

interface FlipBookRef {
  pageFlip: () => {
    flipNext: () => void;
    flipPrev: () => void;
    flip: (page: number) => void;
    getCurrentPageIndex: () => number;
  };
}

interface MagazineReaderProps {
  title: string;
  pages: string[];
  isLoading?: boolean;
  initialPage?: number;
  onPageChange?: (page: number) => void;
  className?: string;
  showZoomControls?: boolean;
  showProgress?: boolean;
  maxZoom?: number;
  minZoom?: number;
  error?: Error | null;
}

const Page = ({
  number,
  image,
  alt,
  priority = false,
  zoom = 100,
}: PageProps & { zoom?: number }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageDimensions, setImageDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  useEffect(() => {
    const img = new window.Image();
    img.src = image;
    img.onload = () => {
      setImageDimensions({ width: img.width, height: img.height });
    };
  }, [image]);

  return (
    <div
      ref={containerRef}
      className="page h-full w-full relative overflow-hidden"
      style={{
        transform: `scale(${zoom / 100})`,
        transformOrigin: "center center",
      }}
    >
      <div className="h-full w-full relative">
        <Image
          src={image}
          alt={alt || `Page ${number}`}
          width={imageDimensions.width}
          height={imageDimensions.height}
          quality={100}
          priority={priority || number <= 2}
          loading={priority || number <= 2 ? "eager" : "lazy"}
          className="absolute top-0 left-0 w-full h-full object-contain"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
      <div className="absolute bottom-4 right-4 text-sm text-white/90 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
        {number}
      </div>
    </div>
  );
};

export function MagazineReader({
  title,
  pages,
  isLoading = false,
  initialPage = 0,
  onPageChange,
  className,
  showZoomControls = true,
  showProgress = true,
  maxZoom = 200,
  minZoom = 50,
  error = null,
}: MagazineReaderProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [zoom, setZoom] = useState(100);
  const [internalError, setInternalError] = useState<Error | null>(error);
  const bookRef = useRef<FlipBookRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const calculateDimensions = useCallback(() => {
    // Get window dimensions, accounting for potential UI elements
    const width = window.innerWidth;
    const height = window.innerHeight - 200; // Subtract space for top and bottom bars

    // Typical magazine aspect ratio (3:4)
    const aspectRatio = 3 / 4;
    let calculatedWidth, calculatedHeight;

    // Calculate dimensions to fill the available space
    if (width / height > aspectRatio) {
      // Width is wider relative to height
      calculatedHeight = height;
      calculatedWidth = calculatedHeight * aspectRatio;
    } else {
      // Height is taller relative to width
      calculatedWidth = width;
      calculatedHeight = calculatedWidth / aspectRatio;
    }

    return {
      width: calculatedWidth,
      height: calculatedHeight,
    };
  }, [isFullscreen]);

  const memoizedPages = useMemo(() => {
    if (!Array.isArray(pages) || pages.length === 0) {
      setInternalError(new Error("No pages available"));
      return [];
    }
    return pages;
  }, [pages]);

  const toggleFullscreen = useCallback(() => {
    try {
      if (!document.fullscreenElement) {
        containerRef.current?.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      setInternalError(
        err instanceof Error ? err : new Error("Fullscreen error")
      );
    }
  }, []);

  const debouncedZoom = useMemo(
    () =>
      debounce((direction: "in" | "out") => {
        setZoom((prev) => {
          const newZoom = direction === "in" ? prev + 10 : prev - 10;
          return Math.min(Math.max(newZoom, minZoom), maxZoom);
        });
      }, 150),
    [minZoom, maxZoom]
  );

  const handlePageFlip = useCallback(
    (e: { data: number }) => {
      setCurrentPage(e.data);
      onPageChange?.(e.data);
    },
    [onPageChange]
  );

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        bookRef.current?.pageFlip().flipPrev();
      } else if (e.key === "ArrowRight") {
        bookRef.current?.pageFlip().flipNext();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("keydown", handleKeyDown);

    if (
      initialPage > 0 &&
      initialPage < memoizedPages.length &&
      bookRef.current?.pageFlip
    ) {
      bookRef.current.pageFlip()?.flip(initialPage);
    }

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("keydown", handleKeyDown);
      debouncedZoom.cancel();
    };
  }, [debouncedZoom, initialPage, memoizedPages.length]);

  if (isLoading || memoizedPages.length === 0) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold">Loading Magazine</h2>
          <Progress value={0} className="w-[200px]" />
        </div>
      </div>
    );
  }

  const progress = ((currentPage + 1) / memoizedPages.length) * 100;

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-col min-h-screen bg-gradient-to-b transition-all duration-500",
        isFullscreen
          ? "from-[#121212] to-[#1a1a1a]"
          : "from-gray-100 to-gray-50 ",
        className
      )}
    >
      <div className="flex-1 flex flex-col p-4">
        {/* Top Bar */}
        <div
          className={cn(
            "w-full max-w-7xl mx-auto rounded-xl mb-6 p-4",
            isFullscreen
              ? "bg-white/5"
              : "bg-white/80 backdrop-blur-sm shadow-sm"
          )}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className={cn(
                  "hover:bg-white/10",
                  isFullscreen ? "text-white" : "text-gray-700"
                )}
              >
                <Link href="/magazines">
                  <Home className="h-4 w-4" />
                </Link>
              </Button>
              <h1
                className={cn(
                  "text-xl font-semibold",
                  isFullscreen ? "text-white" : "text-gray-900"
                )}
              >
                {title}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              {showZoomControls && (
                <div className="hidden sm:flex items-center gap-2 mr-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => debouncedZoom("out")}
                    disabled={zoom <= minZoom}
                  >
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <span
                    className={cn(
                      "text-sm font-medium w-12 text-center",
                      isFullscreen ? "text-white" : "text-gray-900"
                    )}
                  >
                    {zoom}%
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => debouncedZoom("in")}
                    disabled={zoom >= maxZoom}
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </div>
              )}
              <Button
                variant="outline"
                size="icon"
                onClick={() => bookRef.current?.pageFlip().flipPrev()}
                disabled={currentPage === 0}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => bookRef.current?.pageFlip().flipNext()}
                disabled={currentPage === memoizedPages.length - 1}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={toggleFullscreen}>
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Book Container */}
        <div className="flex h-screen items-center justify-center overflow-hidden">
          <div
            className="transition-transform duration-300 origin-center"
            style={{
              transform: `scale(${zoom / 100})`,
              overflow: "visible",
            }}
          >
            <HTMLFlipBook
              width={calculateDimensions().width}
              height={calculateDimensions().height}
              size="stretch"
              minWidth={400} // Increased from 315
              maxWidth={1500} // Increased from 1200
              minHeight={600} // Increased from 400
              maxHeight={2000}
              maxShadowOpacity={0.3}
              showCover={true}
              mobileScrollSupport={true}
              onFlip={handlePageFlip}
              className="mx-auto"
              ref={bookRef}
              flippingTime={500}
              usePortrait={isMobile}
              startPage={initialPage}
              drawShadow={true}
              useMouseEvents={true}
              swipeDistance={30}
              showPageCorners={true}
              disableFlipByClick={false}
              style={{
                transform: isMobile ? "scale(0.9)" : "none",
              }}
            >
              {memoizedPages.map((page, index) => (
                <div key={index} className="h-full">
                  <Page
                    number={index + 1}
                    image={page}
                    alt={`Page ${index + 1} of ${title}`}
                    priority={index <= 2}
                    zoom={zoom}
                  />
                </div>
              ))}
            </HTMLFlipBook>
          </div>
        </div>

        {/* Bottom Bar */}
        {showProgress && (
          <div
            className={cn(
              "w-full max-w-7xl mx-auto mt-6 rounded-xl p-4",
              isFullscreen
                ? "bg-white/5"
                : "bg-white/80 backdrop-blur-sm shadow-sm"
            )}
          >
            <Progress value={progress} className="h-1 mb-2" />
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm gap-2">
              <span
                className={cn(
                  "font-medium",
                  isFullscreen ? "text-white" : "text-gray-700"
                )}
              >
                Page {currentPage + 1} of {memoizedPages.length}
              </span>
              <span
                className={cn(
                  "text-sm",
                  isFullscreen ? "text-white/70" : "text-gray-500"
                )}
              >
                {Math.round(progress)}% complete
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
