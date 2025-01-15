"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import axios from "axios";
import { toast } from "sonner";

interface AskShaman {
  _id?: string;
  firstname?: string;
  lastname?: string;
  country?: string;
  city?: string;
  email?: string;
  question: string;
  answer?: string;
  createdAt?: "";
}

const initalData: AskShaman = {
  firstname: "",
  lastname: "",
  country: "",
  city: "",
  email: "",
  question: "",
};

const AskShaman = () => {
  const [formData, setFormData] = useState<AskShaman>(initalData);
  const [isLoading, setIsLoading] = useState(false);
  const [qnas, setQnas] = useState([]);
  const [isExpanded, setIsExpanded] = useState({
    id: "",
    expanded: false,
  });

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    toast.loading("Submitting your question...");

    try {
      const response = await axios.post<AskShaman>(
        `${process.env.BACKEND_BASE_URL}/qna/`,
        formData
      );

      if (response.status === 201) {
        await fetchQnas();
        toast.dismiss();
        toast.success("Question submitted. You will be answered.");
      } else {
        toast.dismiss();
        toast.error("Failed to submit your question. Please try again.");
      }
    } catch (error) {
      toast.dismiss();
      toast.error("An error occurred. Please try again.");
      console.error("Error submitting question:", error);
    } finally {
      setIsLoading(false);
      setFormData(initalData);
    }
  };

  const fetchQnas = async () => {
<<<<<<< Updated upstream
    const response = await axios.post(
      `${process.env.BACKEND_BASE_URL}/qna/search`,
      {
        isAnswered: true,
        month: "February",
        year: "2024",
=======
    const currentMonth = new Date().toLocaleString("default", {
      month: "long",
    });
    const currentYear = new Date().getFullYear();

    const response = await axios.post(
      `${process.env.BACKEND_BASE_URL}/qna/search`,
      {
        month: currentMonth.toString(),
        year: currentYear.toString(),
        isAnswered: true,
>>>>>>> Stashed changes
      }
    );
    if (response.status === 200) {
      setQnas(response.data.data);
    }
  };

  useEffect(() => {
    fetchQnas();
  }, []);

  return (
    <>
      <div className="w-full">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex justify-center snap-start">
          <div
            className="absolute inset-0 w-full"
            style={{
              backgroundImage: "url('/images/ask/ask_shaman_bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 to-black"></div>
          </div>

          {/* Content */}
          <div className="z-10 mx-auto px-4">
            <div className="absolute left-[50%] translate-x-[-50%] w-[70%] bottom-[15%]">
              <h2 className=" text-white md:text-5xl lg:text-6xl mb-6 uppercase"></h2>
              <h2 className=" text-white md:text-5xl lg:text-6xl mb-[4rem] xl:mb-[2rem] 2xl:mb-[4rem] uppercase text-center">
                <span className="font-polysans text-4xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                  Ask{" "}
                </span>
                <span className="font-polysans text-4xl font-extrabold md:text-8xl xl:text-6xl 2xl:text-8xl">
                  The Shaman
                </span>
              </h2>
              <p className="font-inter text-white text-lg mx-auto leading-relaxed text-center w-full">
                Welcome to the New Year with Clarity, Healing, and Positive
                Change. As the New Year rolls in, many of us find ourselves
                filled with intentions for a fresh start whether it’s to get
                healthier, let go of emotional clutter, or simply approach life
                with a renewed sense of positivity. But how can we truly make
                meaningful changes that last? In this special Q&A, we explore
                how shamanic practices can support your personal transformation
                in the New Year. Our shamanic teacher who is a Master Yogi and
                Shaman and Editor, shares wisdom and guidance on how to release
                old patterns, embrace a positive mindset, and cultivate balance.
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="w-full my-[8rem] flex items-center snap-start ">
          <div className="container mx-auto px-4 max-w-[80%]">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 font-inter text-lg"
            >
              {/* Name Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-600">
                    Firstname
                  </label>
                  <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={handleInputChange}
                    placeholder="Enter your first name"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-700">
                    Lastname
                  </label>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleInputChange}
                    placeholder="Enter your last name"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Location Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-700">
                    Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="Enter your country"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-polysans font-normal mb-2 text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter your city"
                    className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="font-polysans font-normal mb-2 text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
                />
              </div>

              {/* Question */}
              <div className="flex flex-col">
                <label className="font-polysans font-normal mb-2 text-gray-700">
                  Question <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="question"
                  value={formData.question}
                  onChange={(e) => handleInputChange(e)}
                  placeholder="Type your question here..."
                  rows={6}
                  className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-start">
                <button
                  disabled={isLoading}
                  type="submit"
                  className="bg-[#F2842D] hover:bg-[#F2842D]/90 text-white px-4 py-3 rounded-[5px] font-polysans font-medium text-lg transition-colors flex items-center gap-1"
                >
                  {isLoading ? (
                    <span className="pb-[2px]">Sharing...</span>
                  ) : (
                    <span className="pb-[2px]">Share Your Query</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* QNA Section */}
        <section className="w-full">
          <div className="container mx-auto px-4 max-w-[80%]">
            {qnas.map((qna: AskShaman, index) => {
              const { _id, firstname, lastname, question, answer, createdAt } =
                qna;

              const { id, expanded } = isExpanded;

              return (
                <Card
                  key={index}
                  className="container px-[2rem] py-[2rem] mb-[2rem] shadow-sm hover:shadow-md transition-transform duration-300 ease-in-out cursor-pointer"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
                    {/* Left side - Image */}
                    <div className="relative w-full lg:w-auto lg:flex-shrink-0">
                      <img
                        loading="lazy"
                        src="/images/ask/ask.jpg"
                        alt="Shaman Icon"
                        className="w-full lg:w-[300px] h-[200px] object-cover rounded-[5px] overflow-hidden object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50 rounded-[5px]"></div>
                    </div>
                    {/* Right side - Content */}
                    <div className="flex-grow">
                      {/* Header row */}
                      <div className="font-mono uppercase text-gray-400 text-xs mt-1">
                        <span>
                          By {firstname ? firstname : ""}{" "}
                          {lastname ? lastname : ""}
                          {!firstname && !lastname ? "ANONYMOUS" : ""}
                        </span>
                      </div>

                      <p className="text-gray-800 text-base lg:text-lg font-medium tracking-tight mt-4">
                        <span>{question}</span>
                      </p>

                      <p className="text-lg mt-2">
                        <span className="text-sm tracking-tight text-gray-400">
                          {answer &&
                            answer.length > 0 &&
                            (_id === id && expanded && answer ? (
                              <>
                                <span className="block transition-opacity duration-500 ease-in-out opacity-100">
                                  {answer}
                                </span>
                                <button
                                  className="text-blue-900"
                                  onClick={() => {
                                    setIsExpanded({
                                      id: "",
                                      expanded: false,
                                    });
                                  }}
                                >
                                  View less
                                </button>
                              </>
                            ) : (
                              <>
                                <span className="relative block transition-opacity duration-500 ease-in-out opacity-100">
                                  {answer?.slice(0, 400)}...
                                  <span className="absolute bottom-0 left-0 right-0 h-[3rem] bg-gradient-to-t from-white to-transparent"></span>
                                </span>
                                <button
                                  className="text-blue-800 font-normal"
                                  onClick={() => {
                                    setIsExpanded({
                                      id: _id || "",
                                      expanded: true,
                                    });
                                  }}
                                >
                                  View more
                                </button>
                              </>
                            ))}
                        </span>
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}

            {/* todo: use lazy loading for loading more forms
            <div className="flex justify-center py-8">
              <button className="font-polysans-median text-gray-700 flex items-center gap-2 hover:text-[#F2842D] transition-colors">
                <span className="text-lg">View More</span>
                <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                  <FaLongArrowAltRight />
                </div>
              </button>
            </div> */}
          </div>
        </section>
      </div>
    </>
  );
};

export default AskShaman;
