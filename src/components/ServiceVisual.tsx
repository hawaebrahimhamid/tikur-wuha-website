"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ServiceVisualProps {
  id: string;
  imageSrc: string;
  title: string;
  tag: string;
}

export default function ServiceVisual({ id, imageSrc, title, tag }: ServiceVisualProps) {
  const [loadError, setLoadError] = useState(false);

  return (
    <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1F38] via-[#0E7490]/40 to-[#0A1F38] border border-[#0E7490]/30 shadow-inner group">
      {/* Background Image */}
      {!loadError && (
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-30 group-hover:opacity-40"
          onError={() => setLoadError(true)}
        />
      )}

      {/* Gradient Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F38] via-[#0A1F38]/70 to-transparent" />

      {/* Technical Hydrogeology Schematics based on Service ID */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        {id === "deep-drilling" && (
          <svg viewBox="0 0 200 120" className="w-full h-full max-h-36 opacity-85" fill="none">
            {/* Rig Mast */}
            <polygon points="100,10 70,100 130,100" stroke="#06B6D4" strokeWidth="2.5" />
            <line x1="80" y1="70" x2="120" y2="70" stroke="#06B6D4" strokeWidth="1.5" />
            <line x1="87" y1="45" x2="113" y2="45" stroke="#06B6D4" strokeWidth="1.5" />
            <line x1="75" y1="85" x2="125" y2="55" stroke="#0E7490" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="125" y1="85" x2="75" y2="55" stroke="#0E7490" strokeWidth="1" strokeDasharray="3 3" />
            {/* Drill String */}
            <line x1="100" y1="20" x2="100" y2="115" stroke="#F59E0B" strokeWidth="3" />
            <polygon points="100,118 95,110 105,110" fill="#D97706" />
            {/* Strata Layers */}
            <line x1="20" y1="75" x2="60" y2="75" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="140" y1="75" x2="180" y2="75" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="20" y1="95" x2="60" y2="95" stroke="#38BDF8" strokeWidth="2" />
            <line x1="140" y1="95" x2="180" y2="95" stroke="#38BDF8" strokeWidth="2" />
            <text x="25" y="70" fill="#94A3B8" fontSize="8" fontFamily="monospace">Basalt Cap</text>
            <text x="25" y="110" fill="#38BDF8" fontSize="8" fontFamily="monospace">Aquifer 750m</text>
          </svg>
        )}

        {id === "well-rehabilitation" && (
          <svg viewBox="0 0 200 120" className="w-full h-full max-h-36 opacity-85" fill="none">
            {/* Compressor Rig Box */}
            <rect x="25" y="45" width="60" height="45" rx="4" stroke="#06B6D4" strokeWidth="2" fill="#0A1F38" />
            <circle cx="45" cy="90" r="7" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="70" cy="90" r="7" stroke="#F59E0B" strokeWidth="2" />
            <text x="32" y="65" fill="#38BDF8" fontSize="8" fontWeight="bold" fontFamily="monospace">25 BAR AIR</text>
            {/* Air Hose */}
            <path d="M 85 55 C 110 40, 115 80, 135 60" stroke="#F59E0B" strokeWidth="3" fill="none" />
            {/* Wellhead Spout */}
            <rect x="135" y="50" width="30" height="50" stroke="#06B6D4" strokeWidth="2" />
            {/* Surge Jet Discharge */}
            <path d="M 150 45 Q 170 20 185 30" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="3 2" />
            <path d="M 150 45 Q 175 35 190 45" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="3 2" />
            <text x="130" y="112" fill="#38BDF8" fontSize="8" fontFamily="monospace">Air Surge Jet</text>
          </svg>
        )}

        {id === "geophysical-logging" && (
          <svg viewBox="0 0 200 120" className="w-full h-full max-h-36 opacity-85" fill="none">
            {/* Resistivity Delineation Curves */}
            <path d="M 20 80 Q 50 20, 80 50 T 140 30 T 180 70" stroke="#06B6D4" strokeWidth="2" fill="none" />
            <path d="M 20 90 Q 60 40, 100 80 T 180 50" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 2" fill="none" />
            {/* Electrodes */}
            <line x1="40" y1="85" x2="40" y2="105" stroke="#38BDF8" strokeWidth="2" />
            <line x1="80" y1="85" x2="80" y2="105" stroke="#38BDF8" strokeWidth="2" />
            <line x1="120" y1="85" x2="120" y2="105" stroke="#38BDF8" strokeWidth="2" />
            <line x1="160" y1="85" x2="160" y2="105" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="40" cy="85" r="3" fill="#D97706" />
            <circle cx="80" cy="85" r="3" fill="#D97706" />
            <circle cx="120" cy="85" r="3" fill="#D97706" />
            <circle cx="160" cy="85" r="3" fill="#D97706" />
            {/* System Console */}
            <rect x="75" y="15" width="50" height="22" rx="3" stroke="#38BDF8" strokeWidth="1.5" fill="#0A1F38" />
            <text x="80" y="29" fill="#38BDF8" fontSize="7" fontWeight="bold" fontFamily="monospace">SAS 1000</text>
            <text x="25" y="112" fill="#94A3B8" fontSize="7" fontFamily="monospace">Schlumberger Array VES</text>
          </svg>
        )}

        {id === "borehole-construction" && (
          <svg viewBox="0 0 200 120" className="w-full h-full max-h-36 opacity-85" fill="none">
            {/* Telescopic Casing Section */}
            <rect x="75" y="10" width="50" height="25" stroke="#94A3B8" strokeWidth="2" />
            <rect x="82" y="35" width="36" height="35" stroke="#06B6D4" strokeWidth="2" />
            <rect x="88" y="70" width="24" height="40" stroke="#F59E0B" strokeWidth="2" strokeDasharray="2 2" />
            {/* Annular Bentonite Grout */}
            <line x1="68" y1="10" x2="68" y2="35" stroke="#38BDF8" strokeWidth="4" />
            <line x1="132" y1="10" x2="132" y2="35" stroke="#38BDF8" strokeWidth="4" />
            {/* Gravel Pack */}
            <circle cx="78" cy="80" r="1.5" fill="#CBD5E1" />
            <circle cx="76" cy="90" r="1.5" fill="#CBD5E1" />
            <circle cx="122" cy="80" r="1.5" fill="#CBD5E1" />
            <circle cx="124" cy="92" r="1.5" fill="#CBD5E1" />
            {/* Labels */}
            <text x="10" y="25" fill="#94A3B8" fontSize="7" fontFamily="monospace">Sanitary Seal</text>
            <text x="140" y="55" fill="#06B6D4" fontSize="7" fontFamily="monospace">uPVC Casing</text>
            <text x="125" y="95" fill="#F59E0B" fontSize="7" fontFamily="monospace">Slot Screen</text>
          </svg>
        )}
      </div>

      {/* Floating Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-[#0A1F38]/90 text-cyan-300 border border-cyan-500/40 backdrop-blur-sm shadow-sm">
          {tag}
        </span>
      </div>
    </div>
  );
}
