"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Reveal, cardHoverElevation } from "@/components/MotionPrimitives";
import {
  Compass,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from "@/components/icons";

export interface HydroServiceCard {
  id: string;
  number: string;
  tag: string;
  title: string;
  image: string;
  fallbackImages?: string[];
  imageAlt: string;
  summary: string;
  process: string;
  outcome: string;
}

export const HYDROGEOLOGICAL_SERVICES: HydroServiceCard[] = [
  {
    id: "geophysical-logging",
    number: "01",
    tag: "SAS 1000 • Geophysics",
    title: "Hydrogeological & Geophysical Investigations",
    image: "/images/services/d2-field-site.png",
    fallbackImages: ["/images/services/d2-field-site.PNG", "/images/field-hydrogeology.jpg"],
    imageAlt: "Field site mobilization across highland volcanic and quarry terrain",
    summary:
      "Aquifer delineation integrating 2m cutting logs, fluid EC/temperature profiling, and ABEM SAS 1000 resistivity, SP, and gamma logs.",
    process: "2m cutting logs + fluid profiling + SAS 1000 resistivity/SP/gamma.",
    outcome: "Precise screen placement and minimized dry-hole risk.",
  },
  {
    id: "deep-drilling",
    number: "02",
    tag: "Up to 750m • Rotary & DTH",
    title: "Deep & Shallow Borehole Drilling",
    image: "/images/services/t5-rig.jpg",
    fallbackImages: ["/images/services/t5-rig.JPG", "/images/hero-rig.jpg"],
    imageAlt: "Truck-mounted rotary and DTH drilling rig with mast",
    summary:
      "24/7 two-shift drilling to 750m (6\"–24\") combining controlled Bentonite mud rotary in overburden with DTH air percussion in hard basalt.",
    process: "Mud rotary + DTH air hammer + inclinometer plumbness checks.",
    outcome: "Vertical, high-capacity boreholes into deep fractured aquifers.",
  },
  {
    id: "casing-grouting",
    number: "03",
    tag: "API 5L Grade B • Grouting",
    title: "Casing, Screen & Sanitary Grouting",
    image: "/images/services/casing-collar.png",
    fallbackImages: ["/images/services/casing-collar.PNG", "/images/borehole-design.jpg"],
    imageAlt: "Rig rotary head, stabilizer jack, and casing string at well collar",
    summary:
      "API 5L Grade B steel blind casings and slotted screens, graded river basalt gravel pack, observation pipe, and cement sanitary seal.",
    process: "Welded casing string + graded gravel pack + pressure cement grout.",
    outcome: "Sand-free production and full surface contamination protection.",
  },
  {
    id: "development-pumping",
    number: "04",
    tag: "Air-Lift • Pumping Tests",
    title: "Well Development & Pumping Tests",
    image: "/images/services/tw2-blowout.png",
    fallbackImages: ["/images/services/tw2-blowout.PNG", "/images/compressor-pump.jpg"],
    imageAlt: "High-volume air and water discharge from borehole during testing",
    summary:
      "Multi-stage mechanical/air surging and air-lift cleaning followed by step-drawdown and constant-rate aquifer testing.",
    process: "Double-tube air-lift surging + step & constant-rate pumping tests.",
    outcome: "Certified sustainable yield (L/s) and aquifer transmissivity.",
  },
  {
    id: "rehab-cctv",
    number: "05",
    tag: "500m CCTV • Rehabilitation",
    title: "500m Camera Inspection & Rehabilitation",
    image: "/images/services/well-development.jpg",
    fallbackImages: ["/images/services/well-development.JPG", "/images/compressor-pump.jpg"],
    imageAlt: "Water flushing around wellhead over gravel and protective sheet",
    summary:
      "Downhole 500m color CCTV video logging with depth counter to inspect casing integrity, paired with mechanical and chemical well rehabilitation.",
    process: "500m color CCTV inspection + targeted descaling & air-lift flushing.",
    outcome: "Verified downhole diagnostics and restored borehole discharge.",
  },
  {
    id: "solar-pump-systems",
    number: "06",
    tag: "Submersible • Solar Supply",
    title: "Submersible & Solar Pump Integration",
    image: "/images/services/tw3-solar-flow.jpg",
    fallbackImages: ["/images/services/tw3-solar-flow.JPG", "/images/field-hydrogeology.jpg"],
    imageAlt: "Clean water flowing into channel with solar panels behind",
    summary:
      "Hydraulic sizing and installation of multi-stage submersible pumps and solar PV arrays matched to tested well yield and dynamic head.",
    process: "Total dynamic head (TDH) sizing + pump/solar PV & wellhead tie-in.",
    outcome: "Reliable, energy-efficient water delivery for enterprise & municipal sites.",
  },
];

function ServiceCardImage({ service }: { service: HydroServiceCard }) {
  const candidates = [service.image, ...(service.fallbackImages ?? [])];
  const [attemptIndex, setAttemptIndex] = useState(0);

  if (attemptIndex >= candidates.length) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-cyan-100 text-xs">
        <span className="font-mono font-bold">File missing: {service.image}</span>
      </div>
    );
  }

  return (
    <img
      src={candidates[attemptIndex]}
      alt={service.imageAlt}
      onError={() => setAttemptIndex((prev) => prev + 1)}
      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
    />
  );
}

interface HydrogeologicalServicesGridProps {
  onOpenAI?: () => void;
}

export function HydrogeologicalServicesGrid({
  onOpenAI,
}: HydrogeologicalServicesGridProps) {
  const [activeSlide, setActiveSlide] = useState<"all" | "slide1" | "slide2">("all");

  const visibleServices =
    activeSlide === "slide1"
      ? HYDROGEOLOGICAL_SERVICES.slice(0, 3)
      : activeSlide === "slide2"
        ? HYDROGEOLOGICAL_SERVICES.slice(3, 6)
        : HYDROGEOLOGICAL_SERVICES;

  const handleOpenAI = () => {
    if (onOpenAI) {
      onOpenAI();
      return;
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("twwd:open-ai"));
    }
  };

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              Hydrogeological &amp; Drilling Services
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight">
              Core Groundwater Engineering (01–06)
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              End-to-end groundwater engineering from SAS 1000 geophysics and 750m drilling to
              500m CCTV inspection and solar pumping.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSlide("all")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                activeSlide === "all"
                  ? "bg-[#0E7490] text-white border-[#0E7490]"
                  : "bg-[#F8FAFC] text-slate-700 border-[#E2E8F0] hover:border-[#0E7490]"
              }`}
            >
              All 6
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide("slide1")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                activeSlide === "slide1"
                  ? "bg-[#0A1F38] text-white border-[#0A1F38]"
                  : "bg-[#F8FAFC] text-slate-700 border-[#E2E8F0] hover:border-[#0E7490]"
              }`}
            >
              01–03
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide("slide2")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                activeSlide === "slide2"
                  ? "bg-[#0A1F38] text-white border-[#0A1F38]"
                  : "bg-[#F8FAFC] text-slate-700 border-[#E2E8F0] hover:border-[#0E7490]"
              }`}
            >
              04–06
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev === "slide1" ? "slide2" : "slide1"))
              }
              aria-label="Previous or next 3 services"
              className="p-2 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 text-[#0A1F38] border border-[#E2E8F0] cursor-pointer"
            >
              {activeSlide === "slide2" ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {visibleServices.map((service, index) => (
            <Reveal key={service.id} direction="up" delay={index * 60}>
              <div
                className={`group bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:border-[#0E7490]/60 flex flex-col justify-between h-full ${cardHoverElevation}`}
              >
                <div>
                  {/* Larger Showcase Image */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gradient-to-br from-[#0A1F38] to-[#0E7490]">
                    <ServiceCardImage service={service} />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F38]/75 via-transparent to-[#0A1F38]/20 pointer-events-none" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-[#0A1F38]/90 border border-cyan-300/40 text-white font-mono font-black text-xs flex items-center justify-center shadow-md">
                        {service.number}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#0A1F38]/80 backdrop-blur-sm text-cyan-100 text-[11px] font-mono font-bold">
                        {service.tag}
                      </span>
                    </div>
                  </div>

                  {/* Concise Engineering Body */}
                  <div className="p-5">
                    <h3 className="text-lg font-black text-[#0A1F38] font-heading leading-snug mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {service.summary}
                    </p>

                    <div className="space-y-1.5 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0] text-[11px]">
                      <div>
                        <span className="font-bold text-[#0E7490] uppercase text-[10px] tracking-wider">
                          Process:{" "}
                        </span>
                        <span className="text-slate-700">{service.process}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#D97706] uppercase text-[10px] tracking-wider">
                          Outcome:{" "}
                        </span>
                        <span className="text-slate-800 font-medium">{service.outcome}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-bold text-[#D97706] hover:text-[#B45309]"
                  >
                    <span>Inquire</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleOpenAI}
                    className="font-semibold text-slate-600 hover:text-[#0E7490] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#0E7490]" />
                    <span>Ask AI</span>
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>
              Showing {visibleServices.length} of {HYDROGEOLOGICAL_SERVICES.length} services
            </span>
            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={() => setActiveSlide("all")}
                aria-label="Show all 6 services"
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === "all" ? "w-6 bg-[#0E7490]" : "w-2 bg-slate-300"
                }`}
              />
              <button
                type="button"
                onClick={() => setActiveSlide("slide1")}
                aria-label="Show services 01 to 03"
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === "slide1" ? "w-6 bg-[#0E7490]" : "w-2 bg-slate-300"
                }`}
              />
              <button
                type="button"
                onClick={() => setActiveSlide("slide2")}
                aria-label="Show services 04 to 06"
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === "slide2" ? "w-6 bg-[#0E7490]" : "w-2 bg-slate-300"
                }`}
              />
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 font-bold text-[#0E7490] hover:text-[#0A1F38]"
          >
            <span>Request Engineering Scoping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}