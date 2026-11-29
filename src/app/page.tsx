"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  TWWD_METRICS,
  TWWD_CORE_SERVICES,
  TWWD_PROJECTS,
  TWWD_CLIENT_PARTNERS,
  TWWD_TESTIMONIALS,
  TWWD_COMPANY_INFO,
} from "@/lib/twwd-data";
import {
  Reveal,
  AnimatedCounter,
  cardHoverElevation,
} from "@/components/MotionPrimitives";
import {
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Droplets,
  Activity,
  Award,
  Clock,
  MapPin,
  CheckCircle2,
  FileText,
  Building2,
  Compass,
  MessageSquareText,
  PhoneCall,
  Sparkles,
  ExternalLink,
  Layers,
  Wrench,
  Search,
} from "lucide-react";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroSlides = [
    {
      id: "slide-rig",
      image: "/images/hero-rig.jpg",
      title: "Heavy-Duty PRD DTH & Mud Rotary Rig Fleet",
      badge: "750m Depth Capacity • 800 kN Pull-up",
      subtitle:
        "Engineered for deep volcanic basalt, ignimbrite, and complex geothermal aquifers across Ethiopia.",
    },
    {
      id: "slide-geophysics",
      image: "/images/field-hydrogeology.jpg",
      title: "Scientific SAS 1000 Geophysical Aquifer Delineation",
      badge: "ABEM Terrameter SAS 1000 • VES Surveys",
      subtitle:
        "High-resolution apparent resistivity logging, 2-meter lithology sampling, and verified fracture mapping.",
    },
    {
      id: "slide-compressor",
      image: "/images/compressor-pump.jpg",
      title: "High-Pressure Air Surging & Well Rehabilitation",
      badge: "1,350 CFM / 450 PSI • Yield Restoration",
      subtitle:
        "Multi-stage STPP chemical soaking, double-tube air jetting, and 72-hour certified pumping tests.",
    },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, [heroSlides.length]);

  // Auto-advance slides every 7 seconds when not paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 7000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("twwd:open-ai"));
  };

  // 4 Deepest Flagship Wells
  const flagshipDeepWells = TWWD_PROJECTS.slice(0, 4);

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* =========================================================================
          HERO SECTION: FULL-BLEED INTERACTIVE IMAGE SLIDER (NO VIDEO)
          Navy-Teal Gradient Overlay + Smooth Subtle Ken Burns Pan/Zoom
         ========================================================================= */}
      <section
        className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0A1F38]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Visual Slider */}
        <div className="absolute inset-0 w-full h-full overflow-hidden select-none">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover object-[center_35%] filter brightness-[0.85] contrast-[1.08] transition-transform duration-[12000ms] ease-out ${
                  idx === currentSlide ? "scale-105 translate-x-1" : "scale-100 translate-x-0"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Balanced Navy-Teal Gradient Overlay to Make Machinery Pop while Text Remains Crisp */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,31,56,0.85) 0%, rgba(14,116,144,0.58) 50%, rgba(10,31,56,0.88) 100%)",
          }}
        />

        {/* Geologic Subsurface Grid Overlay */}
        <div className="absolute inset-0 z-10 opacity-15 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="heroGridPattern" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#06B6D4" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGridPattern)" />
          </svg>
        </div>

        {/* Hero Content Container */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left flex flex-col justify-center items-center lg:items-start">
          {/* Top Grade One Certification Badge */}
          <Reveal direction="down" delay={100}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-cyan-400/40 text-cyan-200 text-xs sm:text-sm font-semibold mb-6 shadow-xl">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              <span>Grade One Water Well Drilling General Contractor</span>
              <span className="hidden sm:inline text-cyan-400/60">•</span>
              <span className="text-amber-300 font-mono font-bold">Cert. WWDC/1/260</span>
            </div>
          </Reveal>

          {/* Headline */}
          <Reveal direction="up" delay={200}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-heading tracking-tight max-w-4xl leading-[1.12] mb-6">
              Precision Deep Water Well Drilling{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-amber-300 bg-clip-text text-transparent">
                Up to 750 Meters
              </span>
            </h1>
          </Reveal>

          {/* Subheadline: Complex Formations, Deepest 500m Well & 24/7 Two-Shift Operations */}
          <Reveal direction="up" delay={300}>
            <p className="text-base sm:text-xl text-slate-100 max-w-3xl leading-relaxed mb-9 font-medium drop-shadow-sm">
              Certified Grade One Contractor (License{" "}
              <strong className="text-amber-300 font-bold">WWDC/1/260</strong>, Addis Ababa).
              Engineering high-yield production boreholes across Ethiopia's complex volcanic basalt,
              ignimbrite, and sedimentary formations up to 750m, backed by continuous{" "}
              <strong className="text-cyan-300 font-bold">24/7 two-shift field drilling operations</strong>{" "}
              and our milestone{" "}
              <strong className="text-white font-bold">500m Birhan Goah Real Estate</strong> borehole.
            </p>
          </Reveal>

          {/* Prominent Call to Action Buttons */}
          <Reveal direction="up" delay={400}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              {/* Request Drilling Quote */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm sm:text-base shadow-2xl shadow-amber-950/50 border border-amber-300/40 active:scale-95 transition-all group"
              >
                <span>Request Drilling Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* View Projects */}
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-sm sm:text-base border border-white/20 hover:border-cyan-300/60 shadow-xl active:scale-95 transition-all"
              >
                <span>View 25+ Projects</span>
                <ChevronRight className="w-5 h-5 text-cyan-300" />
              </Link>

              {/* Ask TWWD Technical AI */}
              <button
                onClick={openAIChat}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#0A1F38]/90 hover:bg-[#0A1F38] backdrop-blur-md text-white font-bold text-sm sm:text-base border border-cyan-400/50 hover:border-cyan-300 shadow-xl shadow-[#0A1F38]/50 active:scale-95 transition-all group"
              >
                <MessageSquareText className="w-5 h-5 text-cyan-300 group-hover:scale-110 transition-transform" />
                <span>Ask TWWD AI</span>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Bilingual
                </span>
              </button>
            </div>
          </Reveal>

          {/* Quick Credential Checkmarks */}
          <Reveal direction="up" delay={500}>
            <div className="mt-10 pt-6 border-t border-white/15 w-full flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-8 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>ABEM SAS 1000 Geophysics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Mud Rotary & DTH Air Percussion</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>72-Hour Constant Rate Pumping Tests</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>500m Downhole CCTV Inspection</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Slider Controls: Prev/Next Buttons & Active Slide Badge */}
        <div className="absolute bottom-6 left-0 right-0 z-20 px-4 sm:px-8 max-w-7xl mx-auto flex items-center justify-between pointer-events-none">
          {/* Active slide metadata caption */}
          <div className="hidden md:flex items-center gap-3 bg-[#0A1F38]/85 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-white text-xs pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-semibold">{heroSlides[currentSlide].badge}</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300 truncate max-w-xs">
              {heroSlides[currentSlide].title}
            </span>
          </div>

          {/* Navigation Arrows & Dot Indicators */}
          <div className="flex items-center gap-2 pointer-events-auto ml-auto">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 transition-all hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Slide dots */}
            <div className="flex items-center gap-1.5 px-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === currentSlide ? "w-6 bg-cyan-400" : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 transition-all hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ANIMATED PROOF METRICS STRIP (750m, 500m, 25+, 24/7, Grade 1)
         ========================================================================= */}
      <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-[#E2E8F0] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Metric 1: 750m Max Rig Capacity */}
            <Reveal direction="up" delay={50}>
              <div
                className={`bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 flex flex-col justify-between group ${cardHoverElevation}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 rounded-xl bg-[#0E7490]/10 group-hover:bg-[#0E7490]/20 border border-[#0E7490]/20 transition-colors">
                    <Droplets className="w-6 h-6 text-[#0E7490]" />
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400 tracking-wider uppercase">
                    Rig Specification
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight mb-1">
                    <AnimatedCounter target={750} suffix="m" />
                  </div>
                  <div className="text-sm font-bold text-[#0A1F38] mb-0.5">
                    Max Rig Capacity
                  </div>
                  <div className="text-xs text-[#0E7490] font-semibold mb-2">
                    ከፍተኛ የቁፋሮ አቅም
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                    Heavy-duty rotary mud circulation and DTH air percussion capability.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Metric 2: 500m Deepest Executed Well */}
            <Reveal direction="up" delay={150}>
              <div
                className={`bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-amber-500/40 flex flex-col justify-between group ${cardHoverElevation}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 rounded-xl bg-[#D97706]/10 group-hover:bg-[#D97706]/20 border border-[#D97706]/20 transition-colors">
                    <Award className="w-6 h-6 text-[#D97706]" />
                  </span>
                  <span className="text-[11px] font-mono font-bold text-amber-600 tracking-wider uppercase">
                    Proven Execution
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-[#D97706] font-heading tracking-tight mb-1">
                    <AnimatedCounter target={500} suffix="m" />
                  </div>
                  <div className="text-sm font-bold text-[#0A1F38] mb-0.5">
                    Deepest Executed Well
                  </div>
                  <div className="text-xs text-[#0E7490] font-semibold mb-2">
                    በጥልቀት የተቆፈረ ጉድጓድ
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                    Birhan Goah Real Estate production well with 100% final client acceptance.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Metric 3: 25+ Completed Production Wells */}
            <Reveal direction="up" delay={250}>
              <div
                className={`bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 flex flex-col justify-between group ${cardHoverElevation}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 rounded-xl bg-[#0E7490]/10 group-hover:bg-[#0E7490]/20 border border-[#0E7490]/20 transition-colors">
                    <Building2 className="w-6 h-6 text-[#0E7490]" />
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400 tracking-wider uppercase">
                    Track Record
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight mb-1">
                    <AnimatedCounter target={25} suffix="+" />
                  </div>
                  <div className="text-sm font-bold text-[#0A1F38] mb-0.5">
                    Completed Production Wells
                  </div>
                  <div className="text-xs text-[#0E7490] font-semibold mb-2">
                    የተጠናቀቁ ከፍተኛ ምርት ጉድጓዶች
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                    Aviation, industrial, real estate, and municipal deep boreholes.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Metric 4: 24/7 Two-Shift Operations */}
            <Reveal direction="up" delay={350}>
              <div
                className={`bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 flex flex-col justify-between group ${cardHoverElevation}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500/20 border border-emerald-500/20 transition-colors">
                    <Clock className="w-6 h-6 text-emerald-600" />
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-600 tracking-wider uppercase">
                    Field Rig Readiness
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight mb-1">
                    <AnimatedCounter target={24} suffix="/7" />
                  </div>
                  <div className="text-sm font-bold text-[#0A1F38] mb-0.5">
                    Two-Shift Operations
                  </div>
                  <div className="text-xs text-[#0E7490] font-semibold mb-2">
                    የ24/7 የሁለት ፈረቃ ስራ
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                    Non-stop 12-hour rotating day/night drilling teams and self-sufficient support.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          NUMBERED CORE SERVICES: 01 TO 06 ORCHID BUSINESS GROUP POLISH
          Each showing Technical Process + Client Outcome
         ========================================================================= */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5" />
                Comprehensive Hydrogeological Engineering
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight">
                Numbered Core Hydrogeological & Drilling Services
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                From high-precision ABEM SAS 1000 geophysical survey arrays down to 500m borehole camera
                inspections and electromechanical solar integration, Tikur Wuha provides end-to-end
                groundwater infrastructure.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0E7490] hover:text-[#0A1F38] group flex-shrink-0"
            >
              <span>Request Engineering Scoping</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Orchid-Style 01 to 06 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TWWD_CORE_SERVICES.map((service, index) => (
              <Reveal key={service.id} direction="up" delay={index * 80}>
                <div
                  className={`bg-white rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:border-cyan-500/50 flex flex-col justify-between h-full ${cardHoverElevation}`}
                >
                  {/* Top visual banner & number badge */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F38] via-[#0A1F38]/30 to-transparent" />

                    {/* Prominent Number Badge (Orchid Style) */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0E7490] to-[#0A1F38] border border-cyan-400/40 text-white font-mono font-black text-sm flex items-center justify-center shadow-lg">
                        {service.number}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md text-cyan-200 text-xs font-mono font-bold border border-white/10">
                        {service.tag}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-[#0A1F38] font-heading mb-1 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#0E7490] font-semibold mb-3">
                        {service.titleAm}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                        {service.shortDesc}
                      </p>

                      {/* Technical Process & Client Outcome Box */}
                      <div className="space-y-2.5 mb-5 bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200 text-xs">
                        <div>
                          <span className="font-bold text-[#0A1F38] uppercase text-[10px] tracking-wider block text-cyan-800">
                            Technical Process:
                          </span>
                          <span className="text-slate-600">{service.process}</span>
                        </div>
                        <div className="pt-2 border-t border-slate-200">
                          <span className="font-bold text-[#D97706] uppercase text-[10px] tracking-wider block">
                            Client Outcome:
                          </span>
                          <span className="text-slate-700 font-medium">{service.clientOutcome}</span>
                        </div>
                      </div>

                      {/* Key Features List */}
                      <div className="space-y-1.5 mb-6">
                        {service.features.map((f, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-[#0A1F38]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA Row */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:text-[#B45309]"
                      >
                        <span>Inquire Service</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={openAIChat}
                        className="text-xs font-semibold text-slate-500 hover:text-[#0E7490] flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                        <span>Ask AI Specs</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURED FLAGSHIP PROJECTS PREVIEW: 4 DEEPEST WELLS
          Birhan Goah (500m), Filwuha (450m), Sheger (420m), Ethiopian Airlines (360m)
         ========================================================================= */}
      <section className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D97706]/10 text-[#D97706] text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              Verified Production Track Record
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight">
              Flagship Deep Wells Across Ethiopia
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Overcoming dense basaltic lava sheets, geothermal fault zones, and critical national
              infrastructure requirements to deliver high-yield sustainable production wells.
            </p>
          </div>

          {/* 4 Deepest Wells Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 mb-12">
            {flagshipDeepWells.map((project, idx) => (
              <Reveal key={project.id} direction="up" delay={idx * 100}>
                <div
                  className={`bg-white rounded-3xl p-6 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/50 flex flex-col justify-between h-full ${cardHoverElevation}`}
                >
                  <div>
                    {/* Top Depth & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#0E7490]/10 text-[#0E7490] border border-[#0E7490]/20 font-mono">
                        {project.badge}
                      </span>
                      <span className="text-2xl font-black text-[#D97706] font-mono">
                        {project.depth}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#0A1F38] font-heading mb-2 leading-snug">
                      {project.title}
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">Client: {project.client}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-mono flex items-center justify-between">
                    <span className="truncate">
                      <strong className="text-slate-700">Acceptance:</strong>{" "}
                      {project.acceptanceRate || "100% Verified"}
                    </span>
                    <span className="text-cyan-700 font-bold ml-1">Grade 1</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* View All 25+ Projects Button */}
          <div className="text-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#0A1F38] hover:bg-[#0E7490] text-white font-bold text-sm shadow-xl transition-all group"
            >
              <span>View All 25+ Completed Production Wells</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TRUSTED BY LEADING ORGANIZATIONS & CLIENTS
          Partner Logo & Scope Grid (Ethiopian Airlines, MIDROC, ASER, AAWSA, etc.)
         ========================================================================= */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
              Enterprise & Institutional Trust
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading tracking-tight">
              Trusted By Leading Organizations & Clients
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Commended by national flag carriers, premier geological explorers, and civil contractors.
            </p>
          </div>

          {/* Partner Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TWWD_CLIENT_PARTNERS.map((partner, pIdx) => (
              <Reveal key={partner.id} direction="up" delay={pIdx * 60}>
                <div
                  className={`bg-[#F8FAFC] rounded-2xl p-5 border border-[#E2E8F0] hover:border-cyan-500/50 flex flex-col justify-between h-full group ${cardHoverElevation}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-md bg-white text-[10px] font-mono font-bold text-cyan-800 border border-slate-200">
                        {partner.tag}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                    <h3 className="text-sm font-bold text-[#0A1F38] font-heading group-hover:text-[#0E7490] transition-colors mb-1">
                      {partner.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mb-3">{partner.sector}</p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200/80 text-[11px] text-slate-600 leading-tight">
                    <span className="font-semibold text-slate-700">Scope:</span> {partner.verifiedScope}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Testimonial Appraisal Quotes */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TWWD_TESTIMONIALS.map((item, idx) => (
              <Reveal key={idx} direction={idx === 0 ? "right" : "left"} delay={200}>
                <div
                  className={`bg-white rounded-3xl p-7 sm:p-8 border border-[#E2E8F0] shadow-sm relative overflow-hidden flex flex-col justify-between h-full ${cardHoverElevation}`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100 to-transparent rounded-bl-full pointer-events-none opacity-40" />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-[#D97706]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Official Client Reference
                        </span>
                      </div>
                      <span className="text-xs font-mono text-cyan-800 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                        Verified Execution
                      </span>
                    </div>

                    <blockquote className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-5 font-serif">
                      “{item.quote}”
                    </blockquote>

                    {/* Amharic Translation Snippet */}
                    <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 mb-5 font-sans">
                      <div className="font-bold text-[10px] text-[#0E7490] uppercase tracking-wider mb-0.5">
                        የአማርኛ ማጠቃለያ፡
                      </div>
                      {item.quoteAm}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black text-[#0A1F38] font-heading">
                        {item.client}
                      </div>
                      <div className="text-xs text-slate-500">{item.role}</div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <span className="text-[11px] font-semibold text-[#0E7490] block">
                        Verified Project
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {item.projectHighlight}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: 24/7 CALL TO ACTION & CONSULTATION INVITATION
         ========================================================================= */}
      <section className="bg-gradient-to-br from-[#0A1F38] via-[#071526] to-[#0A1F38] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-[#0E7490]/30 to-transparent p-8 sm:p-12 rounded-3xl border border-[#0E7490]/40 backdrop-blur-sm shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D97706]/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5" />
                24/7 Field Dispatch Ready • Addis Ababa Bole Sub-City
              </div>
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight">
                Plan Your Deep Borehole With Certified Grade One Precision
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Connect directly with our senior hydrogeologists and drilling superintendents in
                Addis Ababa. We provide scientific lithological evaluation, SAS 1000 logging,
                and site-specific BOQs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm shadow-lg shadow-amber-950/50 transition-all text-center"
              >
                <span>Request Project Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:+251982838353"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-slate-600 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#D97706]" />
                <span>+251 98 283 8353</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
