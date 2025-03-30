// "use client";

// import React, { useEffect, useState } from "react";
// import { FaCircle } from "react-icons/fa";
// import Masonry from "react-responsive-masonry";
// import Image from "next/image";
// import axios from "axios";
// import { format } from "date-fns";
// import { enUS } from "date-fns/locale";
// import Link from "next/link";
// import { Book, FileText, Mic, Video, CircleChevronRight } from "lucide-react";
// import GifLoader from "@/components/ui/loader";
// // Constants for heights
// const heights = {
//   odd: {
//     mobile: "300px",
//     default: "450px",
//     xl: "400px",
//     "2xl": "450px",
//   },
//   even: {
//     mobile: "250px",
//     default: "350px",
//     xl: "300px",
//     "2xl": "350px",
//   },
//   bottom: {
//     oddMobile: "250px",
//     evenMobile: "250px",
//     odd: "311px",
//     even: "289px",
//     xl: {
//       odd: "290px",
//       even: "270px",
//     },
//   },
// };

// // Background colors for cards
// const bgColors = [
//   "#354A18",
//   "#118592",
//   "#611A5F",
//   "#2269B8",
//   "#354A18",
//   "#118592",
// ];

// // Helper function to convert numeric month to name
// const getMonthName = (monthNumber) => {
//   if (!monthNumber || monthNumber < 1 || monthNumber > 12) return "Unknown";

//   const months = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   return months[monthNumber - 1];
// };

// // Interface definitions
// export interface Article {
//   _id: string;
//   createdAt: string;
//   heading: string;
//   subHeading: string;
//   content: string;
//   backgroundImageUrl: string;
//   category: string;
//   author: string;
//   authorInfo: string;
//   authorBookImgUrl: string;
//   htmlContent: string;
//   month?: number;
//   year?: number;
// }

// interface Book {
//   _id: string;
//   bookName: string;
//   description: string;
//   imageUrl: string;
//   price: string;
//   availableOn: string;
//   link: string;
//   author: string;
// }

// // Sample books data
// const dummyBooks = [
//   {
//     _id: "book1",
//     bookName: "The Way of the Shaman",
//     description:
//       "Considered a foundational text in modern shamanic studies, Harner's book introduces core shamanism principles and provides practical exercises for beginners.",
//     imageUrl:
//       "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737453958976-51LfYqU4JIL._SY445_SX342_.jpg",
//     price: "£12.99 (Paperback)",
//     availableOn: "Available from all major books stores and online retailers.",
//     link: "https://www.amazon.com",
//     author: "Michael Harner",
//   },
//   {
//     _id: "book2",
//     bookName: "Shamanism: Archaic Techniques of Ecstasy",
//     description:
//       "This comprehensive study delves into shamanic traditions across various cultures, exploring rituals, symbols, and the role of shamans in society. Eliade's scholarly approach makes it a valuable resource for those seeking an in-depth understanding of shamanic practices.",
//     imageUrl:
//       "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737454068519-71HWmDBgkyL._SL1500_.jpg",
//     price: "£16.50 (Paperback)",
//     availableOn: "Available from all major book stores and online retailers.",
//     link: "https://www.amazon.com",
//     author: "Mircea Eliade",
//   },

//   {
//     _id: "book3",
//     bookName: "Spirit Hacking",
//     description:
//       "Shamanic Keys to Reclaim Your Personal Power, Transform Yourself, and Awaken by Shaman Durek. A sixth-generation shaman, Durek shares life-altering shamanic keys, allowing you to tap into your personal power 2 3 5 6. Through this book, you can banish fear and darkness from your life in favor of light, positivity, and strength2. Durek shares a rich legacy of ancient wisdom in a modern context, providing tools to navigate tumultuous times, helping you to emerge happier, lighter, and more vibrant than ever before 2 4.",
//     imageUrl: "https://m.media-amazon.com/images/I/81IV7sb5WyL._SX385_.jpg",
//     price: "£11.05 (Paperback)",
//     availableOn: "Available from all major book stores and online retailers.",
//     link: "https://www.amazon.com/Spirit-Hacking-Shaman-Durek-audiobook/dp/B07N8CP488/ref=sr_1_1?crid=MVJQR7QQDHO6&dib=eyJ2IjoiMSJ9.CpFqvTIKKaBUqWaGRutNqOsf8gPaZcC6wgwNAW-8Apf4924PGte09P8ey-90PkpEXO1836U8QNK6x61i_osrRG1gef_F66KNK-Vz66-NqC4nzCt3xY_nDAOnjI_gsgupqnWsoFcv_Rxbs31EGA8IRcOxk6rLzSToypextwUrTi3XDhMrw4BAdG8PAWYcEqmSB2bwUPBf2iyl20dcqQtZ16KO7utUakZnt_F0K4bagAA.BqS09nase8YSHlkwuhy-wiHz0N-HjsXXq77MjjaspZ0&dib_tag=se&keywords=spirit+hacking&qid=1739260518&sprefix=spir%2Caps%2C2300&sr=8-1",
//     author: "Shaman Durek",
//   },

//   {
//     _id: "book4",
//     bookName: "Shamanic Healing: Traditional Medicine for the Modern World.",
//     description:
//       "This book explores how shamanic healing can be applied in the modern world, connecting traditional techniques in an accessible way. It offers insights into the core principles of shamanic healing, including the interconnectedness of all things and the power of spiritual connection for healing and well-being.",
//     imageUrl: "https://m.media-amazon.com/images/I/71RwwYkopIL._SY522_.jpg",
//     price: "£14.98 (Paperback)",
//     availableOn: "Available from all major book stores and online retailers.",
//     link: "https://www.amazon.com/Shamanic-Healing-Traditional-Medicine-Modern/dp/1620553767/ref=sr_1_5?crid=3PYYN0JJHROBF&dib=eyJ2IjoiMSJ9.cuUBfkTTfFEVbY3fDBAXXT_WqMWcijcSjJt6FH1KVkEVRpf6IkFqM90AZLsDYAKxYAkaDf6paVMFL4D0MUlMd31gBZYNsgAkCEJv-T9dfC9K0Fi2VRcuUT5mfpWmMaBTV7jDrWv00HziXBoktTZokAt7tZUYFQI8fuMjM4LlxGq28-ZadEjfSTYIMjZgFud6AErtmdhLdX8n7je-gL41F2AkY0T7vU0K9NIJNpyALh0A2woXPXQLndq2X4VKTW1RIG3Lim4fl-L61ZCzm4c_Bu-PcMiZWt0PX1BahO5XA08Fo-WkxqrUFHtoDYGeMYnQ4P_5Q7aPqD8vMGgbeHgWWeDmeGtc3CVrVuewksy4jSzdPzQM9TLSMm_W8puS1mqINVjaT8Dq02_iIdprSHtRdZKMS-_PT0DDE4tKnArpQ0VQHwjwtLTfjxhBNk1pFgjP.k1_IlJ-bY57diUD3Kszqf9WS4NBWyv68ZJLjCksjqSM&dib_tag=se&keywords=shamanic+healing&qid=1739261551&sprefix=shamanichealing%2Caps%2C383&sr=8-5",
//     author: " Itzhak Beery",
//   },

//   {
//     _id: "book5",
//     bookName:
//       "Of Water and the Spirit: Ritual, Magic and Initiation in the Life of an African Shaman. ",
//     description:
//       "This book delves into the shamanic traditions of the Dagara people of West Africa, emphasizing the profound connection between humans and the natural elements. It shares a personal journey of initiation into shamanism, offering a unique perspective on ritual, magic, and the role of the shaman in community and spiritual life.",
//     imageUrl: "https://m.media-amazon.com/images/I/81DDehelEUL._SY522_.jpg",
//     price: "£14.22 (Hardcover)",
//     availableOn: "Available from all major book stores and online retailers.",
//     link: "https://www.amazon.com/Water-Spirit-Initiation-African-Compass/dp/0140194967/ref=sr_1_1?crid=2AEHWIUVNKZFV&dib=eyJ2IjoiMSJ9.Sxs-3xjPrbNS-kEVIDz5IqFyiiRy6_sONjHgxJlojWri7doTmLDiSg8i0ryLqWhj6rLHkV0AXmyqyz2RTouFRjwH-uhWKpoIPnu1pgw8sYd9w4lF_JZY4SvzCeqZ0SohqvPxroANcRsveoMWHWaACoTc6MMUvlFskOhySf9rdi5fQdLr73TEvzjFsx0dny99viDU5m5QcAD2zLFq0AtIeM6d_0GrNA9qyL3N344J7Js.1PVR88SLzWlt9TSBVzQu567Ybs6rm_261KjfQQhXT5A&dib_tag=se&keywords=off+water+and+the+spirit&qid=1739265694&sprefix=of+water+and+the+spir%2Caps%2C373&sr=8-1",
//     author: " Malidoma Patrice Some ",
//   },

//   {
//     _id: "book6",
//     bookName: "Soul Retrieval: Mending the Fragmented Self",
//     description:
//       "With warmth and compassion, Sandra Ingerman describes the dramatic results of combining soul retrieval with contemporary psychological concepts in this visionary work that revives the ancient shamanic tradition of soul retrieval for healing emotional and physical illness. This revised and updated edition includes a new afterword by the author.",
//     imageUrl: "https://m.media-amazon.com/images/I/71p4PIcWmqL._SL1360_.jpg",
//     price: "$9.99 (Paperback)",
//     availableOn: "Available from all major book stores and online retailers.",
//     link: "https://www.amazon.com/Soul-Retrieval-Mending-Fragmented-Self/dp/0061227862",
//     author: "Sandra Ingerman",
//   },
//   {
//     _id: "book7",
//     bookName:
//       "Awakening to the Spirit World: The Shamanic Path of Direct Revelation",
//     description:
//       "A comprehensive guide to the shamanic perspective on life, death, and the universe. This book provides practical techniques for connecting with the spirit realms, power animals, and spirit teachers. It includes traditional shamanic practices for healing and personal transformation.",
//     imageUrl: "https://m.media-amazon.com/images/I/71ec3KaFTVL._SL1490_.jpg",
//     price: "£17.99 (Paperback)",
//     availableOn: "Available from all major book stores and online retailers.",
//     link: "https://www.amazon.com/Awakening-Spirit-World-Shamanic-Revelation/dp/1591797500",
//     author: "Sandra Ingerman and Hank Wesselman",
//   },
// ];

// const Articles = () => {
//   const [articles, setArticles] = useState<Article[]>([]);
//   const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
//   const [activeItem, setActiveItem] = useState("Articles");
//   const [isLoading, setIsLoading] = useState(true);

//   // Updated to display "Month Issue, Year" format
//   const getIssueDisplay = (article) => {
//     // Default fallback
//     let displayText = "Latest Issue";

//     // Check if month is available
//     if (article.month) {
//       displayText = `${getMonthName(article.month)} Issue`;

//       // Add year if available with comma separator
//       if (article.year) {
//         displayText += `, ${article.year}`;
//       }
//     }

//     return displayText;
//   };

//   const fetchArticles = async () => {
//     setIsLoading(true);
//     try {
//       const currentMonth = new Date().getMonth() + 1;
//       const response = await axios.get(
//         `${process.env.BACKEND_BASE_URL}/articles`,
//         {
//           params: {
//             month: currentMonth,
//           },
//         }
//       );
//       const allArticles = response.data.articles;
//       setArticles(allArticles);
//       setFilteredArticles(allArticles);
//     } catch (error) {
//       console.error("Error fetching articles:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDataFetch = (item: string) => {
//     setActiveItem(item);
//     if (item === "Articles" && articles.length === 0) {
//       fetchArticles();
//     }
//   };

//   useEffect(() => {
//     handleDataFetch("Articles");
//   }, []);

//   const renderArticleContent = (article: Article, index: number) => {
//     const {
//       heading,
//       subHeading,
//       content,
//       author,
//       createdAt,
//       category,
//       backgroundImageUrl,
//       _id,
//     } = article;

//     return (
//       <Link href={`/articles/${_id}`} key={_id}>
//         <div className="w-full flex flex-col items-center rounded-md overflow-hidden hover:opacity-90 transition-opacity">
//           <Image
//             loading="lazy"
//             height={700}
//             width={700}
//             src={backgroundImageUrl}
//             alt={heading}
//             className="w-full object-center object-cover"
//             style={{
//               height:
//                 index % 2 === 0 ? heights.even.mobile : heights.odd.mobile,
//             }}
//           />
//           <div
//             className="button-content w-full px-4 pt-6 pb-8"
//             style={{
//               backgroundColor: bgColors[index % bgColors.length],
//               minHeight:
//                 index % 2 === 0
//                   ? heights.bottom.evenMobile
//                   : heights.bottom.oddMobile,
//             }}
//           >
//             {author && (
//               <p className="flex items-center text-xs text-gray-300 font-primary">
//                 <span className="block pr-2">{author}</span>
//                 <span className="block pr-2">
//                   <FaCircle size={4} />
//                 </span>
//                 <span className="block">
//                   {/* Month and year display */}
//                   {getIssueDisplay(article)}
//                 </span>
//               </p>
//             )}
//             <h2 className="text-gray-100 mt-3 text-lg font-primary font-semibold">
//               {heading} {subHeading && ` - ${subHeading}`}
//             </h2>
//             <p className="mt-4 text-sm text-gray-200">
//               {content && content.slice(0, 350)}...
//               <span className="text-blue-400"> more</span>
//             </p>
//             {category && (
//               <p className="font-mono uppercase text-[0.6rem] text-gray-800 py-1 px-2 rounded-lg mt-4 bg-gray-100 w-fit">
//                 {category}
//               </p>
//             )}
//           </div>
//         </div>
//       </Link>
//     );
//   };

//   const renderBookContent = (book: Book, index: number) => {
//     return (
//       <a
//         href={book.link}
//         target="_blank"
//         rel="noopener noreferrer"
//         key={book._id}
//         className="hover:opacity-90 transition-opacity"
//       >
//         <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
//           <Image
//             loading="lazy"
//             height={700}
//             width={700}
//             src={book.imageUrl}
//             alt={book.bookName}
//             className="w-full h-full object-center object-contain bg-[#e6f1f8]"
//             style={{
//               height:
//                 index % 2 === 0 ? heights.even.mobile : heights.odd.mobile,
//             }}
//           />
//           <div
//             className="button-content w-full px-4 pt-6 pb-8"
//             style={{
//               backgroundColor: bgColors[index % bgColors.length],
//               minHeight:
//                 index % 2 === 0
//                   ? heights.bottom.evenMobile
//                   : heights.bottom.oddMobile,
//             }}
//           >
//             <h2 className="text-gray-100 mt-3 text-lg font-primary font-semibold">
//               {book.bookName}
//             </h2>
//             <p className="mt-4 text-sm text-gray-200">
//               {book.description.slice(0, 200)}...
//             </p>
//             <div className="flex mt-4 items-center justify-start">
//               <p className="text-gray-100 font-semibold w-[255px]">
//                 {book.price}
//               </p>
//               <span className="block pr-2">
//                 <FaCircle size={4} className="text-[#cacaca]" />
//               </span>
//             </div>
//           </div>
//         </div>
//       </a>
//     );
//   };

//   const renderViewAllButton = () => {
//     const buttonConfig = {
//       Articles: {
//         href: "/articles/all",
//         text: "View All Articles",
//       },
//       Books: {
//         href: "/books/all",
//         text: "View All Books",
//       },
//     }[activeItem];

//     if (!buttonConfig) return null;

//     return (
//       <Link
//         href={buttonConfig.href}
//         className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200/10 hover:bg-gray-200/20 text-gray-200 rounded-full transition-all duration-300 font-primary text-lg backdrop-blur-sm border border-gray-200/20"
//       >
//         {buttonConfig.text}
//         <CircleChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
//       </Link>
//     );
//   };

//   return (
//     <div className="w-full min-h-screen">
//       <section className="relative w-full h-full flex justify-center">
//         <div
//           className="absolute inset-0 w-full min-h-screen"
//           style={{
//             backgroundImage: "url('/images/articles/article_bg.jpg')",
//             backgroundSize: "cover",
//           }}
//         >
//           <div className="absolute inset-0 bg-black opacity-80"></div>
//         </div>

//         <div className="z-10 w-full px-4 md:px-6 lg:w-[65%] xl:w-[60%] 2xl:w-[55%] mx-auto mt-28 lg:mt-[8rem] xl:mt-[9rem] 2xl:mt-[15rem]">
//           <h1 className="text-2xl md:text-4xl lg:text-[50px] xl:text-[50px] 2xl:text-[60px] ml-2 leading-tight lg:leading-[1] font-primary font-extrabold text-gray-300 mb-8 lg:mb-12 xl:mb-14 2xl:mb-16">
//             <span className="block">Discovering the Harmony</span>
//             <span className="block">Between Spirit and Nature</span>
//           </h1>

//           <div className="flex flex-wrap justify-start gap-2 md:gap-4 mb-8">
//             {[
//               { name: "Articles", icon: <FileText /> },
//               { name: "Books", icon: <Book /> },
//               { name: "Podcasts", icon: <Mic /> },
//               { name: "Videos", icon: <Video /> },
//             ].map((item) => (
//               <button
//                 key={item.name}
//                 onClick={() => handleDataFetch(item.name)}
//                 className={`px-3 py-1 md:px-4 md:py-2 border border-spacing-2 font-primary border-gray-300 font-bold rounded-full hover:bg-gray-300 hover:text-black transition-colors flex items-center gap-2 text-xs md:text-base ${
//                   activeItem === item.name
//                     ? "bg-gray-300 text-black"
//                     : "text-gray-300"
//                 }`}
//               >
//                 {item.icon}
//                 {item.name}
//               </button>
//             ))}
//           </div>

//           {isLoading ? (
//             <div className="flex justify-center items-center py-16">
//               <GifLoader />
//             </div>
//           ) : (
//             <>
//               {activeItem === "Articles" && (
//                 <>
//                   <div className="hidden lg:block">
//                     <Masonry columnsCount={2} gutter="1rem">
//                       {filteredArticles.length > 0 ? (
//                         filteredArticles.map((article, index) =>
//                           renderArticleContent(article, index)
//                         )
//                       ) : (
//                         <div className="text-gray-300 text-center w-full col-span-2">
//                           No articles published this month yet.
//                         </div>
//                       )}
//                     </Masonry>
//                   </div>
//                   <div className="lg:hidden">
//                     <div className="flex flex-col gap-6">
//                       {filteredArticles.length > 0 ? (
//                         filteredArticles.map((article, index) =>
//                           renderArticleContent(article, index)
//                         )
//                       ) : (
//                         <div className="text-gray-300 text-center w-full">
//                           No articles published this month yet.
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </>
//               )}

//               {activeItem === "Books" && (
//                 <>
//                   <div className="hidden lg:block">
//                     <Masonry columnsCount={2} gutter="1rem">
//                       {dummyBooks.map((book, index) =>
//                         renderBookContent(book, index)
//                       )}
//                     </Masonry>
//                   </div>
//                   <div className="lg:hidden">
//                     <div className="flex flex-col gap-6">
//                       {dummyBooks.map((book, index) =>
//                         renderBookContent(book, index)
//                       )}
//                     </div>
//                   </div>
//                 </>
//               )}
//             </>
//           )}

//           <div className="w-full flex justify-center mt-12 mb-16">
//             {renderViewAllButton()}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Articles;

"use client";

import React, { useEffect, useState } from "react";
import { FaCircle } from "react-icons/fa";
import Masonry from "react-responsive-masonry";
import Image from "next/image";
import Link from "next/link";
import { Book, FileText, Mic, Video, CircleChevronRight } from "lucide-react";
import GifLoader from "@/components/ui/loader";

// Import types and constants
import {
  Article,
  Book as BookType,
  bgColors,
  heights,
  dummyBooks,
  getIssueDisplay,
} from "@/app/services/articles/typesgetArticles";

// Import API service
import { fetchArticles } from "@/app/services/articles/articlesApi";

const Articles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [activeItem, setActiveItem] = useState("Articles");
  const [isLoading, setIsLoading] = useState(true);

  const handleDataFetch = async (item: string) => {
    setActiveItem(item);
    if (item === "Articles") {
      setIsLoading(true);
      try {
        const fetchedArticles = await fetchArticles();
        setArticles(fetchedArticles);
        setFilteredArticles(fetchedArticles);
      } catch (error) {
        console.error("Error in handleDataFetch:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    handleDataFetch("Articles");
  }, []);

  const renderArticleContent = (article: Article, index: number) => {
    const {
      heading,
      subHeading,
      content,
      author,
      category,
      backgroundImageUrl,
      _id,
    } = article;

    return (
      <Link href={`/articles/${_id}`} key={_id}>
        <div className="w-full flex flex-col items-center rounded-md overflow-hidden hover:opacity-90 transition-opacity">
          <Image
            loading="lazy"
            height={700}
            width={700}
            src={backgroundImageUrl}
            alt={heading}
            className="w-full object-center object-cover"
            style={{
              height:
                index % 2 === 0 ? heights.even.mobile : heights.odd.mobile,
            }}
          />
          <div
            className="button-content w-full px-4 pt-6 pb-8"
            style={{
              backgroundColor: bgColors[index % bgColors.length],
              minHeight:
                index % 2 === 0
                  ? heights.bottom.evenMobile
                  : heights.bottom.oddMobile,
            }}
          >
            {author && (
              <p className="flex items-center text-xs text-gray-300 font-primary">
                <span className="block pr-2">{author}</span>
                <span className="block pr-2">
                  <FaCircle size={4} />
                </span>
                <span className="block">{getIssueDisplay(article)}</span>
              </p>
            )}
            <h2 className="text-gray-100 mt-3 text-lg font-primary font-semibold">
              {heading} {subHeading && ` - ${subHeading}`}
            </h2>
            <p className="mt-4 text-sm text-gray-200">
              {content && content.slice(0, 350)}...
              <span className="text-blue-400"> more</span>
            </p>
            {category && (
              <p className="font-mono uppercase text-[0.6rem] text-gray-800 py-1 px-2 rounded-lg mt-4 bg-gray-100 w-fit">
                {category}
              </p>
            )}
          </div>
        </div>
      </Link>
    );
  };

  const renderBookContent = (book: BookType, index: number) => {
    return (
      <a
        href={book.link}
        target="_blank"
        rel="noopener noreferrer"
        key={book._id}
        className="hover:opacity-90 transition-opacity"
      >
        <div className="w-full flex flex-col items-center rounded-md overflow-hidden">
          <Image
            loading="lazy"
            height={700}
            width={700}
            src={book.imageUrl}
            alt={book.bookName}
            className="w-full h-full object-center object-contain bg-[#e6f1f8]"
            style={{
              height:
                index % 2 === 0 ? heights.even.mobile : heights.odd.mobile,
            }}
          />
          <div
            className="button-content w-full px-4 pt-6 pb-8"
            style={{
              backgroundColor: bgColors[index % bgColors.length],
              minHeight:
                index % 2 === 0
                  ? heights.bottom.evenMobile
                  : heights.bottom.oddMobile,
            }}
          >
            <h2 className="text-gray-100 mt-3 text-lg font-primary font-semibold">
              {book.bookName}
            </h2>
            <p className="mt-4 text-sm text-gray-200">
              {book.description.slice(0, 200)}...
            </p>
            <div className="flex mt-4 items-center justify-start">
              <p className="text-gray-100 font-semibold w-[255px]">
                {book.price}
              </p>
              <span className="block pr-2">
                <FaCircle size={4} className="text-[#cacaca]" />
              </span>
            </div>
          </div>
        </div>
      </a>
    );
  };

  const renderViewAllButton = () => {
    const buttonConfig = {
      Articles: {
        href: "/articles/all",
        text: "View All Articles",
      },
      Books: {
        href: "/books/all",
        text: "View All Books",
      },
    }[activeItem];

    if (!buttonConfig) return null;

    return (
      <Link
        href={buttonConfig.href}
        className="group flex items-center gap-2 px-8 py-3.5 bg-gray-200/10 hover:bg-gray-200/20 text-gray-200 rounded-full transition-all duration-300 font-primary text-lg backdrop-blur-sm border border-gray-200/20"
      >
        {buttonConfig.text}
        <CircleChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
      </Link>
    );
  };

  return (
    <div className="w-full min-h-screen">
      <section className="relative w-full h-full flex justify-center">
        <div
          className="absolute inset-0 w-full min-h-screen"
          style={{
            backgroundImage: "url('/images/articles/article_bg.jpg')",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-black opacity-80"></div>
        </div>

        <div className="z-10 w-full px-4 md:px-6 lg:w-[65%] xl:w-[60%] 2xl:w-[55%] mx-auto mt-28 lg:mt-[8rem] xl:mt-[9rem] 2xl:mt-[15rem]">
          <h1 className="text-2xl md:text-4xl lg:text-[50px] xl:text-[50px] 2xl:text-[60px] ml-2 leading-tight lg:leading-[1] font-primary font-extrabold text-gray-300 mb-8 lg:mb-12 xl:mb-14 2xl:mb-16">
            <span className="block">Discovering the Harmony</span>
            <span className="block">Between Spirit and Nature</span>
          </h1>

          <div className="flex flex-wrap justify-start gap-2 md:gap-4 mb-8">
            {[
              { name: "Articles", icon: <FileText /> },
              { name: "Books", icon: <Book /> },
              { name: "Podcasts", icon: <Mic /> },
              { name: "Videos", icon: <Video /> },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => handleDataFetch(item.name)}
                className={`px-3 py-1 md:px-4 md:py-2 border border-spacing-2 font-primary border-gray-300 font-bold rounded-full hover:bg-gray-300 hover:text-black transition-colors flex items-center gap-2 text-xs md:text-base ${
                  activeItem === item.name
                    ? "bg-gray-300 text-black"
                    : "text-gray-300"
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-16">
              <GifLoader />
            </div>
          ) : (
            <>
              {activeItem === "Articles" && (
                <>
                  <div className="hidden lg:block">
                    <Masonry columnsCount={2} gutter="1rem">
                      {filteredArticles.length > 0 ? (
                        filteredArticles.map((article, index) =>
                          renderArticleContent(article, index)
                        )
                      ) : (
                        <div className="text-gray-300 text-center w-full col-span-2">
                          No articles published this month yet.
                        </div>
                      )}
                    </Masonry>
                  </div>
                  <div className="lg:hidden">
                    <div className="flex flex-col gap-6">
                      {filteredArticles.length > 0 ? (
                        filteredArticles.map((article, index) =>
                          renderArticleContent(article, index)
                        )
                      ) : (
                        <div className="text-gray-300 text-center w-full">
                          No articles published this month yet.
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {activeItem === "Books" && (
                <>
                  <div className="hidden lg:block">
                    <Masonry columnsCount={2} gutter="1rem">
                      {dummyBooks.map((book, index) =>
                        renderBookContent(book, index)
                      )}
                    </Masonry>
                  </div>
                  <div className="lg:hidden">
                    <div className="flex flex-col gap-6">
                      {dummyBooks.map((book, index) =>
                        renderBookContent(book, index)
                      )}
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          <div className="w-full flex justify-center mt-12 mb-16">
            {renderViewAllButton()}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Articles;
