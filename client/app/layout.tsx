"use client";

import "./globals.css";
import React, { useEffect } from "react";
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
  const isNotDashboardSignin =
    !pathname?.includes("/dashboard") && !pathname?.includes("/signin");

  // Add this useEffect to hide the loader after React hydration
  useEffect(() => {
    // Hide the loader when React has loaded
    const loader = document.getElementById("global-loader");
    if (loader) {
      loader.style.display = "none";
    }
  }, []);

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
        <body className="font-secondary min-h-screen flex flex-col relative">
          {/* Add the global loader as the first element in body */}
          <div
            id="global-loader"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "white",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
          >
            <div
              style={{ width: "200px", height: "200px", overflow: "hidden" }}
            >
              <img
                src="/images/Loaderanimation/animation.gif"
                alt="Loading animation"
                width={200}
                height={200}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>

          {isNotDashboardSignin && <HeaderTextHorizontal />}

          {/** Removing headers in dashboard and signin page */}
          {isNotDashboardSignin && (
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
          {isNotDashboardSignin && (
            <ClientWrapper>
              <Footer />
            </ClientWrapper>
          )}

          {isNotDashboardSignin && <NewsletterSubscriptionSticky />}
        </body>
      </html>
    </SessionProvider>
  );
}
