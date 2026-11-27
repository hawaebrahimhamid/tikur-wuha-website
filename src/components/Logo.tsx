"use client";

import React, { useState } from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
  showBadge?: boolean;
}

export const RigAquiferSvg = ({ className = "w-10 h-10" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Tikur Wuha Drilling Rig and Aquifer Emblem"
    >
      <defs>
        <linearGradient id="drillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E7490" />
          <stop offset="100%" stopColor="#0A1F38" />
        </linearGradient>
        <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#0E7490" />
        </linearGradient>
        <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Hexagonal Shield Background */}
      <polygon
        points="32,3 58,18 58,46 32,61 6,46 6,18"
        fill="url(#drillGrad)"
        stroke="#0E7490"
        strokeWidth="2"
      />

      {/* Geologic Strata Lines in Lower Shield */}
      <path
        d="M14 42 Q32 46 50 42"
        stroke="#06B6D4"
        strokeWidth="1.5"
        strokeDasharray="2 3"
        opacity="0.7"
      />
      <path
        d="M10 49 Q32 54 54 49"
        stroke="#0E7490"
        strokeWidth="1.5"
        opacity="0.8"
      />

      {/* Aquifer Water Waves */}
      <path
        d="M18 52 C24 49 28 54 32 51 C36 48 40 53 46 50"
        stroke="url(#waterGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Drilling Derrick / Rig Mast */}
      <polygon
        points="32,9 23,40 41,40"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Derrick Cross Bracing */}
      <line x1="26" y1="28" x2="38" y2="28" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="28" y1="20" x2="36" y2="20" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="25" y1="34" x2="39" y2="22" stroke="#06B6D4" strokeWidth="1.2" />
      <line x1="39" y1="34" x2="25" y2="22" stroke="#06B6D4" strokeWidth="1.2" />

      {/* Drill Stem & Bit Penetrating Downwards */}
      <line x1="32" y1="20" x2="32" y2="47" stroke="url(#amberGrad)" strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="32,49 29.5,44 34.5,44" fill="#F59E0B" />

      {/* Water Droplet Crown */}
      <circle cx="32" cy="11" r="2" fill="#06B6D4" />
    </svg>
  );
};

export default function Logo({
  className = "",
  variant = "dark",
  showBadge = true,
}: LogoProps) {
  const [imageError, setImageError] = useState(false);

  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg ${className}`}
      aria-label="Tikur Wuha Well Drilling Home"
    >
      <div className="relative flex-shrink-0 flex items-center justify-center bg-white px-2.5 py-1 rounded-lg shadow-sm border border-slate-200/80 group-hover:border-slate-300 transition-all">
        {!imageError ? (
          <img
            src="/images/twwd-logo.png"
            alt="TWWD Logo"
            className="h-9 w-auto object-contain"
            onError={() => setImageError(true)}
          />
        ) : (
          <RigAquiferSvg className="h-8 w-8" />
        )}
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span
            className={`font-black tracking-tight text-lg sm:text-xl font-heading leading-tight ${
              isLight ? "text-white" : "text-[#0A1F38]"
            }`}
          >
            TIKUR WUHA
          </span>
          {showBadge && (
            <span className="inline-flex items-center px-2 py-0.5 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase rounded-md bg-[#D97706]/15 text-[#D97706] border border-[#D97706]/30">
              Grade 1
            </span>
          )}
        </div>
        <span
          className={`text-[10px] sm:text-[11px] font-medium tracking-wider uppercase ${
            isLight ? "text-cyan-200/80" : "text-[#0E7490]"
          }`}
        >
          Well Drilling & Related Work PLC
        </span>
      </div>
    </Link>
  );
}
