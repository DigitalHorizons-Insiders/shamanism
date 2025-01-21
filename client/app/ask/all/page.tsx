"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { List, LayoutGrid, User, Calendar, MapPin } from "lucide-react";
import { PuffLoader } from "react-spinners";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface QnA {
  _id: string;
  question: string;
  firstname: string;
  lastname?: string;
  country: string;
  city: string;
  email: string;
  isAnswered: boolean;
  answer?: string;
  createdAt: string;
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
          {
            isAnswered: true,
          }
        );

        if (response.data.success) {
          setQnas(response.data.data);
        } else {
          console.error(
            "Failed to fetch QnAs: Response marked as unsuccessful"
          );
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
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
      <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center mb-6 gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
          <div className="flex gap-2">
            <button
              className={`p-2 rounded transition-colors ${
                !isGridView
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setIsGridView(false)}
              aria-label="List View"
            >
              <List className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              className={`p-2 rounded transition-colors ${
                isGridView
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setIsGridView(true)}
              aria-label="Grid View"
            >
              <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
          <span className="text-sm sm:text-base text-gray-600">
            Showing {qnas.length} Questions
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 sm:h-96 justify-center items-center">
          <PuffLoader color="rgb(249 115 22)" />
        </div>
      ) : (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
              : "flex flex-col gap-4"
          }
        >
          {qnas.map((qna) => (
            <Card
              key={qna._id}
              className={`overflow-hidden transition-all hover:shadow-lg
                ${isGridView ? "flex flex-col" : "flex flex-col sm:flex-row"}`}
            >
              <div
                className={`relative ${
                  !isGridView
                    ? "sm:w-40 md:w-44 lg:w-48 flex-shrink-0 h-32 sm:h-full"
                    : "w-full h-32 sm:h-40"
                }`}
              >
                <Image
                  src="/images/ask/ask.jpg"
                  alt="Q&A Cover"
                  width={320}
                  height={240}
                  className="object-cover w-full h-full"
                  priority={true}
                />
              </div>
              <CardContent 
                className={`p-4 sm:p-6 flex flex-col gap-3 flex-1`}
              >
                <div className="flex flex-wrap gap-2 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>
                      {qna.firstname} {qna.lastname || ""}
                    </span>
                  </div>

                  {qna.city && qna.country && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>
                        {qna.city}, {qna.country}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{formatDate(qna.createdAt)}</span>
                  </div>
                </div>

                <p className="text-base lg:text-lg font-medium tracking-tight text-gray-800">
                  {qna.question}
                </p>

                {qna.isAnswered && qna.answer && (
                  <p className="text-sm tracking-tight text-gray-400">
                    {qna.answer}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllQnA;