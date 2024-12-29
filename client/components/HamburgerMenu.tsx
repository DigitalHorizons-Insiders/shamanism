"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { signOut } from "next-auth/react";

const HamburgerMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // State to track scroll position
  const { status } = useSession();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Change state when scroll position exceeds 38rem (~608px)
      setIsScrolled(scrollPosition > 38 * 16); // Convert rem to pixels
    };

    // Initial checks
    handleResize();
    handleScroll();

    // Add event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="relative">
      <button
        onClick={toggleMenu}
        className={`fixed z-50 duration-500 ${
          isMenuOpen
            ? "right-8 md:top-7 md:right-16 scale-75"
            : "right-4 md:top-[5rem] md:right-8"
        }`}
        aria-label="Toggle menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={isMobile ? "60" : "80"}
          height={isMobile ? "60" : "80"}
          viewBox="0 0 100 100"
          className={`transition-all duration-500 ${
            isMenuOpen ? "rotate-90 " : ""
          }`}
        >
          <rect
            width="25"
            height="7"
            rx="3"
            fill="white"
            className={`transition-all duration-500 origin-center ${
              isMenuOpen
                ? "rotate-45 -translate-x-[17px] translate-y-[22px] w-[60px]"
                : ""
            } ${isScrolled ? "hidden" : "fill-white"}`} // Change background stroke
          />
          <rect
            y="20"
            width="75"
            height="7"
            rx="3"
            fill="white"
            className={`transition-all duration-500 ${
              isMenuOpen ? "opacity-0" : "opacity-100"
            } ${isScrolled ? "hidden" : "fill-white"}`} // Change background stroke
          />
          <rect
            y="40"
            width="50"
            height="7"
            rx="3"
            fill="white"
            className={`transition-all duration-500 origin-center ${
              isMenuOpen
                ? "-rotate-45 -translate-y-[30px] translate-x-[20px] w-[60px]"
                : ""
            } ${isScrolled ? "hidden" : "fill-white"}`} // Change background stroke
          />
        </svg>
      </button>

      <div
        className={`fixed top-0 right-0 w-full md:w-96 h-screen bg-black text-white font-montserrat transition-transform duration-500 z-40 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-start justify-center h-full p-8 md:p-16 gap-8 md:gap-16">
          <Link href="/">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              Home
            </div>
          </Link>
          <Link href="/ourshamans">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              Our Shamans
            </div>
          </Link>
          <Link href="/articles">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              Shamanic Wisdom
            </div>
          </Link>
          <Link href="/ask">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              Ask The Shaman
            </div>
          </Link>
          <Link href="/retreats">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              Shamanic Retreats
            </div>
          </Link>
          <Link href="/hot">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              What's Hot
            </div>
          </Link>
          <Link href="/astrology">
            <div
              className="text-lg md:text-xl font-inter hover:text-orange-500 transition-colors"
              onClick={toggleMenu}
            >
              Shamanic Astrology
            </div>
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default HamburgerMenu;
