// components/SpinnerLoader.tsx
"use client";

import React from "react";
import { ClipLoader } from "react-spinners";
import { HashLoader } from "react-spinners"; 
interface SpinnerLoaderProps {
  width?: number;
  height?: number;
  text?: string;
  color?: string;
  size?: number;
}

const SpinnerLoader: React.FC<SpinnerLoaderProps> = ({
  width = 200,
  height = 200,
  text = "Loading...",
  color = "#f97316", // indigo-600
  size = 50,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        style={{ width: `${width}px`, height: `${height}px` }}
        className="flex items-center justify-center"
      >
        <HashLoader color={color} size={size} />
      </div>
      {text && <p className="mt-4 font-secondary text-gray-600">{text}</p>}
    </div>
  );
};

export default SpinnerLoader;
