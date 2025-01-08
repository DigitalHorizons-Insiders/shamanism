"use client";

import React, { useState } from "react";
import Image from "next/image";
import ClientWrapper from "@/components/ClientWrapper";
import shamansProfile from "./shamans.json";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ShamanProfile {
  name: string;
  tagline: string;
  content: string[];
  profileImage: string;
  quote: string;
}

const OurShamans: React.FC = () => {
  const [selectedShaman, setSelectedShaman] = useState<ShamanProfile | null>(
    null
  );

  const openModal = (profile: ShamanProfile) => {
    setSelectedShaman(profile);
  };

  const closeModal = () => {
    setSelectedShaman(null);
  };

  return (
    <>
      <ClientWrapper>
        <section className="relative h-[40vh] w-full flex justify-center snap-start">
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url("/images/ourshamans/background.png")`,
              backgroundSize: "contain",
              backgroundPosition: "0% 100%",
              backgroundAttachment: "fixed",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/0 to-gray-900/80"></div>
          </div>

          {/* Content */}
          <div className="absolute left-[50%] translate-x-[-50%] bottom-[15%]">
            <p className="text-gray-100 text-base xl:text-xs 2xl:text-lg font-mono uppercase text-center">
              Wisdom Keepers: Shamans of the Sacred Path
            </p>
            <h2 className="text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center">
              <span className="font-polysans text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                Our{" "}
              </span>
              <span className="font-polysans font-extrabold text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                Shamans
              </span>
            </h2>
          </div>
        </section>
      </ClientWrapper>

      <section className="my-36 mb-28 max-w-7xl mx-auto">
        <div className="flex items-start">
          <div className="w-[50%] rounded-lg lg:mr-12 xl:mr-3 2xl:mr-12">
            <Image
              width={400}
              height={400}
              alt="first-image"
              src={"/images/ourshamans/first.jpg"}
              className="object-cover hidden lg:block mr-0 xl:ml-[10rem] 2xl:ml-0 rounded-lg object-center w-full h-full xl:w-[65%]   2xl:w-full 2xl:h-full"
            />
          </div>

          <section className="flex h-fit justify-center flex-col lg:w-1/2 xl:w-[35%] 2xl:w-1/2  ">
            <p className="text-xs xl:text-[9px] 2xl:text-xs font-inter text-[#F2842D] uppercase">
              Wisdom Keepers
            </p>
            <h2 className="text-4xl xl:text-2xl 2xl:text-4xl font-polysans font-semibold text-gray-800 mt-4 xl:mt-2 2xl:mt-4">
              Shamans of the Sacred Path
            </h2>
            <p className="font-inter text-base xl:text-xs  2xl:text-base text-gray-600 mt-8 xl:mt-6 2xl:mt-8">
              The following profiles highlight the profound wisdom and healing
              traditions of some of the most revered shamans from around the
              world. Each of these spiritual leaders embodies a unique
              connection to the Earth, the sacred, and the ancient practices
              that have been passed down through generations. Whether from the
              high Andes of Peru, the Amazon rainforest, or the broader
              spiritual landscapes, their teachings and ceremonies offer
              profound insight into the deep relationship between humans and the
              natural world. These shamans invite us to journey into the heart
              of ancient traditions, where healing, transformation, and
              spiritual awakening await.
            </p>
          </section>
        </div>
      </section>

      {/* Image Gallery Section */}
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-10 md:p-1 mb-28 gap-10">
        {shamansProfile.map((profile, index) => (
          <Card
            key={index}
            className="rounded-lg relative hover:scale-105 hover:shadow-md transition-transform duration-500 ease-in-out cursor-pointer"
            onClick={() => openModal(profile)}
          >
            <div className="relative">
              <Image
                width={400}
                height={400}
                alt={profile.name}
                src={`/images/ourshamans/profiles/${profile.profileImage}`}
                className="object-cover rounded-t-lg object-center w-full   h-[400px] xl:h-[300px] 2xl:h-[400px]   "
              />
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/80"></div>
              <div className="text-white absolute bottom-5 xl:bottom-3  2xl:bottom-5 left-5">
                <h3 className="text-lg xl:text-base 2xl:text-lg font-bold font-inter">
                  {profile.name}
                </h3>
                <p className="text-sm xl:text-xs 2xl:text-sm text-gray-300">
                  {profile.tagline}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      <Dialog open={selectedShaman !== null} onOpenChange={() => closeModal()}>
        <DialogContent className="max-w-6xl w-[85vw] p-0 h-[90vh] overflow-hidden rounded-3xl">
          <div className="relative h-full overflow-y-auto">
            {/* Close Button */}

            {selectedShaman && (
              <div className="flex flex-col lg:flex-row h-full">
                {/* Image Section */}
                <div className="lg:w-1/2 relative h-screen lg:h-full">
                  <img
                    src={`/images/ourshamans/profiles/${selectedShaman.profileImage}`}
                    alt={selectedShaman.name}
                    className="object-cover object-center w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 lg:bg-gradient-to-r"></div>
                </div>

                {/* Content Section */}
                <div className="lg:w-1/2 p-6 lg:p-8 overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-4xl font-bold mb-2">
                      {selectedShaman.name}
                    </DialogTitle>
                    <p className="text-gray-600 font-medium">
                      {selectedShaman.tagline}
                    </p>
                  </DialogHeader>

                  <div className="mt-6 space-y-4">
                    {selectedShaman.content.map((paragraph, index) => (
                      <p key={index} className="text-gray-600 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                    <blockquote className="mt-6 italic text-[#d99d6e] font-satisfy text-3xl">
                      " {selectedShaman.quote}"
                    </blockquote>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default OurShamans;
