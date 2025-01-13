"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { signOut } from "next-auth/react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const HamburgerMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { status } = useSession();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 38 * 16);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    handleResize();
    handleScroll();

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/ourshamans", label: "Our Shamans" },
    { href: "/articles", label: "Shamanic Wisdom" },
    { href: "/ask", label: "Ask The Shaman" },
    { href: "/retreats", label: "Shamanic Retreats" },
    { href: "/hot", label: "What's Hot" },
    { href: "/astrology", label: "Shamanic Astrology" },
  ];

  return (
    <div className="relative">
      <motion.button
        ref={buttonRef}
        onClick={toggleMenu}
        className="fixed z-[100] rounded-full bg-orange-500/80 p-3 backdrop-blur-sm hover:bg-orange-400 right-4 top-16 xl:right-8 xl:top-16 md:right-8 2xl:top-18 2xl:right-16 md:top-16"
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.2 }}
        aria-label="Toggle menu"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isMenuOpen ? "close" : "open"}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            {isMenuOpen ? (
              <X
                className="h-6 w-6 md:h-7 md:w-7 2xl:w-12 2xl:h-12 text-white"
                strokeWidth={2}
              />
            ) : (
              <Menu
                className="h-6 w-6 md:h-7 md:w-7 2xl:w-12 2xl:h-12 text-white"
                strokeWidth={2}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            ref={menuRef}
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 w-full md:w-96 h-screen bg-zinc-900/65 backdrop-blur-md text-white font-montserrat z-[90]"
          >
            <motion.nav
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="flex flex-col items-start justify-center h-full p-8 md:p-16 gap-16 md:gap-12"
            >
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: 50 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link href={item.href}>
                    <div
                      className="text-2xl font-polysans md:text-2xl hover:text-orange-500 transition-colors duration-300"
                      onClick={toggleMenu}
                    >
                      {item.label}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HamburgerMenu;
