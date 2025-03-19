"use client";

import React from "react";
import Image from "next/image";

interface GifLoaderProps {
  width?: number;
  height?: number;
  text?: string;
}

const GifLoader: React.FC<GifLoaderProps> = ({
  width = 200,
  height = 200,
  text = "Loading...",
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        style={{ width: `${width}px`, height: `${height}px` }}
        className="overflow-hidden"
      >
        <img
          src="/images/Loaderanimation/animation.gif"
          alt="Loading animation"
          width={width}
          height={height}
          className="w-full h-full object-contain"
        />
      </div>
      {text && <p className="mt-4 font-secondary text-gray-600">{text}</p>}
    </div>
  );
};

export default GifLoader;
