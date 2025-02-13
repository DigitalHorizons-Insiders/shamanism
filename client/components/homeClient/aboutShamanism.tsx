import React from 'react'
import Image from 'next/image';
import { GoBook } from 'react-icons/go';
import { CiBookmarkCheck } from 'react-icons/ci';
import { AiOutlineSound } from 'react-icons/ai';
import { Buttons } from './button';

export const AboutShamanism = () => {
    return (
        <div>
            {/** Shamanism */}
            <section className="w-full flex items-center  max-sm:min-h-[60vh] min-h-screen bg-gray-50 py-16 sm:py-20 md:py-24 lg:py-[2rem]">
                <div className="flex flex-col lg:flex-row justify-between items-center h-auto w-[95%] sm:w-[90%] xl:w-[88%] 2xl:w-[80%] mx-auto gap-3 lg:gap-0">
                    {/* Left Content Column */}
                    <div className="flex flex-col items-start flex-1 w-full px-3 sm:px-0 xl:pr-[5.5rem] 2xl:pr-[8rem]">
                        {/* Heading */}
                        <h2 className="text-2xl sm:text-3xl lg:text-2xl xl:text-[1.95rem] 2xl:text-4xl font-primary mb-2 sm:mb-4 xl:mb-1 2xl:mb-4 text-gray-800 leading-tight sm:leading-normal xl:leading-[4rem] 2xl:leading-[3.5rem]">
                            <span className="font-light">
                                We are proud to present{" "}
                                <span className="font-medium">The Shamanic Path</span>
                            </span>
                        </h2>

                        {/* Features */}
                        <div className="flex flex-col gap-2 sm:flex-row items-start w-full xl:mb-[0.3rem] 2xl:mb-[1rem] xl:mt-[0.5rem] 2xl:mt-[2rem] xl:gap-3 2xl:gap-4 sm:gap-8 my-3 sm:my-6">
                            <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-lg lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                                <GoBook className="w-[18px] h-[18px]" />
                                <span className="font-secondary pl-2">Monthly Magazine</span>
                            </span>
                            <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-lg lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                                <CiBookmarkCheck className="w-[18px] h-[18px]" />
                                <span className="font-secondary pl-2">Always Accessible</span>
                            </span>
                            <span className="flex items-center font-medium text-sm sm:text-base lg:text-base xl:text-sm 2xl:text-lg lg:tracking-[-0.15px] xl:tracking-[-0.2px] 2xl:tracking-[-0.25px]">
                                <AiOutlineSound className="w-[18px] h-[18px]" />
                                <span className="font-secondary pl-2">
                                    Completely{" "}
                                    <span className="bg-gray-900 text-gray-200 font-mono px-2 py-1 rounded-xl">
                                        FREE!
                                    </span>
                                </span>
                            </span>
                        </div>

                        {/* First Paragraph */}
                        <p className="text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-lg my-2 sm:my-[1rem] xl:my-[0.5rem] 2xl:my-[1rem] font-secondary tracking-[-0.25px] text-gray-500">
                            This is founded by renowned yogi and spiritual teacher,{" "}
                            <span className="font-satisfy text-xl sm:text-2xl">
                                Yogi Maharaj & Shaman{" "}
                            </span>
                            who also serves as the Editor. Our publication is dedicated to
                            exploring the transformative and sacred practices of shamanism
                            from around the world. Each month, we offer a deep dive into the
                            mystical realms of healing, self-discovery, and spiritual
                            awakening.
                        </p>

                        {/* Second Paragraph */}
                        <p className="text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-lg my-2 sm:my-[1rem] xl:my-[0.5rem] 2xl:my-[1rem] text-gray-500 tracking-[-0.25px]">
                            At{" "}
                            <span className="font-satisfy font-light text-xl sm:text-2xl">
                                The Shamanic Path
                            </span>
                            , we aim to bridge the gap between ancient traditions and modern
                            seekers. Through insightful articles, expert interviews, and
                            inspiring personal stories, we bring you knowledge and practices
                            that reconnect us with nature, spirit, and our own true selves.
                            Whether you're an experienced practitioner or just beginning
                            your journey into shamanism, our content is designed to guide,
                            inspire, and awaken.
                        </p>

                        {/* CTA Section */}
                        <div className="mb-4 sm:mb-6 w-full">
                            <p className="text-sm sm:text-base lg:text-lg xl:text-base 2xl:text-lg my-2 sm:my-[1rem] xl:my-[0.5rem] 2xl:my-[1rem] text-gray-500 tracking-[-0.25px]">
                                <span className="font-light font-satisfy text-xl sm:text-2xl">
                                    Don't miss a single issue!
                                </span>{" "}
                                Subscribe now and be the first to receive The Shamanic Path in
                                your inbox each month. Stay connected with a community that
                                celebrates the spirit of the earth and the magic within.
                            </p>
                            <Buttons/>
                        </div>
                    </div>

                    {/* Right Image Column - Hidden on mobile, visible from sm breakpoint */}
                    <div className="hidden sm:flex justify-end w-full lg:w-[45%] xl:w-[30vw] 2xl:w-[30vw] h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[65vh] xl:h-[80vh] relative bg-red-300 rounded-lg overflow-hidden mt-4 lg:mt-0">
                        <Image
                            fill
                            src="/images/homepage/homepage_ancient_wisdom.jpg"
                            alt="Shamanic Wisdom"
                            className="object-cover"
                            priority
                        />
                        <div className="absolute bg-gradient-to-b from-gray-100/0 to-gray-900/100 w-full h-full"></div>
                        <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 text-gray-50">
                            <p className="font-secondary text-base sm:text-xl lg:text-2xl font-bold text-gray-200">
                                Sacred Earth
                            </p>
                            <p className="font-secondary text-xs sm:text-sm text-gray-200">
                                Connecting with nature's rhythms and celebrating Earth's
                                awakening
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
