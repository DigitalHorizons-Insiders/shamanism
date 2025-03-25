// "use client";
// import React, { useEffect, useState, useCallback } from "react";
// import Image from "next/image";
// import {fetchZodiacSigns} from "./data";

// interface ZodiacWheelProps {
//   selectedSign: string;
//   onSelectSign: (sign: string) => void;
//   autoRotate?: boolean;
//   rotationInterval?: number;
// }
// interface ZodiacSign {
//   ringColor: any;
//   name: string;
//   date: string;
//   element: string;
//   symbol: string;
//   color: string;
//   traits: string[];
//   description: string;
// }

// const zodiacSymbols: Record<string, any> = {
//   Aries: "/images/astrology/symbol/aries.png",
//   Taurus: "/images/astrology/symbol/taurus.png",
//   Gemini: "/images/astrology/symbol/gemini.png",
//   Cancer: "/images/astrology/symbol/cancer.png",
//   Leo: "/images/astrology/symbol/leo.png",
//   Virgo: "/images/astrology/symbol/virgo.png",
//   Libra: "/images/astrology/symbol/libra.png",
//   Scorpio: "/images/astrology/symbol/scorpio.png",
//   Sagittarius: "/images/astrology/symbol/sagittarius.png",
//   Capricorn: "/images/astrology/symbol/capricorn.png",
//   Aquarius: "/images/astrology/symbol/aquarius.png",
//   Pisces: "/images/astrology/symbol/pisces.png",
// };

// let zodiacSign: Record<string, any> = {
//   Aries: "/images/astrology/sign/Aries.png",
//   Taurus: "/images/astrology/sign/Taurus.png",
//   Gemini: "/images/astrology/sign/Gemini.png",
//   Cancer: "/images/astrology/sign/Cancer.png",
//   Leo: "/images/astrology/sign/Leo.png",
//   Virgo: "/images/astrology/sign/Virgo.png",
//   Libra: "/images/astrology/sign/Libra.png",
//   Scorpio: "/images/astrology/sign/Scorpio.png",
//   Sagittarius: "/images/astrology/sign/Sagittarius.png",
//   Capricorn: "/images/astrology/sign/Capricorn.png",
//   Aquarius: "/images/astrology/sign/Aquarius.png",
//   Pisces: "/images/astrology/sign/Pisces.png",
// };

// export const ZodiacWheel: React.FC<ZodiacWheelProps> = ({
//   selectedSign,
//   onSelectSign,
//   autoRotate = true,
//   rotationInterval = 2000,
// }) => {
//   const [isPaused, setIsPaused] = useState(false);
//   const [wheelSize, setWheelSize] = useState({ width: 800, height: 800 });
//   const [radius, setRadius] = useState(300);
//   const [isMobile, setIsMobile] = useState(false);
//   const [zodiacSigns, setZodiacSigns] = useState<ZodiacSign[]>([])
//   useEffect(() => {
//     const updateSize = () => {
//       const width = window.innerWidth;
//       setIsMobile(width < 768);

//       const fetchZodiacSign = async() => {
//         const response = await fetchZodiacSigns();
//         setZodiacSigns(response);
//       }

//       fetchZodiacSign()

//       let size, wheelRadius;
//       if (width < 768) {  // Mobile
//         size = Math.min(width - 32, 400);
//         wheelRadius = Math.floor(size * 0.35);
//       } else if (width < 1024) {  // Tablet
//         size = Math.min(width - 64, 600);
//         wheelRadius = size * 0.4;
//       } else if (width < 1536) {  // xl devices
//         size = 600;  // Reduced size for xl
//         wheelRadius = 215;  // Adjusted radius for xl
//       } else {  // 2xl devices
//         size = 800;
//         wheelRadius = 290;
//       }

//       setWheelSize({ width: size, height: size });
//       setRadius(wheelRadius);
//     };

//     updateSize();
//     window.addEventListener("resize", updateSize);
//     return () => window.removeEventListener("resize", updateSize);
//   }, []);

//   const getNextSign = useCallback(() => {
//     const currentIndex = zodiacSigns.findIndex((s) => s.name === selectedSign);
//     const nextIndex = (currentIndex + 1) % zodiacSigns.length;
//     return zodiacSigns[nextIndex]?.name;
//   }, [selectedSign]);

//   useEffect(() => {
//     if (!autoRotate || isPaused || isMobile) return;

//     const timer = setInterval(() => {
//       const nextSign = getNextSign();
//       onSelectSign(nextSign);
//     }, rotationInterval);

//     return () => clearInterval(timer);
//   }, [
//     autoRotate,
//     isPaused,
//     getNextSign,
//     onSelectSign,
//     rotationInterval,
//     isMobile,
//   ]);

//   const sign = zodiacSigns.find((s) => s.name === selectedSign);

//   const getSignPosition = (index: number) => {
//     const angle = Math.round((index * 30 - 90) * (Math.PI / 180) * 1000) / 1000;
//     const x = Math.round(radius * Math.cos(angle) + wheelSize.width / 2);
//     const y = Math.round(radius * Math.sin(angle) + wheelSize.height / 2);
//     return { x, y };
//   };

//   const getConnectionPath = (startIndex: number, endIndex: number) => {
//     if (wheelSize.width === 0 || wheelSize.height === 0) return "";
//     const start = getSignPosition(startIndex);
//     const end = getSignPosition(endIndex);
//     const center = { x: wheelSize.width / 2, y: wheelSize.height / 2 };

//     const midX = (start.x + end.x) / 2;
//     const midY = (start.y + end.y) / 2;

//     const controlPoint = {
//       x: midX + (center.x - midX) * 0.2,
//       y: midY + (center.y - midY) * 0.2,
//     };

//     return `M ${start.x} ${start.y} Q ${controlPoint.x} ${controlPoint.y} ${end.x} ${end.y}`;
//   };

//   const renderSignDetails = (signData: ZodiacSign) => (
//     <div className="space-y-2 xl:space-y-1.5">
//       <div className="flex items-center md:justify-center space-x-3">
//         <Image
//           width={200}
//           height={200}
//           src={zodiacSign[signData.name]}
//           alt="image"
//           className="h-6 w-6 sm:h-8 sm:w-8"
//         />
//         <h2 className={`text-xl sm:text-2xl xl:text-xl 2xl:text-2xl font-semibold ${signData.color}`}>
//           {signData.name}
//         </h2>
//       </div>
//       <p className="text-sm sm:text-base xl:text-sm 2xl:text-base text-gray-600 font-light">
//         {signData.date}
//       </p>
//       <div>
//         <p className="text-base sm:text-lg xl:text-base 2xl:text-lg italic">
//           {signData.element} • {signData.symbol}
//         </p>
//         <div className="flex flex-wrap gap-2 mt-1 md:justify-center">
//           {signData.traits.slice(0, 3).map((trait) => (
//             <span
//               key={trait}
//               className={`text-xs sm:text-sm xl:text-xs 2xl:text-sm ${signData.color}`}
//             >
//               {trait}
//             </span>
//           ))}
//         </div>
//       </div>
//       <p className="text-sm text-gray-700 leading-relaxed md:w-[90%] md:ml-[5%] xl:text-xs 2xl:text-sm">
//         {signData.description}
//       </p>
//     </div>
//   );

//   if (isMobile) {
//     return (
//       <div className="w-full max-w-md mx-auto px-4 py-6 space-y-6">
//         {zodiacSigns.map((zodiacSign) => (
//           <div
//             key={zodiacSign.name}
//             className={`p-4 rounded-lg transition-all duration-300 ${
//               selectedSign === zodiacSign.name
//                 ? "bg-white shadow-lg ring-2 ring-offset-2 "
//                 : "bg-white/80 hover:bg-white hover:shadow-md"
//             }`}
//             onClick={() => onSelectSign(zodiacSign.name)}
//           >
//             <div className="flex items-center  space-x-3 mb-2">
//               {/* <span className="text-xl ">{zodiacSymbols[zodiacSign.name]}</span> */}
//               <Image
//                 width={200}
//                 height={200}
//                 src={zodiacSymbols[zodiacSign.name]}
//                 alt="no image"
//                 className="bg-cover bg-center h-8 w-8"
//               />
//               {zodiacSign.name === selectedSign &&
//                 renderSignDetails(zodiacSign)}
//             </div>
//             {zodiacSign.name !== selectedSign && (
//               <div className="flex items-center justify-between">
//                 <span className="text-lg font-medium ">{zodiacSign.name}</span>
//                 <span className="text-sm text-gray-600">{zodiacSign.date}</span>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div
//       className="relative mx-auto"
//       style={{ width: `${wheelSize.width}px`, height: `${wheelSize.height}px` }}
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//     >
//       <svg className="absolute inset-0 w-full h-full pointer-events-none">
//         {zodiacSigns.map((_, index) => {
//           const nextIndex = (index + 1) % zodiacSigns.length;
//           const oppositeIndex = (index + 6) % zodiacSigns.length;
//           return (
//             <g key={index}>
//               <path
//                 d={getConnectionPath(index, nextIndex)}
//                 className="stroke-gray-200/50 fill-none"
//                 strokeWidth="1"
//               />
//               <path
//                 d={getConnectionPath(index, oppositeIndex)}
//                 className="stroke-gray-200/50 fill-none stroke-dasharray-2"
//                 strokeWidth="1"
//                 strokeDasharray="4"
//               />
//             </g>
//           );
//         })}
//       </svg>

//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-4 sm:px-0 sm:w-[60%] xl:w-[60%] 2xl:w-[60%] text-center">
//   {sign && renderSignDetails(sign)}
// </div>

//       {zodiacSigns.map((sign, index) => {
//         const pos = getSignPosition(index);
//         const buttonSize = `w-12 h-12 xl:w-12 xl:h-12 2xl:w-16 2xl:h-16`;
//         const iconSize = "text-2xl";

//         return (
//           <button
//             key={sign.name}
//             onClick={() => {
//               onSelectSign(sign.name);
//               setIsPaused(true);
//             }}
//             className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${buttonSize}
//               rounded-full bg-white/80 backdrop-blur hover:bg-white transition-all duration-300
//               flex items-center justify-center
//               ${
//                 selectedSign === sign.name
//                   ? `scale-110 ring-2 ${sign.ringColor} ring-offset-2 text-${sign.color} `
//                   : "hover:scale-110"
//               }`}
//             style={{
//               left: `${pos.x}px`,
//               top: `${pos.y}px`,
//             }}
//           >
//             <Image
//               width={200}
//               height={200}
//               src={zodiacSymbols[sign.name]}
//               alt="no image"
//               className="bg-cover bg-center "
//             />
//             {/* <span className={iconSize}>{zodiacSymbols[sign.name]}</span> */}
//           </button>
//         );
//       })}
//     </div>
//   );
// };

"use client";
import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { fetchZodiacSigns } from "./data";

interface ZodiacWheelProps {
  selectedSign: string;
  onSelectSign: (sign: string) => void;
  autoRotate?: boolean;
  rotationInterval?: number;
}

interface ZodiacSign {
  ringColor: any;
  name: string;
  date: string;
  element: string;
  symbol: string;
  color: string;
  traits: string[];
  description: string;
}

const zodiacSymbols: Record<string, any> = {
  Aries: "/images/astrology/symbol/aries.png",
  Taurus: "/images/astrology/symbol/taurus.png",
  Gemini: "/images/astrology/symbol/gemini.png",
  Cancer: "/images/astrology/symbol/cancer.png",
  Leo: "/images/astrology/symbol/leo.png",
  Virgo: "/images/astrology/symbol/virgo.png",
  Libra: "/images/astrology/symbol/libra.png",
  Scorpio: "/images/astrology/symbol/scorpio.png",
  Sagittarius: "/images/astrology/symbol/sagittarius.png",
  Capricorn: "/images/astrology/symbol/capricorn.png",
  Aquarius: "/images/astrology/symbol/aquarius.png",
  Pisces: "/images/astrology/symbol/pisces.png",
};

let zodiacSign: Record<string, any> = {
  Aries: "/images/astrology/sign/Aries.png",
  Taurus: "/images/astrology/sign/Taurus.png",
  Gemini: "/images/astrology/sign/Gemini.png",
  Cancer: "/images/astrology/sign/Cancer.png",
  Leo: "/images/astrology/sign/Leo.png",
  Virgo: "/images/astrology/sign/Virgo.png",
  Libra: "/images/astrology/sign/Libra.png",
  Scorpio: "/images/astrology/sign/Scorpio.png",
  Sagittarius: "/images/astrology/sign/Sagittarius.png",
  Capricorn: "/images/astrology/sign/Capricorn.png",
  Aquarius: "/images/astrology/sign/Aquarius.png",
  Pisces: "/images/astrology/sign/Pisces.png",
};

export const ZodiacWheel: React.FC<ZodiacWheelProps> = ({
  selectedSign,
  onSelectSign,
  autoRotate = true,
  rotationInterval = 2000,
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const [wheelSize, setWheelSize] = useState({ width: 800, height: 800 });
  const [radius, setRadius] = useState(300);
  const [isMobile, setIsMobile] = useState(false);
  const [zodiacSigns, setZodiacSigns] = useState<ZodiacSign[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Separate data fetching from window resize logic
  useEffect(() => {
    const fetchZodiacData = async () => {
      setIsLoading(true);
      try {
        const response = await fetchZodiacSigns();
        setZodiacSigns(response);

        // If this is the initial load and we don't have a selected sign yet,
        // select the first sign from the fetched data
        if (response.length > 0 && !selectedSign) {
          onSelectSign(response[0].name);
        }
      } catch (error) {
        console.error("Error fetching zodiac signs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchZodiacData();
  }, []); // Empty dependency array means this only runs once

  // Handle window resize separately
  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);

      let size, wheelRadius;
      if (width < 768) {
        // Mobile
        size = Math.min(width - 32, 400);
        wheelRadius = Math.floor(size * 0.35);
      } else if (width < 1024) {
        // Tablet
        size = Math.min(width - 64, 600);
        wheelRadius = size * 0.4;
      } else if (width < 1536) {
        // xl devices
        size = 600; // Reduced size for xl
        wheelRadius = 215; // Adjusted radius for xl
      } else {
        // 2xl devices
        size = 800;
        wheelRadius = 290;
      }

      setWheelSize({ width: size, height: size });
      setRadius(wheelRadius);
    };

    updateSize();

    // Debounce the resize handler to prevent excessive updates
    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateSize, 100);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getNextSign = useCallback(() => {
    if (zodiacSigns.length === 0) return selectedSign;

    const currentIndex = zodiacSigns.findIndex((s) => s.name === selectedSign);
    if (currentIndex === -1) return zodiacSigns[0]?.name;

    const nextIndex = (currentIndex + 1) % zodiacSigns.length;
    return zodiacSigns[nextIndex]?.name;
  }, [selectedSign, zodiacSigns]);

  useEffect(() => {
    if (!autoRotate || isPaused || isMobile || zodiacSigns.length === 0) return;

    const timer = setInterval(() => {
      const nextSign = getNextSign();
      if (nextSign) {
        onSelectSign(nextSign);
      }
    }, rotationInterval);

    return () => clearInterval(timer);
  }, [
    autoRotate,
    isPaused,
    getNextSign,
    onSelectSign,
    rotationInterval,
    isMobile,
    zodiacSigns,
  ]);

  const sign = zodiacSigns.find((s) => s.name === selectedSign);

  const getSignPosition = (index: number) => {
    const angle = Math.round((index * 30 - 90) * (Math.PI / 180) * 1000) / 1000;
    const x = Math.round(radius * Math.cos(angle) + wheelSize.width / 2);
    const y = Math.round(radius * Math.sin(angle) + wheelSize.height / 2);
    return { x, y };
  };

  const getConnectionPath = (startIndex: number, endIndex: number) => {
    if (wheelSize.width === 0 || wheelSize.height === 0) return "";
    const start = getSignPosition(startIndex);
    const end = getSignPosition(endIndex);
    const center = { x: wheelSize.width / 2, y: wheelSize.height / 2 };

    const midX = (start.x + end.x) / 2;
    const midY = (start.y + end.y) / 2;

    const controlPoint = {
      x: midX + (center.x - midX) * 0.2,
      y: midY + (center.y - midY) * 0.2,
    };

    return `M ${start.x} ${start.y} Q ${controlPoint.x} ${controlPoint.y} ${end.x} ${end.y}`;
  };

  const renderSignDetails = (signData: ZodiacSign) => (
    <div className="space-y-2 xl:space-y-1.5">
      <div className="flex items-center md:justify-center space-x-3">
        <Image
          width={200}
          height={200}
          src={zodiacSign[signData.name]}
          alt={`${signData.name} sign`}
          className="h-6 w-6 sm:h-8 sm:w-8"
        />
        <h2
          className={`text-xl sm:text-2xl xl:text-xl 2xl:text-2xl font-semibold ${signData.color}`}
        >
          {signData.name}
        </h2>
      </div>
      <p className="text-sm sm:text-base xl:text-sm 2xl:text-base text-gray-600 font-light">
        {signData.date}
      </p>
      <div>
        <p className="text-base sm:text-lg xl:text-base 2xl:text-lg italic">
          {signData.element} • {signData.symbol}
        </p>
        <div className="flex flex-wrap gap-2 mt-1 md:justify-center">
          {signData.traits.slice(0, 3).map((trait) => (
            <span
              key={trait}
              className={`text-xs sm:text-sm xl:text-xs 2xl:text-sm ${signData.color}`}
            >
              {trait}
            </span>
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed md:w-[90%] md:ml-[5%] xl:text-xs 2xl:text-sm">
        {signData.description}
      </p>
    </div>
  );

  // Loading indicator component

  if (isMobile) {
    return (
      <div className="w-full max-w-md mx-auto px-4 py-6 space-y-6">
        {zodiacSigns.map((zodiacSign) => (
          <div
            key={zodiacSign.name}
            className={`p-4 rounded-lg transition-all duration-300 ${
              selectedSign === zodiacSign.name
                ? "bg-white shadow-lg ring-2 ring-offset-2 "
                : "bg-white/80 hover:bg-white hover:shadow-md"
            }`}
            onClick={() => onSelectSign(zodiacSign.name)}
          >
            <div className="flex items-center space-x-3 mb-2">
              <Image
                width={200}
                height={200}
                src={zodiacSymbols[zodiacSign.name]}
                alt={`${zodiacSign.name} symbol`}
                className="bg-cover bg-center h-8 w-8"
              />
              {zodiacSign.name === selectedSign &&
                renderSignDetails(zodiacSign)}
            </div>
            {zodiacSign.name !== selectedSign && (
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">{zodiacSign.name}</span>
                <span className="text-sm text-gray-600">{zodiacSign.date}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative mx-auto"
      style={{ width: `${wheelSize.width}px`, height: `${wheelSize.height}px` }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {zodiacSigns.map((_, index) => {
          const nextIndex = (index + 1) % zodiacSigns.length;
          const oppositeIndex = (index + 6) % zodiacSigns.length;
          return (
            <g key={index}>
              <path
                d={getConnectionPath(index, nextIndex)}
                className="stroke-gray-200/50 fill-none"
                strokeWidth="1"
              />
              <path
                d={getConnectionPath(index, oppositeIndex)}
                className="stroke-gray-200/50 fill-none stroke-dasharray-2"
                strokeWidth="1"
                strokeDasharray="4"
              />
            </g>
          );
        })}
      </svg>

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-4 sm:px-0 sm:w-[60%] xl:w-[60%] 2xl:w-[60%] text-center">
        {sign && renderSignDetails(sign)}
      </div>

      {zodiacSigns.map((sign, index) => {
        const pos = getSignPosition(index);
        const buttonSize = `w-12 h-12 xl:w-12 xl:h-12 2xl:w-16 2xl:h-16`;

        return (
          <button
            key={sign.name}
            onClick={() => {
              onSelectSign(sign.name);
              setIsPaused(true);
            }}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${buttonSize}
              rounded-full bg-white/80 backdrop-blur hover:bg-white transition-all duration-300 
              flex items-center justify-center 
              ${
                selectedSign === sign.name
                  ? `scale-110 ring-2 ${sign.ringColor} ring-offset-2 text-${sign.color} `
                  : "hover:scale-110"
              }`}
            style={{
              left: `${pos.x}px`,
              top: `${pos.y}px`,
            }}
          >
            <Image
              width={200}
              height={200}
              src={zodiacSymbols[sign.name]}
              alt={`${sign.name} symbol`}
              className="bg-cover bg-center"
            />
          </button>
        );
      })}
    </div>
  );
};
