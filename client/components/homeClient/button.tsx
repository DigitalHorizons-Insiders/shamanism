"use client"
import React from 'react'
import { Button } from '../ui/button';

export const Buttons = () => {
    return (
        <Button
            className="w-full sm:w-auto font-mono uppercase lg:rounded-md xl:rounded-md xl:py-[0.15rem] xl:px-3 2xl:rounded-lg lg:text-base xl:text-sm 2xl:text-lg xl-mt-1 2xl:mt-2 bg-[#F2842D] hover:bg-[#F2842D]"
            onClick={() => {
                const newsletterSection = document.getElementById(
                    "newsletter-subscription"
                );
                if (newsletterSection) {
                    newsletterSection.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    });
                    const inputField =
                        newsletterSection.querySelector("input");
                    if (inputField) {
                        inputField.focus();
                    }
                }
            }}
        >
            Free Subscription
        </Button>
    )
}
