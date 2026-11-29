"use client";

import React, { useState } from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { TWWD_EQUIPMENT, EquipmentItem } from "@/lib/twwd-data";
import { Reveal, cardHoverElevation } from "@/components/MotionPrimitives";
import {
  Wrench,
  Gauge,
  Zap,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Layers,
  Truck,
  Search,
  Activity,
  SlidersHorizontal,
  Compass,
  Droplets,
  Video,
} from "lucide-react";

type CategoryFilter =
  | "all"
  | "drilling-air"
  | "testing-pumps"
  | "geophysics-inspection"
  | "heavy-logistics";

export default function EquipmentPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Fleet (13)", count: 13 },
    { id: "drilling-air", label: "Drilling & Air", count: 4 },
    { id: "testing-pumps", label: "Testing & Submersible Pumps", count: 3 },
    { id: "geophysics-inspection", label: "Geophysics & Inspection", count: 3 },
    { id: "heavy-logistics", label: "Heavy Logistics", count: 3 },
  ];

  const filteredEquipment = TWWD_EQUIPMENT.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.fieldApplication.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ratingBadge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getFallbackIcon = (category: string) => {
    switch (category) {
      case "drilling-air":
        return <Wrench className="w-8 h-8 text-cyan-300" />;
      case "testing-pumps":
        return <Droplets className="w-8 h-8 text-amber-300" />;
      case "geophysics-inspection":
        return <Activity className="w-8 h-8 text-cyan-300" />;
      case "heavy-logistics":
        return <Truck className="w-8 h-8 text-amber-300" />;
      default:
        return <Layers className="w-8 h-8 text-cyan-300" />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            SECTION HEADER
           ========================================================================= */}
        <Reveal direction="up" delay={50}>
          <div className="max-w-4xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
              <Wrench className="w-4 h-4 text-[#D97706]" />
              Grade One Owned Mechanical Fleet & Field Instrumentation
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              13 Heavy-Duty Field Assets
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed font-medium">
              Tikur Wuha Well Drilling and Related Work PLC owns and deploys an industrial mechanical drilling fleet
              rated up to <strong className="text-[#0A1F38]">750 meters depth</strong>, high-velocity 450 PSI air
              compressors, digital ABEM SAS 1000 geophysical instruments, and high-temperature geothermal test pumps.
            </p>
          </div>
        </Reveal>

        {/* =========================================================================
            FILTER BAR & SEARCH
           ========================================================================= */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2E8F0] shadow-sm mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-mono uppercase text-[#0E7490] font-bold tracking-wider block mb-1">
                Asset Filter & Discovery
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#0A1F38] font-heading">
                Explore 13 Specialized Mechanical & Geophysical Assets
              </h3>
            </div>

            {/* Live Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search rig, compressor, SAS 1000, pump..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-6">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as CategoryFilter)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? "bg-[#0A1F38] text-white shadow-md shadow-[#0A1F38]/20"
                      : "bg-[#F8FAFC] text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            13 STRUCTURED FLEET CARDS GRID
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {filteredEquipment.map((item, idx) => (
            <Reveal key={item.id} direction="up" delay={(idx % 6) * 60}>
              <div
                className={`bg-white rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 flex flex-col justify-between group h-full ${cardHoverElevation}`}
              >
                <div>
                  {/* Image Slot with Safe Fallback */}
                  <div className="h-52 w-full relative overflow-hidden bg-[#0A1F38]">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackIcon={getFallbackIcon(item.category)}
                      fallbackText={item.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F38]/90 via-transparent to-transparent pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0A1F38]/90 backdrop-blur-md text-cyan-300 font-mono text-[11px] font-bold border border-cyan-400/30">
                        Asset #{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-lg bg-[#D97706] text-white font-mono text-[11px] font-bold shadow-sm">
                        {item.tag}
                      </span>
                    </div>

                    {/* Bottom Rating Badge inside image */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-cyan-200 text-[11px] font-mono border border-white/10 truncate max-w-full">
                        {item.ratingBadge}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#0E7490] font-bold block mb-1">
                      {item.categoryLabel}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0A1F38] font-heading mb-3 leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Hydrogeological Field Application Box */}
                    <div className="p-3.5 rounded-2xl bg-[#0A1F38]/5 border border-cyan-500/20 text-xs mb-4">
                      <span className="font-bold text-[#0E7490] uppercase text-[10px] tracking-wider block mb-1">
                        Hydrogeological Field Application:
                      </span>
                      <p className="text-slate-700 leading-relaxed font-medium">
                        {item.fieldApplication}
                      </p>
                    </div>

                    {/* Technical Specification Bullets */}
                    <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
                        Technical Specifications:
                      </span>
                      {item.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0 mt-0.5" />
                          <span className="leading-snug">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="px-6 pb-6 pt-2">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-[#0E7490] text-slate-700 hover:text-white font-bold text-xs transition-all"
                  >
                    <span>Inquire Fleet Deployment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {filteredEquipment.length === 0 && (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 mb-16">
            <Wrench className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-700">No equipment matches your search</h4>
            <p className="text-xs text-slate-500 mt-1">Try clearing your search query or choosing another category.</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-[#0E7490] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* =========================================================================
            FLEET REDUNDANCY & 24/7 SUPPORT BANNER
           ========================================================================= */}
        <div className="bg-[#0A1F38] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-amber-400 text-xs font-mono font-bold uppercase">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              Field Rig Maintenance & Self-Sufficiency
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Self-Sufficient Mobile Drilling Camps
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every field deployment includes our mobile machine shop, high-output Cummins 240 kW generator,
              100,000-liter dedicated water tankers, and duplicate downhole tooling. We maintain operational
              continuity without relying on localized third-party utility supplies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-sm shadow-lg transition-all"
            >
              <span>Request Fleet Mobilization</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
