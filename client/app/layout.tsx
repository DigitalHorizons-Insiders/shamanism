// "use client";

// import "./globals.css";
// import React, { useEffect } from "react";
// import { SessionProvider } from "next-auth/react";

// import { HashLoader } from "react-spinners";

// import ClientWrapper from "@/components/ClientWrapper";
// import HamburgerMenu from "@/components/HamburgerMenu";
// import HoverEffect from "@/components/HoverEffect";
// import NewsletterSubscriptionSticky from "@/components/NewsletterSubscriptionSticky";
// import { usePathname } from "next/navigation";
// import HeaderTextHorizontal from "@/components/HeaderTextHorizontal";
// import Footer from "@/components/Footer";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const pathname = usePathname();
//   const isNotDashboardSignin =
//     !pathname?.includes("/dashboard") && !pathname?.includes("/signin");

//   // Add this useEffect to hide the loader after React hydration
//   useEffect(() => {
//     // Hide the loader when React has loaded
//     const loader = document.getElementById("global-loader");
//     if (loader) {
//       loader.style.display = "none";
//     }
//   }, []);

//   return (
//     <SessionProvider>
//       <html lang="en" className="h-full overflow-x-hidden">
//         <head>
//           <title>The Shamanic Path</title>
//           <link
//             rel="icon"
//             href="/images/shared/primary_logo.png"
//             type="image/png"
//           />
//           <meta name="viewport" content="width=device-width, initial-scale=1" />
//         </head>
//         <body className="font-secondary min-h-screen flex flex-col relative">
//           {/* Add the global loader as the first element in body */}
//           <div
//   id="global-loader"
//   style={{
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//     backgroundColor: "white",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 9999,
//   }}
// >
//   <HashLoader color="#f97316" size={100} />
// </div>

//           {isNotDashboardSignin && <HeaderTextHorizontal />}

//           {/** Removing headers in dashboard and signin page */}
//           {isNotDashboardSignin && (
//             <ClientWrapper>
//               <HamburgerMenu />
//               <HoverEffect />
//             </ClientWrapper>
//           )}

//           <main className="flex-1">
//             <ClientWrapper>
//               <div className="">{children}</div>
//             </ClientWrapper>
//           </main>
//           {isNotDashboardSignin && (
//             <ClientWrapper>
//               <Footer />
//             </ClientWrapper>
//           )}

//           {isNotDashboardSignin && <NewsletterSubscriptionSticky />}
//         </body>
//       </html>
//     </SessionProvider>
//   );
// }
"use client";

import "./globals.css";
import React, { useEffect } from "react";
import { SessionProvider } from "next-auth/react";
import { HashLoader } from "react-spinners";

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

  // ✨ Hide loader after hydration
  useEffect(() => {
    const loader = document.getElementById("global-loader");

    const hideLoaderTimeout = setTimeout(() => {
      if (loader) {
        loader.style.transition = "opacity 0.5s ease";
        loader.style.opacity = "0";

        setTimeout(() => {
          loader.style.display = "none";
        }, 500); // wait for fade out
      }
    }, 2000); // spinner duration

    return () => {
      clearTimeout(hideLoaderTimeout);
    };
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
          {/* 🔥 Global Page Loader with Spinner + Simple Loading Text */}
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
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
              transition: "opacity 0.5s ease",
            }}
          >
            <HashLoader color="#f97316" size={100} />
            <p
              style={{
                marginTop: "20px",
                color: "#f97316",
                fontSize: "18px",
                fontWeight: "500",
              }}
            >
              Loading...
            </p>
          </div>

          {/* Header */}
          {isNotDashboardSignin && <HeaderTextHorizontal />}

          {/* Menus */}
          {isNotDashboardSignin && (
            <ClientWrapper>
              <HamburgerMenu />
              <HoverEffect />
            </ClientWrapper>
          )}

          {/* Main Content */}
          <main className="flex-1">
            <ClientWrapper>
              <div>{children}</div>
            </ClientWrapper>
          </main>

          {/* Footer & Sticky Newsletter */}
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
