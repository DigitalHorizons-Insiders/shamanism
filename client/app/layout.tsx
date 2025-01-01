"use client";

import "./globals.css";

import React from "react";
import { SessionProvider } from "next-auth/react";

import ClientWrapper from "@/components/ClientWrapper";
import HamburgerMenu from "@/components/HamburgerMenu";
import HoverEffect from "@/components/HoverEffect";
import NewsletterSubscriptionSticky from "@/components/NewsletterSubscriptionSticky";
import { usePathname } from "next/navigation";
import HeaderTextHorizontal from "@/components/HeaderTextHorizontal";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showNavAndFooter =
    !pathname?.includes("/dashboard") && !pathname?.includes("/signin");

  const showHorizontalTextScroll = !pathname?.includes("/magazine");

  return (
    <SessionProvider>
      <html lang="en" className="h-full overflow-x-hidden">
        <head>
          <title>The Shamanic Path</title>
          <link
            rel="icon"
            href="/images/shared/primary_logo.png"
            type="image/png"
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </head>
        <body className="font-inter min-h-screen flex flex-col relative">
          {showHorizontalTextScroll && <HeaderTextHorizontal />}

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
              <Footer />
            </ClientWrapper>
          )}

          <NewsletterSubscriptionSticky />
        </body>
      </html>
    </SessionProvider>
  );
}
