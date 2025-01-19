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
  lastname: string;
  country: string;
  city: string;
  email: string;
  isAnswered: boolean;
  answer?: string;
  createdAt: string;
  __v: number;
}

const AllQnA = () => {
  const [qnas, setQnas] = useState<QnA[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isGridView, setIsGridView] = useState<boolean>(true);

  useEffect(() => {
    const fetchQnas = async () => {
      try {
        setLoading(true);
        const response = await axios.get<QnA[]>(
          `${process.env.BACKEND_BASE_URL}/qna`
        );
        setQnas(response.data);
      } catch (error) {
        console.error("Error fetching QnA data:", error);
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
    <div className="container mt-24 mx-auto p-4 md:p-10">
      {/* View toggle and header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Community Q&A</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Showing {qnas.length} Questions</span>
          <div className="flex gap-2">
            <button
              className={`p-2 rounded transition-colors ${
                isGridView
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setIsGridView(true)}
              aria-label="Grid View"
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              className={`p-2 rounded transition-colors ${
                !isGridView
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setIsGridView(false)}
              aria-label="List View"
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="flex h-96 justify-center items-center">
          <PuffLoader color="rgb(249 115 22)" />
        </div>
      ) : (
        <div
          className={
            isGridView
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {/* Rendering Q&A */}
          {qnas.map((qna) => (
            <Card
              key={qna._id}
              className={`overflow-hidden transition-all hover:shadow-lg
                ${isGridView ? "" : "flex flex-col md:flex-row"}`}
            >
              {/* Image */}
              <div
                className={`relative ${
                  !isGridView ? "md:w-72 flex-shrink-0" : ""
                }`}
              >
                <Image
                  width={800}
                  height={800}
                  src="/images/ask/ask.jpg"
                  alt="Q&A Cover"
                  className={`object-cover ${
                    isGridView ? "w-full h-48" : "w-full h-48 md:h-full"
                  }`}
                />
              </div>
              {/* Card Content */}
              <CardContent
                className={`p-6 flex flex-col gap-4 ${
                  !isGridView ? "flex-1" : ""
                }`}
              >
                {/* QnA Header Information */}
                <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>
                      {qna.firstname} {qna.lastname}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>
                      {qna.city}, {qna.country}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(qna.createdAt)}</span>
                  </div>
                </div>

                {/* Question */}
                <div>
                  <h3 className="font-semibold text-lg mb-2">Question:</h3>
                  <p className="text-gray-700">{qna.question}</p>
                </div>

                {/* Answer (if available) */}
                {qna.isAnswered && qna.answer && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Answer:</h3>
                    <p className="text-gray-700">{qna.answer}</p>
                  </div>
                )}

                {/* Status */}
                <div className="mt-auto pt-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      qna.isAnswered
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {qna.isAnswered ? "Answered" : "Pending"}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllQnA;
