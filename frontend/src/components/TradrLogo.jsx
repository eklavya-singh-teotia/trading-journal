import React from "react";

export default function TradrLogo({ size = 38, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block" }}
    >
      {/* Dark rounded square container */}
      <rect width="44" height="44" rx="10" fill="#0b0f19" />

      {/* Main rising trend arrow */}
      <path
        d="M13 28L21 20L25 24L31 15"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrowhead pointing up-right */}
      <path
        d="M24 15H31V22"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Candlestick / chart tick bars */}
      <line
        x1="15"
        y1="22.5"
        x2="15"
        y2="26"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <line
        x1="19.5"
        y1="24"
        x2="19.5"
        y2="27"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}
