import Image from 'next/image'
import Link from 'next/link'
import StickerBadge from '@/app/StickerBadge'
import { Button } from '../ui/button'

interface Magazine {
    _id: string
    category: string
    coverImage: string
    createdAt: string
    description: string
    filePath: string
    isActive: boolean
    price: number
    publishDate: string
    title: string
    updatedAt: string
}

async function getLatestMagazine(): Promise<Magazine | null> {
    try {
        const response = await fetch(
            `${process.env.BACKEND_BASE_URL}/magazine/latest`,
            {
                next: {
                    revalidate: 3600 // this will revalidate every hour
                }
            }
        )

        if (!response.ok) {
            throw new Error('Failed to fetch latest magazine')
        }

        return response.json()
    } catch (error) {
        console.error('Error fetching latest magazine:', error)
        return null
    }
}

export async function HeroSection() {
    const latestMagazine = await getLatestMagazine()
    console.log("rendered in the server")
    if (!latestMagazine) {
        return (
            <section className="relative w-full min-h-screen flex justify-center">
                <Image
                    src="/images/homepage/shamanism.jpg"
                    alt="hero"
                    fill
                    className="object-cover inset-0"
                />
                <div className="absolute inset-0 3xl:bg-black/30 max-lg:bg-black/50" />
            </section>
        )
    }

    return (
        <section className="relative w-full min-h-screen flex justify-center">
            <Image
                src="/images/homepage/shamanism.jpg"
                alt="hero"
                fill
                className="object-cover inset-0"
                priority
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 3xl:bg-black/30 max-lg:bg-black/50" />

            {/** Content */}
            <div className="container z-10 flex 2xl:flex-row max-xl:flex-col justify-between max-xl:justify-center mx-auto px-4 sm:px-6 lg:px-8 2xl:max-w-[95%] xl:max-w-[100%] py-8 lg:py-0">
                {/* Left title */}
                <div className="flex justify-between max-xl:hidden w-full items-center lg:items-end mb-12 lg:mb-4 lg:mt-12">
                    <div className="mb-8 lg:mb-[1rem] xl:mb-[1rem] 2xl:mb-[2rem]">
                        <h2 className="text-white font-primary 2xl:text-[6rem] sm:text-6xl md:text-7xl lg:text-[4.48rem] xl:text-[5.3rem] font-extrabold">
                            <span className="block">The</span>
                            <span className="block">Shamanic Path</span>
                        </h2>
                        <p className="font-primary text-base sm:text-lg md:text-2xl lg:text-[1.6rem] xl:text-[1.9rem] 2xl:text-[2.1rem] text-gray-200 2xl:mt-4 xl:text-justify leading-relaxed">
                            Exploring Ancient Wisdom for Modern Times
                        </p>
                    </div>
                </div>

                {/* Right content */}
                <div className="flex flex-col max-lg:justify-start lg:justify-center 2xl:items-end max-xl:items-center items-end gap-3 lg:mr-12 xl:mr-6 2xl:mr-12 cursor-pointer w-full max-sm:mt-8 ">
                    <Link
                        href="/magazine"
                        className="max-sm:w-full max-sm:flex max-sm:flex-col max-sm:items-center max-sm:space-y-4 "
                    >
                        <div className="relative max-sm:flex max-sm:justify-center max-sm:w-[80%]">
                            <Image
                                alt="Latest Shamanic Magazine"
                                height={400}
                                width={400}
                                src={latestMagazine.coverImage || "/images/homepage/magazine.jpg"}
                                className="w-full xl:w-[250px] 2xl:w-[350px] rounded-lg overflow-hidden shadow-xl object-contain"
                            />
                            <div className="absolute transform scale-75 sm:scale-100 max-sm:left-[-15%] max-sm:top-[-6rem] sm:right-[70%] sm:top-[-6rem] z-[-1]">
                                <StickerBadge />
                            </div>
                        </div>
                        <Button
                            className="bg-[#F2842D] font-mono uppercase 2xl:text-md 2xl:rounded-xl hover:bg-[#F2842D]/80 xl:text-xs 2xl:text-lg xl:py-4 xl:w-[250px] 2xl:w-[360px] xl:rounded-lg mt-4 max-sm:w-[80%] flex 2xl:py-6 items-center justify-center"
                        >
                            Read this month&apos;s issue
                        </Button>
                    </Link>

                    <div className="w-full flex justify-end ">
                        <Link href="/magazines">
                            <Button className="bg-transparent shadow-none underline hover:bg-transparent hover:text-gray-300">
                                View More
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}