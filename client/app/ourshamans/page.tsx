// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import Head from "next/head";
// import ClientWrapper from "@/components/ClientWrapper";
// import shamansProfile from "./shamans.json";
// import { Card } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import GifLoader from "@/components/ui/loader"; // Import the GifLoader component

// interface ShamanProfile {
//   name: string;
//   tagline: string;
//   content: string[];
//   profileImage: string;
//   quote: string;
// }

// const OurShamans: React.FC = () => {
//   const [selectedShaman, setSelectedShaman] = useState<ShamanProfile | null>(
//     null
//   );
//   const [isContentReady, setIsContentReady] = useState(false);
//   const [isModalLoading, setIsModalLoading] = useState(false);

//   // Function to handle initial page loading
//   useEffect(() => {
//     // Disable scrolling during initial load
//     document.body.style.overflow = "hidden";

//     // Simulate loading time for images and content
//     const timer = setTimeout(() => {
//       setIsContentReady(true);
//       // Re-enable scrolling once content is loaded
//       document.body.style.overflow = "auto";
//     }, 1500); // Adjust the time as needed for your content to load

//     return () => {
//       clearTimeout(timer);
//       document.body.style.overflow = "auto";
//     };
//   }, []);

//   const openModal = (profile: ShamanProfile) => {
//     setIsModalLoading(true);
//     setSelectedShaman(profile);
//     // Simulate loading time for modal content
//     setTimeout(() => {
//       setIsModalLoading(false);
//     }, 800);
//   };

//   const closeModal = () => {
//     setSelectedShaman(null);
//   };

//   // SEO Schema markup
//   const schemaMarkup = {
//     "@context": "https://schema.org",
//     "@type": "ProfessionalService",
//     name: "The Shamanic Path - Wisdom Keepers",
//     description:
//       "Traditional healers and spiritual guides offering ancient wisdom and healing practices.",
//     provider: shamansProfile.map((shaman) => ({
//       "@type": "Person",
//       name: shaman.name,
//       description: shaman.tagline,
//       image: `/images/ourshamans/profiles/${shaman.profileImage}`,
//     })),
//   };

//   return (
//     <>
//       <Head>
//         <title>
//           Our Shamans | The Shamanic Path - Wisdom Keepers & Spiritual Guides
//         </title>
//         <meta
//           name="description"
//           content="Meet our renowned shamans and wisdom keepers. Discover ancient healing traditions, spiritual practices, and sacred ceremonies from experienced guides around the world."
//         />
//         <meta
//           name="keywords"
//           content="shamans, spiritual guides, wisdom keepers, healing traditions, sacred ceremonies, spiritual practices, shamanic wisdom"
//         />

//         {/* Open Graph tags */}
//         <meta property="og:title" content="Our Shamans | The Shamanic Path" />
//         <meta
//           property="og:description"
//           content="Experience ancient wisdom through our spiritual guides and healing practitioners."
//         />
//         <meta property="og:image" content="/images/ourshamans/background.png" />
//         <meta property="og:type" content="website" />

//         {/* Twitter Card tags */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta name="twitter:title" content="Our Shamans | The Shamanic Path" />
//         <meta
//           name="twitter:description"
//           content="Connect with authentic shamanic healers and wisdom keepers."
//         />
//         <meta
//           name="twitter:image"
//           content="/images/ourshamans/background.png"
//         />

//         {/* Schema.org markup */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
//         />
//       </Head>

//       {/* Full-page loader that shows until content is ready */}
//       {!isContentReady && (
//         <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
//           <GifLoader
//             width={300}
//             height={300}
//             text="Connecting with wisdom keepers..."
//           />
//         </div>
//       )}

//       <main
//         id="main-content"
//         role="main"
//         className={!isContentReady ? "hidden" : ""}
//       >
//         <ClientWrapper>
//           <section
//             className="relative h-[40vh] w-full flex justify-center snap-start"
//             aria-labelledby="main-heading"
//           >
//             <div
//               className="absolute inset-0 w-full h-full"
//               style={{
//                 backgroundImage: `url("/images/ourshamans/background.png")`,
//                 backgroundSize: "contain",
//                 backgroundPosition: "0% 100%",
//                 backgroundAttachment: "fixed",
//               }}
//               role="img"
//               aria-label="Shamanic background image"
//             >
//               <div className="absolute inset-0 bg-gradient-to-b from-gray-950/0 to-gray-900/80"></div>
//             </div>

//             <div className="absolute left-[50%] translate-x-[-50%] bottom-[15%]">
//               <p className="text-gray-100 text-base xl:text-xs 2xl:text-lg font-mono uppercase text-center">
//                 Wisdom Keepers: Shamans of the Sacred Path
//               </p>
//               <h1
//                 id="main-heading"
//                 className="text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center"
//               >
//                 <span className="font-primary text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
//                   Our{" "}
//                 </span>
//                 <span className="font-primary font-extrabold text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
//                   Shamans
//                 </span>
//               </h1>
//             </div>
//           </section>
//         </ClientWrapper>

//         <section
//           className="my-36 mb-28 max-w-7xl mx-auto"
//           aria-label="Introduction"
//         >
//           <div className="flex items-start">
//             <div className="w-[50%] rounded-lg lg:mr-12 xl:mr-3 2xl:mr-12">
//               <Image
//                 width={400}
//                 height={400}
//                 alt="Sacred shamanic ceremonies and healing traditions"
//                 src={"/images/ourshamans/first.jpg"}
//                 className="object-cover hidden lg:block mr-0 xl:ml-[10rem] 2xl:ml-0 rounded-lg object-center w-full h-full xl:w-[65%] 2xl:w-full 2xl:h-full"
//                 priority
//               />
//             </div>

//             <section className="flex h-fit justify-center flex-col lg:w-1/2 xl:w-[35%] 2xl:w-1/2">
//               <p className="text-xs xl:text-[9px] 2xl:text-xs font-secondary text-[#F2842D] uppercase">
//                 Wisdom Keepers
//               </p>
//               <h2 className="text-4xl xl:text-2xl 2xl:text-4xl font-primary font-semibold text-gray-800 mt-4 xl:mt-2 2xl:mt-4">
//                 Shamans of the Sacred Path
//               </h2>
//               <p className="font-secondary text-base xl:text-xs 2xl:text-base text-gray-600 mt-8 xl:mt-6 2xl:mt-8">
//                 The following profiles highlight the profound wisdom and healing
//                 traditions of some of the most revered shamans from around the
//                 world. Each of these spiritual leaders embodies a unique
//                 connection to the Earth, the sacred, and the ancient practices
//                 that have been passed down through generations. Whether from the
//                 high Andes of Peru, the Amazon rainforest, or the broader
//                 spiritual landscapes, their teachings and ceremonies offer
//                 profound insight into the deep relationship between humans and
//                 the natural world.
//               </p>
//             </section>
//           </div>
//         </section>

//         <section
//           aria-label="Shaman Profiles"
//           className="w-full md:w-[90%] lg:w-[80%] mx-auto mb-28"
//         >
//           <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-10 px-4 md:px-6">
//             {shamansProfile.map((profile, index) => (
//               <li key={index}>
//                 <article>
//                   <Card
//                     className="rounded-lg relative hover:scale-105 hover:shadow-md transition-transform duration-500 ease-in-out cursor-pointer"
//                     onClick={() => openModal(profile)}
//                   >
//                     <div className="relative aspect-[3/4] w-full">
//                       <Image
//                         fill
//                         alt={`${profile.name} - ${profile.tagline}`}
//                         src={`/images/ourshamans/profiles/${profile.profileImage}`}
//                         className="object-cover rounded-t-lg"
//                         sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                       />
//                       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/80"></div>
//                       <div className="absolute bottom-4 left-4 right-4">
//                         <h3 className="text-white text-base sm:text-lg font-bold font-secondary">
//                           {profile.name}
//                         </h3>
//                         <p className="text-gray-300 text-xs sm:text-sm mt-1">
//                           {profile.tagline}
//                         </p>
//                       </div>
//                     </div>
//                   </Card>
//                 </article>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <Dialog open={selectedShaman !== null} onOpenChange={closeModal}>
//           <DialogContent className="max-w-6xl w-[90vw] sm:w-[85vw] p-0 max-h-[90vh] overflow-hidden rounded-3xl z-[200]">
//             {isModalLoading ? (
//               <div className="flex items-center justify-center h-[50vh] w-full bg-white">
//                 <GifLoader
//                   width={200}
//                   height={200}
//                   text="Loading shaman profile..."
//                 />
//               </div>
//             ) : (
//               selectedShaman && (
//                 <div className="flex flex-col lg:flex-row h-full max-h-[90vh]">
//                   <div className="lg:w-1/2 relative h-[60vh] sm:h-[60vh] lg:h-[90vh]">
//                     <Image
//                       src={`/images/ourshamans/profiles/${selectedShaman.profileImage}`}
//                       alt={selectedShaman.name}
//                       className="object-cover object-center"
//                       fill
//                       priority
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 lg:bg-gradient-to-r"></div>
//                   </div>

//                   <div className="lg:w-1/2 p-4 sm:p-6 lg:p-8 overflow-y-auto">
//                     <DialogHeader className="mb-4">
//                       <DialogTitle className="text-2xl sm:text-3xl lg:text-4xl font-bold">
//                         {selectedShaman.name}
//                       </DialogTitle>
//                       <p className="text-gray-600 font-medium text-sm sm:text-base">
//                         {selectedShaman.tagline}
//                       </p>
//                     </DialogHeader>

//                     <div className="space-y-4">
//                       {selectedShaman.content.map((paragraph, index) => (
//                         <p
//                           key={index}
//                           className="text-sm sm:text-base text-gray-600 leading-relaxed"
//                         >
//                           {paragraph}
//                         </p>
//                       ))}
//                       <blockquote className="mt-6 italic text-[#d99d6e] font-satisfy text-xl sm:text-2xl lg:text-3xl">
//                         {selectedShaman.quote}
//                       </blockquote>
//                     </div>
//                   </div>
//                 </div>
//               )
//             )}
//           </DialogContent>
//         </Dialog>
//       </main>
//     </>
//   );
// };

// export default OurShamans;


"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Head from "next/head";
import ClientWrapper from "@/components/ClientWrapper";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import GifLoader from "@/components/ui/loader";
import shamanProfile from "./shamans.json";
import { getAllShamans, getShamansSchemaMarkup } from "@/app/services/ourshamans/getShamans";

const OurShamans: React.FC = () => {
  const [selectedShaman, setSelectedShaman] = useState<ShamanProfile | null>(null);
  const [isContentReady, setIsContentReady] = useState(false);
  const [isModalLoading, setIsModalLoading] = useState(false);
  const shamansProfile = getAllShamans();
  const schemaMarkup = getShamansSchemaMarkup();

  // Function to handle initial page loading
  useEffect(() => {
    // Disable scrolling during initial load
    document.body.style.overflow = "hidden";

    // Simulate loading time for images and content
    const timer = setTimeout(() => {
      setIsContentReady(true);
      // Re-enable scrolling once content is loaded
      document.body.style.overflow = "auto";
    }, 1500); // Adjust the time as needed for your content to load

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  const openModal = (profile: ShamanProfile) => {
    setIsModalLoading(true);
    setSelectedShaman(profile);
    // Simulate loading time for modal content
    setTimeout(() => {
      setIsModalLoading(false);
    }, 800);
  };

  const closeModal = () => {
    setSelectedShaman(null);
  };

  return (
    <>
      <Head>
        <title>
          Our Shamans | The Shamanic Path - Wisdom Keepers & Spiritual Guides
        </title>
        <meta
          name="description"
          content="Meet our renowned shamans and wisdom keepers. Discover ancient healing traditions, spiritual practices, and sacred ceremonies from experienced guides around the world."
        />
        <meta
          name="keywords"
          content="shamans, spiritual guides, wisdom keepers, healing traditions, sacred ceremonies, spiritual practices, shamanic wisdom"
        />

        {/* Open Graph tags */}
        <meta property="og:title" content="Our Shamans | The Shamanic Path" />
        <meta
          property="og:description"
          content="Experience ancient wisdom through our spiritual guides and healing practitioners."
        />
        <meta property="og:image" content="/images/ourshamans/background.png" />
        <meta property="og:type" content="website" />

        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Shamans | The Shamanic Path" />
        <meta
          name="twitter:description"
          content="Connect with authentic shamanic healers and wisdom keepers."
        />
        <meta
          name="twitter:image"
          content="/images/ourshamans/background.png"
        />

        {/* Schema.org markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </Head>

      {/* Full-page loader that shows until content is ready */}
      {!isContentReady && (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
          <GifLoader
            width={300}
            height={300}
            text="Connecting with wisdom keepers..."
          />
        </div>
      )}

      <main
        id="main-content"
        role="main"
        className={!isContentReady ? "hidden" : ""}
      >
        <ClientWrapper>
          <section
            className="relative h-[40vh] w-full flex justify-center snap-start"
            aria-labelledby="main-heading"
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundImage: `url("/images/ourshamans/background.png")`,
                backgroundSize: "contain",
                backgroundPosition: "0% 100%",
                backgroundAttachment: "fixed",
              }}
              role="img"
              aria-label="Shamanic background image"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-gray-950/0 to-gray-900/80"></div>
            </div>

            <div className="absolute left-[50%] translate-x-[-50%] bottom-[15%]">
              <p className="text-gray-100 text-base xl:text-xs 2xl:text-lg font-mono uppercase text-center">
                Wisdom Keepers: Shamans of the Sacred Path
              </p>
              <h1
                id="main-heading"
                className="text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center"
              >
                <span className="font-primary text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                  Our{" "}
                </span>
                <span className="font-primary font-extrabold text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                  Shamans
                </span>
              </h1>
            </div>
          </section>
        </ClientWrapper>

        <section
          className="my-36 mb-28 max-w-7xl mx-auto"
          aria-label="Introduction"
        >
          <div className="flex items-start">
            <div className="w-[50%] rounded-lg lg:mr-12 xl:mr-3 2xl:mr-12">
              <Image
                width={400}
                height={400}
                alt="Sacred shamanic ceremonies and healing traditions"
                src={"/images/ourshamans/first.jpg"}
                className="object-cover hidden lg:block mr-0 xl:ml-[10rem] 2xl:ml-0 rounded-lg object-center w-full h-full xl:w-[65%] 2xl:w-full 2xl:h-full"
                priority
              />
            </div>

            <section className="flex h-fit justify-center flex-col lg:w-1/2 xl:w-[35%] 2xl:w-1/2">
              <p className="text-xs xl:text-[9px] 2xl:text-xs font-secondary text-[#F2842D] uppercase">
                Wisdom Keepers
              </p>
              <h2 className="text-4xl xl:text-2xl 2xl:text-4xl font-primary font-semibold text-gray-800 mt-4 xl:mt-2 2xl:mt-4">
                Shamans of the Sacred Path
              </h2>
              <p className="font-secondary text-base xl:text-xs 2xl:text-base text-gray-600 mt-8 xl:mt-6 2xl:mt-8">
                The following profiles highlight the profound wisdom and healing
                traditions of some of the most revered shamans from around the
                world. Each of these spiritual leaders embodies a unique
                connection to the Earth, the sacred, and the ancient practices
                that have been passed down through generations. Whether from the
                high Andes of Peru, the Amazon rainforest, or the broader
                spiritual landscapes, their teachings and ceremonies offer
                profound insight into the deep relationship between humans and
                the natural world.
              </p>
            </section>
          </div>
        </section>

        <section
          aria-label="Shaman Profiles"
          className="w-full md:w-[90%] lg:w-[80%] mx-auto mb-28"
        >
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-10 px-4 md:px-6">
            {shamansProfile.map((profile, index) => (
              <li key={index}>
                <article>
                  <Card
                    className="rounded-lg relative hover:scale-105 hover:shadow-md transition-transform duration-500 ease-in-out cursor-pointer"
                    onClick={() => openModal(profile)}
                  >
                    <div className="relative aspect-[3/4] w-full">
                      <Image
                        fill
                        alt={`${profile.name} - ${profile.tagline}`}
                        src={`/images/ourshamans/profiles/${profile.profileImage}`}
                        className="object-cover rounded-t-lg"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/80"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white text-base sm:text-lg font-bold font-secondary">
                          {profile.name}
                        </h3>
                        <p className="text-gray-300 text-xs sm:text-sm mt-1">
                          {profile.tagline}
                        </p>
                      </div>
                    </div>
                  </Card>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <Dialog open={selectedShaman !== null} onOpenChange={closeModal}>
          <DialogContent className="max-w-6xl w-[90vw] sm:w-[85vw] p-0 max-h-[90vh] overflow-hidden rounded-3xl z-[200]">
            {isModalLoading ? (
              <div className="flex items-center justify-center h-[50vh] w-full bg-white">
                <GifLoader
                  width={200}
                  height={200}
                  text="Loading shaman profile..."
                />
              </div>
            ) : (
              selectedShaman && (
                <div className="flex flex-col lg:flex-row h-full max-h-[90vh]">
                  <div className="lg:w-1/2 relative h-[60vh] sm:h-[60vh] lg:h-[90vh]">
                    <Image
                      src={`/images/ourshamans/profiles/${selectedShaman.profileImage}`}
                      alt={selectedShaman.name}
                      className="object-cover object-center"
                      fill
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 lg:bg-gradient-to-r"></div>
                  </div>

                  <div className="lg:w-1/2 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    <DialogHeader className="mb-4">
                      <DialogTitle className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                        {selectedShaman.name}
                      </DialogTitle>
                      <p className="text-gray-600 font-medium text-sm sm:text-base">
                        {selectedShaman.tagline}
                      </p>
                    </DialogHeader>

                    <div className="space-y-4">
                      {selectedShaman.content.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm sm:text-base text-gray-600 leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      ))}
                      <blockquote className="mt-6 italic text-[#d99d6e] font-satisfy text-xl sm:text-2xl lg:text-3xl">
                        {selectedShaman.quote}
                      </blockquote>
                    </div>
                  </div>
                </div>
              )
            )}
          </DialogContent>
        </Dialog>
      </main>
    </>
  );
};

export default OurShamans;
