"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { List, LayoutGrid, User, Calendar } from "lucide-react";
import { PuffLoader } from "react-spinners";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface QnA {
  _id: string;
  question: string;
  firstname: string;
  lastname?: string;
  createdAt: string;
  answer?: string;
  isAnswered: boolean;
}

const AllQnA = () => {
  const [isGridView, setIsGridView] = useState<boolean>(false);
  const [qnas, setQnas] = useState<QnA[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchQnas = async () => {
      try {
        setLoading(true);
        const response = await axios.post<{ success: boolean; data: QnA[] }>(
          `${process.env.BACKEND_BASE_URL}/qna/search`,
          { isAnswered: true}
        );

        if (response.data.success) {
          console.log(response.data.data)
          setQnas(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching QnAs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQnas();
  }, []);

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <main className="w-full min-h-screen bg-gray-50/50">
      {/* Increased top padding for better spacing */}
      <div className="container mx-auto px-4 pt-28 pb-16 max-w-6xl">
        {/* Refined sticky header with better visual separation */}
        <div className="flex justify-end items-center mb-8 sticky top-20 z-10 bg-gray-50/95 py-4 backdrop-blur-sm border-b">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600">
              {qnas.length} Questions
            </span>
            <div className="inline-flex bg-white rounded-lg shadow-sm border">
              <button
                className={cn(
                  "px-3 py-2 rounded-l-lg transition-all duration-200",
                  !isGridView
                    ? "bg-orange-500 text-white shadow-sm border-orange-500"
                    : "text-gray-600 hover:bg-gray-50"
                )}
                onClick={() => setIsGridView(false)}
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                className={cn(
                  "px-3 py-2 rounded-r-lg transition-all duration-200",
                  isGridView
                    ? "bg-orange-500 text-white shadow-sm border-orange-500"
                    : "text-gray-600 hover:bg-gray-50"
                )}
                onClick={() => setIsGridView(true)}
                aria-label="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-[60vh]">
            <PuffLoader color="rgb(249 115 22)" size={60} />
          </div>
        ) : (
          <div
            className={cn(
              "gap-6",
              isGridView
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                : "flex flex-col gap-8" // Increased gap for list view
            )}
          >
            {qnas.map((qna) => (
              <Card
              key={qna._id}
              className={cn(
                "overflow-hidden transition-all duration-300 hover:shadow-lg bg-white border-gray-100 cursor-pointer",
                isGridView
                  ? "flex flex-col max-w-sm mx-auto w-full"
                  : "flex flex-col md:flex-row max-w-4xl mx-auto w-full"
              )}
            >
                <div
                  className={cn(
                    "relative",
                    !isGridView
                      ? "md:w-52 flex-shrink-0 h-40 md:h-auto" // Slightly reduced dimensions
                      : "w-full aspect-[16/9]" // Fixed aspect ratio for grid view
                  )}
                >
                  <Image
                    src="/images/ask/ask.jpg"
                    alt="Q&A illustration"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    priority
                  />
                </div>

                <CardContent className="flex-1 p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>{qna.firstname} {qna.lastname || ""}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(qna.createdAt)}</span>
                    </div>
                  </div>

                  <h2 className="text-base font-semibold text-gray-900 mb-3 leading-relaxed">
                    {qna.question}
                  </h2>

                  {qna.isAnswered && qna.answer && (
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 hover:line-clamp-none transition-all duration-300">
                      {qna.answer}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default AllQnA;