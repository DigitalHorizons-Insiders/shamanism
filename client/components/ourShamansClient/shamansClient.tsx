"use client"
import React, { useState } from 'react'
import { Card } from "@/components/ui/card";
import Image from 'next/image';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import shamansProfile from "../../app/ourshamans/shamans.json";

interface ShamanProfile {
    name: string;
    tagline: string;
    content: string[];
    profileImage: string;
    quote: string;
}

export const ShamansClient = () => {
    const [selectedShaman, setSelectedShaman] = useState<ShamanProfile | null>(null);

    const openModal = (profile: ShamanProfile) => {
        setSelectedShaman(profile);
    };

    const closeModal = () => {
        setSelectedShaman(null);
    };
    return (
        <>
            <div className="w-full md:w-[90%] lg:w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-10 px-4 md:px-6 mb-28">
                {shamansProfile.map((profile, index) => (
                    <Card
                        key={index}
                        className="rounded-lg relative hover:scale-105 hover:shadow-md transition-transform duration-500 ease-in-out cursor-pointer"
                        onClick={() => openModal(profile)}
                    >
                        <div className="relative aspect-[3/4] w-full">
                            <Image
                                fill
                                alt={profile.name}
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
                ))}
            </div>

            <Dialog open={selectedShaman !== null} onOpenChange={closeModal}>
                <DialogContent className="max-w-6xl w-[90vw] sm:w-[85vw] p-0 max-h-[90vh] overflow-hidden rounded-3xl z-[200]">
                    {selectedShaman && (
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
                                        <p key={index} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                            {paragraph}
                                        </p>
                                    ))}
                                    <blockquote className="mt-6 italic text-[#d99d6e] font-satisfy text-xl sm:text-2xl lg:text-3xl">
                                        {selectedShaman.quote}
                                    </blockquote>
                                </div>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    )
}
