"use client"
import React, { useState, useRef, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

interface PageCounterProps {
  current: number;
  total: number;
}

const Pages: React.FC = () => {
    const [numPages, setNumPages] = useState<number>(0);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [loading, setLoading] = useState(false);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const bookRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const PDF_URL = '/dummy.pdf';
    // const PDF_URL = 'https://shamanism-bucket.s3.us-east-1.amazonaws.com/magazines/1735381274174-Softwarica+Brochure.pdf '

    useEffect(() => {
        if (typeof window !== "undefined") {
            pdfjs.GlobalWorkerOptions.workerSrc = `/pdf.worker.min.mjs`;
        }
    }, [])

    const Loading: React.FC = () => (
      <div className="flex items-center justify-center h-[600px] w-full">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );

    const PageCounter: React.FC<PageCounterProps> = ({ current, total }) => (
      <div className={clsx(
        "px-4 py-2 bg-white rounded-full  w-[90px]",
        "font-mono text-sm tracking-wide"
      )}>
        {current} / {total}
      </div>
    );

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                const containerWidth = containerRef.current.offsetWidth;
                const containerHeight = containerRef.current.offsetHeight;
                const isLargeScreen = window.innerWidth >= 1024; 

                const widthScale = isLargeScreen ? 0.35 : 0.45; 
                let width = containerWidth * widthScale;
                let height = containerHeight * 0.8; 

                const aspectRatio = 0.707; 
                if (width / height > aspectRatio) {
                    width = height * aspectRatio;
                } else {
                    height = width / aspectRatio;
                }

                if (isLargeScreen) {
                    width = Math.min(width, 500); 
                    height = width / aspectRatio;
                }

                setDimensions({ width, height });
            }
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
        setNumPages(numPages);
        setLoading(false);
    };

    const nextPage = () => {
        if (bookRef.current && pageNumber < numPages) {
            bookRef.current.pageFlip().flipNext();
            setPageNumber(prev => Math.min(numPages, prev + 2));
        }
    };

    const prevPage = () => {
        if (bookRef.current && pageNumber > 1) {
            bookRef.current.pageFlip().flipPrev();
            setPageNumber(prev => Math.max(1, prev - 2));
        }
    };

    const onFlip = (e: any) => {
        setPageNumber(e.data + 1);
    };

    const pages = Array.from(new Array(numPages), (_, index) => (
        <div key={index + 1} className="bg-white shadow-lg overflow-hidden" style={{ width: dimensions.width, height: dimensions.height }}>
            <Page
                pageNumber={index + 1}
                width={dimensions.width}
                height={dimensions.height}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="w-full h-full"
            />
        </div>
    ));

    const onDocumentLoadError = (err: Error) => {
        setLoading(false);
        console.error('PDF load error:', err);
    };

    return (
        <div ref={containerRef} className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 relative w-screen">
            <div className="w-full flex justify-center">
                <div className="relative flex flex-col items-center w-full">
                    {loading && <Loading />}
                    <Document
                        file={PDF_URL}
                        onLoadSuccess={onDocumentLoadSuccess}
                        loading={<Loading />}
                        onLoadError={onDocumentLoadError}
                        className="flex justify-center w-full"
                    >
                        <div className="flex justify-center w-full md:mt-[150px]">
                            <HTMLFlipBook
                                width={dimensions.width}
                                height={dimensions.height}
                                size="stretch"
                                minWidth={dimensions.width}
                                maxWidth={dimensions.width}
                                minHeight={dimensions.height}
                                maxHeight={dimensions.height}
                                showCover={true}
                                maxShadowOpacity={0.5}
                                className="book-render"
                                ref={bookRef}
                                onFlip={onFlip}
                                useMouseEvents={true}
                                flippingTime={300}
                                usePortrait={window.innerWidth < 768}
                                startPage={0}
                                drawShadow={true}
                                autoSize={true}
                                mobileScrollSupport={true}
                                clickEventForward={true}
                                swipeDistance={30}
                                showPageCorners={true}
                                style={{ backgroundColor: 'rgb(243 244 246 / var(--tw-bg-opacity))' }}
                                startZIndex={0}
                                disableFlipByClick={false}
                                
                            >
                                {pages}
                            </HTMLFlipBook>
                        </div>
                    </Document>

                    <div className="flex justify-center gap-4 py-2 bg-white/80 px-6 rounded-full shadow-lg backdrop-blur-sm z-10 mt-[20px]">
                        <button
                            onClick={prevPage}
                            className="p-2 rounded-full transition-colors disabled:opacity-50"
                            disabled={pageNumber <= 1}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <PageCounter current={pageNumber} total={numPages} />

                        <button
                            onClick={nextPage}
                            className="p-2 rounded-full transition-colors disabled:opacity-50"
                            disabled={pageNumber >= numPages}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pages;