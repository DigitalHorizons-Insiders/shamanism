"use client";

import "./globals.css";

import React from "react";
import { SessionProvider } from "next-auth/react";
import Link from "next/link";

import ClientWrapper from "@/components/ClientWrapper";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import HamburgerMenu from "@/components/HamburgerMenu";
import HoverEffect from "@/components/HoverEffect";
import NewsletterSubscriptionSticky from "@/components/NewsletterSubscriptionSticky";
import { usePathname } from "next/navigation";
import axios from "axios";
import { toast, Toaster } from "sonner";

const footerLinks = {
  Home: "/",
  "Our Shamans": "/ourshamans",
  "Shamanic Wisdom": "/articles",
  "Ask The Shaman": "/ask",
  "Shamanic Retreats": "/retreats",
  "What's Hot": "/hot",
  "Shamanic Astrology": "/astrology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [email, setEmail] = React.useState<string>("");
  const [isButtonDisabled, setIsButtonDisabled] =
    React.useState<boolean>(false);
  const [status, setStatus] = React.useState<{
    message: string;
    type: "success" | "error" | "";
  }>({
    message: "",
    type: "",
  });

  const pathname = usePathname();
  const showNavAndFooter =
    !pathname?.includes("/dashboard") && !pathname?.includes("/signin");

  const handleSubmit = async (): Promise<void> => {
    console.log("Submitting email:", email);

    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid gmail address");
      return;
    }

    setIsButtonDisabled(true);
    toast.loading("Subscribing...");

    try {
      const response = await axios.post<{ message: string }>(
        `${process.env.BACKEND_BASE_URL}/subscribers/add_subscriber`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setEmail("");

      if (response.status !== 200) {
        toast.dismiss();
        toast.error("Subscription failed. Error: " + response?.data?.message);
      }
      toast.dismiss();
      toast.success(
        "The spirits have acknowledged your presence. Thank you for subscribing!"
      );
      setStatus({
        message:
          "The spirits have acknowledged your presence. Thank you for subscribing!",
        type: "success",
      });
    } catch (error) {
      toast.dismiss();
      toast.error("Subscription failed. Please try again.");
    } finally {
      setIsButtonDisabled(false);
      toast.dismiss();
    }
  };

  return (
    <SessionProvider>
      <html lang="en" className="h-full overflow-x-hidden">
        <head>
          <link
            rel="icon"
            href="/images/shared/primary_logo.png"
            type="image/png"
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </head>
        <body className="font-inter min-h-screen flex flex-col relative">
          {/** Removing headers in dashboard and signin page */}
          {showNavAndFooter && (
            <ClientWrapper>
              <HamburgerMenu />
              <HoverEffect />
            </ClientWrapper>
          )}

          <main className="flex-1">
            <ClientWrapper>
              <div className="">{children}</div>
            </ClientWrapper>
          </main>
          {showNavAndFooter && (
            <ClientWrapper>
              <Toaster
                expand={true}
                richColors
                position="top-center"
                toastOptions={{
                  style: { height: "80px", width: "400px" },
                }}
              />
              <footer className="relative font-polysans w-full flex flex-col justify-center bg-gray-100 min-h-[35rem] p-8 gap-20">
                <div id="newsletter-subscription"   className="relative flex w-full items-center justify-center">
                  <div className="relative flex items-center w-full max-w-[400px]">
                    <input
                      type="text"
                      placeholder="Enter your mail to subscribe"
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                      className="font-polysans outline-none border-none rounded-full py-4 pr-20 text-lg pl-5 w-full bg-white"
                    />
                    <button
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full"
                      disabled={isButtonDisabled}
                      onClick={handleSubmit}
                    >
                      <img
                        src={"/images/footer/sendIcon.png"}
                        alt="sendIcon"
                        className="h-12 w-12"
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <nav className="w-full mt-6 md:mt-12 mb-4 md:mb-9">
                    <ul className="flex justify-center gap-12 md:gap-8 text-xs md:text-sm text-[#0A142F] flex-wrap">
                      {Object.entries(footerLinks).map(([key, value]) => {
                        return (
                          <li key={key} className="w-1/3 md:w-auto text-center">
                            <a
                              href={`${value}`}
                              className="hover:text-orange-500 transition-colors"
                            >
                              {key}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>

                <div className="mx-auto px-4 flex flex-col justify-between items-center">
                  <div className="flex gap-4 md:gap-11 mb-3">
                    {[<FaFacebook />, <FaTwitter />, <FaYoutube />].map(
                      (iconElement, index) => (
                        <React.Fragment key={index}>
                          {iconElement}
                        </React.Fragment>
                      )
                    )}
                  </div>
                  <div className="text-center text-gray-500 mt-4 text-xs md:text-sm px-4">
                    <p>&copy; Copyright 2024 - Digital Horizons</p>
                  </div>
                </div>
              </footer>
            </ClientWrapper>
          )}
          <NewsletterSubscriptionSticky />
        </body>
      </html>
    </SessionProvider>
  );
}
