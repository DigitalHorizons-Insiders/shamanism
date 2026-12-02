// "use client";

// import React, { useEffect, useState } from "react";
// import { Card } from "@/components/ui/card";
// import Link from "next/link";
// import axios from "axios";
// import { toast } from "sonner";
// import { ArrowRight } from "lucide-react";
// import { CircleChevronRight } from "lucide-react";

// interface AskShaman {
//   _id?: string;
//   firstname?: string;
//   lastname?: string;
//   country?: string;
//   city?: string;
//   email?: string;
//   question: string;
//   answer?: string;
//   createdAt?: "";
// }

// const initalData: AskShaman = {
//   firstname: "",
//   lastname: "",
//   country: "",
//   city: "",
//   email: "",
//   question: "",
// };

// const AskShaman = () => {
//   const [formData, setFormData] = useState<AskShaman>(initalData);
//   const [isLoading, setIsLoading] = useState(false);
//   const [qnas, setQnas] = useState([]);
//   const [isExpanded, setIsExpanded] = useState({
//     id: "",
//     expanded: false,
//   });

//   const handleInputChange = (
//     event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = event.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setIsLoading(true);
//     toast.loading("Submitting your question...");

//     try {
//       const response = await axios.post<AskShaman>(
//         `${process.env.BACKEND_BASE_URL}/qna/`,
//         formData
//       );

//       if (response.status === 201) {
//         await fetchQnas();
//         toast.dismiss();
//         toast.success("Question submitted. You will be answered.");
//       } else {
//         toast.dismiss();
//         toast.error("Failed to submit your question. Please try again.");
//       }
//     } catch (error) {
//       toast.dismiss();
//       toast.error("An error occurred. Please try again.");
//       console.error("Error submitting question:", error);
//     } finally {
//       setIsLoading(false);
//       setFormData(initalData);
//     }
//   };

//   const fetchQnas = async () => {
//     const currentMonth = new Date().toLocaleString("default", {
//       month: "long",
//     });
//     const currentYear = new Date().getFullYear();

//     const response = await axios.post(
//       `${process.env.BACKEND_BASE_URL}/qna/search`,
//       {
//         month: currentMonth.toString(),
//         year: currentYear.toString(),
//         isAnswered: true,
//       }
//     );
//     if (response.status === 200) {
//       setQnas(response.data.data);
//     }
//   };

//   useEffect(() => {
//     fetchQnas();
//   }, []);

//   return (
//     <>
//       <div className="w-full">
//         {/* Hero Section */}
//         <section className="relative h-screen w-full flex justify-center snap-start">
//           <div
//             className="absolute inset-0 w-full"
//             style={{
//               backgroundImage: "url('/images/ask/ask_shaman_bg.jpg')",
//               backgroundSize: "cover",
//               backgroundPosition: "center",

//               backgroundAttachment: "fixed",
//             }}
//           >
//             {/* Overlay */}
//             <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 to-black"></div>
//           </div>

//           {/* Content */}
//           <div className="z-10 mx-auto px-4 w-full">
//             <div className="absolute left-[50%] translate-x-[-50%] w-full px-4 sm:w-[70%] bottom-[15%]">
//               <h2 className="text-white mb-6 uppercase text-center">
//                 <span className="font-primary text-4xl sm:text-4xl md:text-8xl xl:text-6xl 2xl:text-8xl block sm:inline">
//                   Ask{" "}
//                 </span>
//                 <span className="font-primary text-4xl sm:text-4xl md:text-8xl xl:text-6xl 2xl:text-8xl font-extrabold">
//                   The Shaman
//                 </span>
//               </h2>
//               <p className="font-secondary text-white text-base sm:text-lg mx-auto leading-relaxed text-center w-full">
//                 Welcome to the New Year with Clarity, Healing, and Positive
//                 Change. As the New Year rolls in, many of us find ourselves
//                 filled with intentions for a fresh start whether it's to get
//                 healthier, let go of emotional clutter, or simply approach life
//                 with a renewed sense of positivity. But how can we truly make
//                 meaningful changes that last? In this special Q&A, we explore
//                 how shamanic practices can support your personal transformation
//                 in the New Year. Our shamanic teacher who is a Master Yogi and
//                 Shaman and Editor, shares wisdom and guidance on how to release
//                 old patterns, embrace a positive mindset, and cultivate balance.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Form Section */}
//         <section className="w-full my-8 sm:my-[8rem] flex items-center snap-start">
//           <div className="container mx-auto px-4 w-full sm:max-w-[80%]">
//             <form
//               onSubmit={handleSubmit}
//               className="space-y-4 sm:space-y-6 font-secondary text-lg"
//             >
//               {/* Name Row */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//                 <div className="flex flex-col">
//                   <label className="font-primary font-normal mb-2 text-gray-600">
//                     Firstname
//                   </label>
//                   <input
//                     type="text"
//                     name="firstname"
//                     value={formData.firstname}
//                     onChange={handleInputChange}
//                     placeholder="Enter your first name"
//                     className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
//                   />
//                 </div>
//                 <div className="flex flex-col">
//                   <label className="font-primary font-normal mb-2 text-gray-700">
//                     Lastname
//                   </label>
//                   <input
//                     type="text"
//                     name="lastname"
//                     value={formData.lastname}
//                     onChange={handleInputChange}
//                     placeholder="Enter your last name"
//                     className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
//                   />
//                 </div>
//               </div>

//               {/* Location Row */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//                 <div className="flex flex-col">
//                   <label className="font-primary font-normal mb-2 text-gray-700">
//                     Country
//                   </label>
//                   <input
//                     type="text"
//                     name="country"
//                     value={formData.country}
//                     onChange={handleInputChange}
//                     placeholder="Enter your country"
//                     className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
//                   />
//                 </div>
//                 <div className="flex flex-col">
//                   <label className="font-primary font-normal mb-2 text-gray-700">
//                     City
//                   </label>
//                   <input
//                     type="text"
//                     name="city"
//                     value={formData.city}
//                     onChange={handleInputChange}
//                     placeholder="Enter your city"
//                     className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
//                   />
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="flex flex-col">
//                 <label className="font-primary font-normal mb-2 text-gray-700">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   placeholder="Enter your email address"
//                   className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors"
//                 />
//               </div>

//               {/* Question */}
//               <div className="flex flex-col">
//                 <label className="font-primary font-normal mb-2 text-gray-700">
//                   Question <span className="text-red-500">*</span>
//                 </label>
//                 <textarea
//                   name="question"
//                   value={formData.question}
//                   onChange={handleInputChange}
//                   placeholder="Type your question here..."
//                   rows={6}
//                   className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors resize-none"
//                 />
//               </div>

//               {/* Submit Button */}
//               <div className="flex justify-start">
//                 <button
//                   disabled={isLoading}
//                   type="submit"
//                   className="w-full sm:w-auto bg-[#F2842D] hover:bg-[#F2842D]/90 text-white px-4 py-3 rounded-[5px] font-primary font-medium text-lg transition-colors flex items-center justify-center gap-1"
//                 >
//                   {isLoading ? (
//                     <span className="pb-[2px]">Sharing...</span>
//                   ) : (
//                     <span className="pb-[2px]">Share Your Query</span>
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </section>

//         {/* QNA Section */}
//         <section className="w-full">
//           <div className="container mx-auto px-4 w-full sm:max-w-[80%]">
//             {/* QNA Cards */}
//             <div className="mb-8">
//               {qnas.map((qna: AskShaman, index) => (
//                 <Card
//                   key={index}
//                   className="container px-4 sm:px-[2rem] py-4 sm:py-[2rem] mb-4 sm:mb-[2rem] shadow-sm hover:shadow-md transition-transform duration-300 ease-in-out cursor-pointer"
//                 >
//                   <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
//                     {/* Left side - Image */}
//                     <div className="relative w-full lg:w-auto lg:flex-shrink-0">
//                       <img
//                         loading="lazy"
//                         src="/images/ask/yogi-maharaj-ask.jpeg"
//                         alt="Shaman Icon"
//                         className="w-full h-[200px] lg:w-[300px] object-cover rounded-[5px] overflow-hidden"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50 rounded-[5px]"></div>
//                     </div>
//                     {/* Right side - Content */}
//                     <div className="flex-grow">
//                       {/* Header row */}
//                       <div className="font-mono uppercase text-gray-400 text-xs mt-1">
//                         <span>
//                           By {qna.firstname ? qna.firstname : ""}{" "}
//                           {qna.lastname ? qna.lastname : ""}
//                           {!qna.firstname && !qna.lastname ? "ANONYMOUS" : ""}
//                         </span>
//                       </div>

//                       <p className="text-gray-800 text-base lg:text-lg font-medium tracking-tight mt-4">
//                         <span>{qna.question}</span>
//                       </p>

//                       <p className="text-base lg:text-lg mt-2">
//                         <span className="text-sm tracking-tight text-gray-400">
//                           {qna.answer &&
//                             qna.answer.length > 0 &&
//                             (qna._id === isExpanded.id && isExpanded.expanded ? (
//                               <>
//                                 <span className="block transition-opacity duration-500 ease-in-out opacity-100">
//                                   {qna.answer}
//                                 </span>
//                                 <button
//                                   className="text-blue-900 mt-2"
//                                   onClick={() =>
//                                     setIsExpanded({
//                                       id: "",
//                                       expanded: false,
//                                     })
//                                   }
//                                 >
//                                   View less
//                                 </button>
//                               </>
//                             ) : (
//                               <>
//                                 <span className="relative block transition-opacity duration-500 ease-in-out opacity-100">
//                                   {qna.answer?.slice(0, 400)}...
//                                   <span className="absolute bottom-0 left-0 right-0 h-[3rem] bg-gradient-to-t from-white to-transparent"></span>
//                                 </span>
//                                 <button
//                                   className="text-blue-800 font-normal mt-2"
//                                   onClick={() =>
//                                     setIsExpanded({
//                                       id: qna._id || "",
//                                       expanded: true,
//                                     })
//                                   }
//                                 >
//                                   View more
//                                 </button>
//                               </>
//                             ))}
//                         </span>
//                       </p>
//                     </div>
//                   </div>
//                 </Card>
//               ))}
//             </div>

//             {/* View All button */}
//             <div className="flex justify-center mb-8 sm:mb-12 px-4">
//               <Link
//                 href="/ask/all"
//                 className="group w-full sm:w-auto backdrop-blur-sm bg-black/80 text-white/90 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-primary font-medium transition-all duration-500 flex items-center justify-center gap-3 border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 relative overflow-hidden"
//               >
//                 <span className="relative z-10">View All Questions</span>
//                 <CircleChevronRight className="w-6 h-6 text-white/80 group-hover:text-white transition-transform duration-500 group-hover:translate-x-1 relative z-10" />
//                 <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 via-black/50 to-gray-900/50 group-hover:via-gray-800/50 transition-all duration-500"></div>
//               </Link>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// };

// export default AskShaman;
"use client";

import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import axios from "axios";
import { toast } from "sonner";
import { CircleChevronRight } from "lucide-react";
import GifLoader from "@/components/ui/loader"; // Make sure this path is correct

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
  // Initial loading state is true by default
  const [isContentReady, setIsContentReady] = useState(false);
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
    try {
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
        }
      );
      if (response.status === 200) {
        setQnas(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching questions:", error);
      toast.error("Failed to load questions");
    } finally {
      // Set content as ready after fetching is complete
      setIsContentReady(true);
    }
  };

  useEffect(() => {
    // This ensures the loader shows immediately
    document.body.style.overflow = "hidden";
    
    // Fetch data
    fetchQnas();
    
    // Cleanup function to restore scrolling
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <>
      {/* Full-page loader that will show until content is ready */}
      {!isContentReady && (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
          <GifLoader width={300} height={300} text="Loading..." />
        </div>
      )}

      {/* Only render the main content when it's ready */}
      <div className={`w-full ${!isContentReady ? 'hidden' : ''}`}>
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
          <div className="z-10 mx-auto px-4 w-full">
            <div className="absolute left-[50%] translate-x-[-50%] w-full px-4 sm:w-[70%] bottom-[15%]">
              <h2 className="text-white mb-6 uppercase text-center">
                <span className="font-primary text-4xl sm:text-4xl md:text-8xl xl:text-6xl 2xl:text-8xl block sm:inline">
                  Ask{" "}
                </span>
                <span className="font-primary text-4xl sm:text-4xl md:text-8xl xl:text-6xl 2xl:text-8xl font-extrabold">
                  The Shaman
                </span>
              </h2>
              <p className="font-secondary text-white text-base sm:text-lg mx-auto leading-relaxed text-center w-full">
                Welcome to the New Year with Clarity, Healing, and Positive
                Change. As the New Year rolls in, many of us find ourselves
                filled with intentions for a fresh start whether it&apos;s to get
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
        <section className="w-full my-8 sm:my-[8rem] flex items-center snap-start">
          <div className="container mx-auto px-4 w-full sm:max-w-[80%]">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 sm:space-y-6 font-secondary text-lg"
            >
              {/* Name Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex flex-col">
                  <label className="font-primary font-normal mb-2 text-gray-600">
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
                  <label className="font-primary font-normal mb-2 text-gray-700">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex flex-col">
                  <label className="font-primary font-normal mb-2 text-gray-700">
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
                  <label className="font-primary font-normal mb-2 text-gray-700">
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
                <label className="font-primary font-normal mb-2 text-gray-700">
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
                <label className="font-primary font-normal mb-2 text-gray-700">
                  Question <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="question"
                  value={formData.question}
                  onChange={handleInputChange}
                  placeholder="Type your question here..."
                  rows={6}
                  className="p-3 rounded-lg border border-gray-200 focus:border-gray-300 outline-none transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-start">
                <button
                  disabled={isLoading}
                  type="submit"
                  className="w-full sm:w-auto bg-[#F2842D] hover:bg-[#F2842D]/90 text-white px-4 py-3 rounded-[5px] font-primary font-medium text-lg transition-colors flex items-center justify-center gap-1"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-5 h-5">
                        <GifLoader width={20} height={20} text="" />
                      </span>
                      <span className="pb-[2px]">Sharing...</span>
                    </div>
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
          <div className="container mx-auto px-4 w-full sm:max-w-[80%]">
            {/* QNA Cards */}
            <div className="mb-8">
              {qnas.length > 0 ? (
                qnas.map((qna: AskShaman, index) => (
                  <Card
                    key={index}
                    className="container px-4 sm:px-[2rem] py-4 sm:py-[2rem] mb-4 sm:mb-[2rem] shadow-sm hover:shadow-md transition-transform duration-300 ease-in-out cursor-pointer"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
                      {/* Left side - Image */}
                      <div className="relative w-full lg:w-auto lg:flex-shrink-0">
                        <img
                          loading="lazy"
                          src="/images/ask/yogi-maharaj-ask.jpeg"
                          alt="Shaman Icon"
                          className="w-full h-[200px] lg:w-[300px] object-cover rounded-[5px] overflow-hidden"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50 rounded-[5px]"></div>
                      </div>
                      {/* Right side - Content */}
                      <div className="flex-grow">
                        {/* Header row */}
                        <div className="font-mono uppercase text-gray-400 text-xs mt-1">
                          <span>
                            By {qna.firstname ? qna.firstname : ""}{" "}
                            {qna.lastname ? qna.lastname : ""}
                            {!qna.firstname && !qna.lastname ? "ANONYMOUS" : ""}
                          </span>
                        </div>

                        <p className="text-gray-800 text-base lg:text-lg font-medium tracking-tight mt-4">
                          <span>{qna.question}</span>
                        </p>

                        <p className="text-base lg:text-lg mt-2">
                          <span className="text-sm tracking-tight text-gray-400">
                            {qna.answer &&
                              qna.answer.length > 0 &&
                              (qna._id === isExpanded.id && isExpanded.expanded ? (
                                <>
                                  <span className="block transition-opacity duration-500 ease-in-out opacity-100">
                                    {qna.answer}
                                  </span>
                                  <button
                                    className="text-blue-900 mt-2"
                                    onClick={() =>
                                      setIsExpanded({
                                        id: "",
                                        expanded: false,
                                      })
                                    }
                                  >
                                    View less
                                  </button>
                                </>
                              ) : (
                                <>
                                  <span className="relative block transition-opacity duration-500 ease-in-out opacity-100">
                                    {qna.answer?.slice(0, 400)}...
                                    <span className="absolute bottom-0 left-0 right-0 h-[3rem] bg-gradient-to-t from-white to-transparent"></span>
                                  </span>
                                  <button
                                    className="text-blue-800 font-normal mt-2"
                                    onClick={() =>
                                      setIsExpanded({
                                        id: qna._id || "",
                                        expanded: true,
                                      })
                                    }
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
                ))
              ) : (
                <div className="flex justify-center items-center py-12">
                  <p className="text-gray-500 font-secondary text-lg">No questions have been answered yet.</p>
                </div>
              )}
            </div>

            {/* View All button */}
            <div className="flex justify-center mb-8 sm:mb-12 px-4">
              <Link
                href="/ask/all"
                className="group w-full sm:w-auto backdrop-blur-sm bg-black/80 text-white/90 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-primary font-medium transition-all duration-500 flex items-center justify-center gap-3 border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 relative overflow-hidden"
              >
                <span className="relative z-10">View All Questions</span>
                <CircleChevronRight className="w-6 h-6 text-white/80 group-hover:text-white transition-transform duration-500 group-hover:translate-x-1 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 via-black/50 to-gray-900/50 group-hover:via-gray-800/50 transition-all duration-500"></div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AskShaman;