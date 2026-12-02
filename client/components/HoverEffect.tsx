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
      className="absolute z-40 gap-4 cursor-pointer flex top-[3rem]"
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
          className="
    w-[50px] h-[50px]                    
    sm:w-[62px] sm:h-[62px]              
    md:w-[62px] md:h-[62px]              
    lg:w-[62px] lg:h-[62px]              
    xl:w-[70px] xl:h-[70px]              
    2xl:w-[70px] 2xl:h-[70px]
    ml-[1rem] mt-1  
    xl:mt-0
    sm:ml-[1.25rem] 
    md:ml-[2rem] 
    lg:ml-[2.5rem]  
    xl:ml-[2rem] 
    2xl:ml-[4rem]"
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
