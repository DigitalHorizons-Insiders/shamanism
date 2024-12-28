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

const navItems = [
  { name: "Home", path: "/" },
  { name: "Our Shamans", path: "/ourshamans" },
  { name: "Shamanic Wisdom", path: "/articles" },
  { name: "Ask The Shaman", path: "/ask" },
  { name: "Shamanic Retreats", path: "/retreats" },
  { name: "What's Hot", path: "/hot" },
  { name: "Shamanic Astrology", path: "/astrology" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showNavAndFooter =
    !pathname?.includes("/dashboard") && !pathname?.includes("/signin");

  return (
    <SessionProvider>
      <html lang="en" className="h-full overflow-x-hidden">
        <head>
          <link rel="icon" href="/favicon.png" type="image/png" />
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
              <footer className="relative font-polysans w-full flex flex-col justify-center bg-gray-100 min-h-[35rem] p-8 gap-20">
                <div className="relative flex w-full items-center justify-center">
                  <div className="relative flex items-center w-full max-w-[400px]">
                    <input
                      type="text"
                      placeholder="Enter your mail to subscribe"
                      className="font-polysans outline-none border-none rounded-full py-4 pr-20 text-lg pl-5 w-full bg-white"
                    />
                    <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full">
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
                      {navItems.map((item) => (
                        <li
                          key={item.name}
                          className="w-1/3 md:w-auto text-center"
                        >
                          <Link href={item.path}>
                            <span className="hover:text-orange-500 transition-colors">
                              {item.name}
                            </span>
                          </Link>
                        </li>
                      ))}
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
