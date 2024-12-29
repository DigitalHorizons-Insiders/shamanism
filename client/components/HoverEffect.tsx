"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const HoverEffect = () => {
  const [isHovered, setIsHovered] = useState(false);

  const router = useRouter();

  const handleLogoClick = () => {
    router.push("/");
  };

  return (
    <div
      className="absolute z-40 gap-4 cursor-pointer flex top-[4rem]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleLogoClick}
    >
      <motion.div
        className=""
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Image
          className="ml-[4.5rem] mt-1 lg:ml-[4.5rem] md:ml-[1rem]"
          width={120}
          height={120}
          src={"/images/shared/primary_logo.png"}
          alt="logo"
        />
      </motion.div>
    </div>
  );
};

export default HoverEffect;
