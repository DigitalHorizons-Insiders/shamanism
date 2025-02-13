"use client"
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react'
import { Toaster, toast } from "sonner";

export const unsubscribe = () => {
    const searchParams = useSearchParams();
    useEffect(() => {
        const unsubscribeEmail = async (email: string) => {
            try {
                toast.loading("Unsubscribing...");
                const response = await fetch(
                    `${process.env.BACKEND_BASE_URL}/subscribers/unsubscribe`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({ email }),
                    }
                );
                if (!response.ok) throw new Error("Failed to unsubscribe");
                toast.dismiss();
                toast.success(
                    "You have successfully unsubscribed from our newsletter."
                );
            } catch (error) {
                toast.dismiss();
                if (error instanceof Error) {
                    toast.error(
                        `An error occurred while unsubscribing: ${error.message}`
                    );
                } else {
                    toast.error("An unknown error occurred.");
                }
            }
        };

        const unsubscribe = searchParams.get("unsubscribe");
        if (unsubscribe && typeof unsubscribe === "string") {
            unsubscribeEmail(unsubscribe);
        }
    }, [searchParams]);
    return (
        <div> <Toaster
            expand={false}
            richColors
            position="top-center"
            toastOptions={{
                style: { height: "80px", width: "400px" },
            }}
        /></div>
    )
}
