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
          className="ml-[1rem] mt-1 sm:ml-[1.25rem] md:ml-[2rem] lg:ml-[2.5rem] xl:ml-[3.75rem] 2xl:ml-[4rem] lg:w-[70px] lg:h-[70px] xl:w-[65px] xl:h-[65px] 2xl:w-[86px] 2xl:h-[86px]"
          width={90}
          height={90}
          src={"/images/shared/primary_logo.png"}
          alt="logo"
        />
      </motion.div>
    </div>
  );
};

export default HoverEffect;
