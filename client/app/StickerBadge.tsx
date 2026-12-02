"use client";
import React from "react";

const StickerBadge = () => {
  return (
    <div className="relative inline-block lg:rotate-[-9deg]">
      <svg
        viewBox="0 0 200 200"
        className="w-36 h-36"
        aria-hidden="true"
      >
        {/* Gradients */}
        <defs>
          <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D94E1F" />
            <stop offset="100%" stopColor="#AB3428" />
          </linearGradient>
          
          <linearGradient id="shine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.2" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle cx="100" cy="100" r="90" fill="url(#orangeGradient)" />

        {/* Decorative rings */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeOpacity="0.3"
        />
        <circle
          cx="100"
          cy="100"
          r="75"
          fill="none"
          stroke="white"
          strokeWidth="1"
          strokeOpacity="0.2"
        />

        {/* Shine effect */}
        <path
          d="M100,10 Q160,40 190,100 Q160,160 100,190 Q40,160 10,100 Q40,40 100,10"
          fill="url(#shine)"
          opacity="0.5"
        />

        {/* Text group with responsive rotation */}
        <g className="lg:rotate-[-15deg] origin-center">
          {/* FREE text */}
          <text
            x="100"
            y="70"
            fontFamily="Polysans"
            fontWeight="900"
            fill="white"
            fontSize="45"
            textAnchor="middle"
            letterSpacing="2"
          >
            FREE
          </text>

          {/* Monthly text */}
          <text
            x="100"
            y="95"
            fontFamily="Polysans, Arial, sans-serif"
            fontWeight="600"
            fill="white"
            fontSize="20"
            textAnchor="middle"
          >
            Monthly
          </text>

          {/* Magazine text */}
          <text
            x="100"
            y="120"
            fontFamily="Polysans, Arial, sans-serif"
            fontWeight="600"
            fill="white"
            fontSize="20"
            textAnchor="middle"
          >
            Magazine
          </text>
        </g>
      </svg>
    </div>
  );
};

export default StickerBadge;