"use client";

import React, { useState } from "react";
import { Layers, ImageOff } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackIcon?: React.ReactNode;
  fallbackText?: string;
}

export default function SafeImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  containerClassName = "relative w-full h-full overflow-hidden bg-[#0A1F38]",
  fallbackIcon,
  fallbackText,
}: SafeImageProps) {
  const [error, setError] = useState(false);

  return (
    <div className={containerClassName}>
      {!error ? (
        <img
          src={src}
          alt={alt}
          className={className}
          onError={() => setError(true)}
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0A1F38] via-[#0E7490]/30 to-[#0A1F38] text-slate-300 border border-[#0E7490]/30">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-cyan-300 mb-2 border border-cyan-400/20">
            {fallbackIcon || <Layers className="w-6 h-6 text-cyan-300" />}
          </div>
          <span className="text-xs font-semibold text-center text-slate-200">
            {fallbackText || alt}
          </span>
          <span className="text-[10px] uppercase font-mono text-cyan-400/80 tracking-wider mt-1">
            Technical Asset
          </span>
        </div>
      )}
    </div>
  );
}
