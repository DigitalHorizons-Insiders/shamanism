"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ClientWrapper from "@/components/ClientWrapper";

const AboutUs: React.FC = () => {
  return (
    <div className="overflow-hidden w-full">
      <ClientWrapper>
        <section className="relative h-screen w-full flex justify-center snap-start">
          <div
            className="absolute inset-0 w-full"
            style={{
              backgroundImage: `url(/images/about/shamanism.png)`,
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
              <h2 className=" text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center">
                <span className="font-polysans text-5xl font-extrabold md:text-8xl">
                  About Us
                </span>
              </h2>
            </div>
          </div>
        </section>
      </ClientWrapper>

      <div className="p-7 mt-[8rem] relative w-[80%] mx-auto">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}>
          <div className="text-center">
            <p className="md:text-7xl text-3xl font-bold font-polysans tracking-wider leading-normal">
              Healing Through Spirits,
            </p>
            <p className="md:text-7xl text-3xl font-bold font-polysans tracking-wider leading-loose">
              Guided by Nature
            </p>
          </div>
        </motion.div>

        {/* <div className="mt-[8rem] flex justify-between font-inter">
          <div className="text-xl font-medium font-inter flex gap-1 ">
            <h1>Our Beliefs</h1>
          </div>
          <p className="leading-relaxed text-xl">
            At its heart, shamanism embraces the concept of healing and harmony.
            <br />
            Shamans, often referred to as "spiritual intermediaries," connect
            with <br />
            the spiritual realms to receive wisdom and guidance, offering
            healing for the <br /> individual, the community, and the earth.
          </p>
        </div> */}
        <div className="mt-40 mb-20 relative flex gap-14 flex-col justify-center items-center">
          <div className="hidden sm:block relative">
            <div className="xl:w-[35rem] xl:h-[35rem] sm:w-[20rem] sm:h-[20rem] border-[6px] border-[#D3D3D3] rounded-full flex justify-center items-center">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  width={100}
                  height={100}
                  src={"/images/shared/primary_logo.png"}
                  alt="about_us"
                />
              </motion.div>
            </div>
            <div className="absolute top-10 w-[80%] sm:right-[21rem]  xl:right-[33rem]">
              <div className="flex text-[13px] xl:text-base flex-col items-end ">
                <span className="font-bold">Our Beliefs</span>
                <span className="block w-[60%] text-right mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt
                </span>
              </div>
            </div>

            <div className="xl:w-20 hidden xl:h-20 border-[6px] border-[#D3D3D3] rounded-full absolute top-10 xl:top-10 xl:left-12 bg-white sm:flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src={"/images/about/mingcute_lotus-line.png"}
                alt="lotus image"
              />
            </div>

            <div className="absolute top-[14rem] w-[80%] hidden sm:block right-[21rem] xl:right-[38rem]">
              <div className="flex text-[13px] xl:text-base flex-col items-end ">
                <span className="font-bold">Our Beliefs</span>
                <span className="block w-[60%] text-right mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt
                </span>
              </div>
            </div>
            <div className="xl:w-20 xl:h-20 hidden border-[6px] border-[#D3D3D3] rounded-full absolute top-10 right-1 xl:top-10 xl:right-12 bg-white sm:flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src={"/images/about/mingcute_lotus-line.png"}
                alt="lotus image"
              />
            </div>
            <div className="absolute top-[28rem] w-[80%] right-[34rem]">
              <div className="flex text-[13px] xl:text-base flex-col items-end ">
                <span className="font-bold">Our Beliefs</span>
                <span className="block w-[60%] text-right mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt
                </span>
              </div>
            </div>
            <div className="xl:w-20 xl:h-20 w-10 h-10 border-[6px] border-[#D3D3D3] top-[4rem] rounded-full sm:hidden xl:flex absolute xl:top-60 right-[9rem] xl:right-[32.5rem] bg-white flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src={"/images/about/ri_fire-line.png"}
                alt="fire"
              />
            </div>
            <div className="absolute top-10 w-[80%] hidden sm:block sm:left-[21rem] xl:left-[33rem]">
              <div className="flex text-[13px] xl:text-base flex-col items-start ">
                <span className="font-bold">Our Beliefs</span>
                <span className="block w-[60%] text-left mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt
                </span>
              </div>
            </div>
            <div className="xl:w-20 xl:h-20 h-10 w-10 border-[6px] border-[#D3D3D3] top-[4rem]  rounded-full absolute sm:hidden xl:flex xl:top-60 xl:left-[32.5rem] left-[9rem] bg-white flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src={"/images/about/ri_fire-line.png"}
                alt="fire"
              />
            </div>
            <div className="absolute top-[14rem] w-[80%] left-[21rem] xl:left-[38rem]">
              <div className="flex text-[13px] xl:text-base flex-col items-start ">
                <span className="font-bold">Our Beliefs</span>
                <span className="block w-[60%] text-left mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt
                </span>
              </div>
            </div>
            <div className="xl:w-20 xl:h-20 border-[6px] border-[#D3D3D3]  rounded-full absolute bottom-10 xl:bottom-10 xl:left-12 bg-white hidden sm:flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src={"/images/about/mingcute_lotus-line.png"}
                alt="lotus image"
              />
            </div>
            <div className="absolute top-[28rem] w-[80%] left-[34rem]">
              <div className="flex text-[13px] xl:text-base flex-col items-start ">
                <span className="font-bold">Our Beliefs</span>
                <span className="block w-[60%] text-left mt-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt
                </span>
              </div>
            </div>
            <div className="xl:w-20 xl:h-20 border-[6px] border-[#D3D3D3] hidden  rounded-full absolute bottom-10 right-1 xl:bottom-10 xl:right-12 bg-white sm:flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src={"/images/about/mingcute_lotus-line.png"}
                alt="lotus image"
              />
            </div>
          </div>
          <div className="sm:hidden grid grid-rows-4 gap-5 text-center">
            <div className="flex xl:text-base flex-col items-center ">
              <span className="font-bold">Our Beliefs</span>
              <span className="block w-[60%] mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt
              </span>
            </div>
            <div className="flex xl:text-base flex-col items-center ">
              <span className="font-bold">Our Beliefs</span>
              <span className="block w-[60%] mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt
              </span>
            </div>
            <div className="flex xl:text-base flex-col items-center ">
              <span className="font-bold">Our Beliefs</span>
              <span className="block w-[60%] mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt
              </span>
            </div>
            <div className="flex xl:text-base flex-col items-center ">
              <span className="font-bold">Our Beliefs</span>
              <span className="block w-[60%] mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
