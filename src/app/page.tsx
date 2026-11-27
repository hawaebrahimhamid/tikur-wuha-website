"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TWWD_METRICS,
  TWWD_SERVICES,
  TWWD_PROJECTS,
  TWWD_TESTIMONIALS,
  TWWD_COMPANY_INFO,
} from "@/lib/twwd-data";
import ServiceVisual from "@/components/ServiceVisual";
import {
  ShieldCheck,
  ChevronRight,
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
} from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"en" | "am">("en");

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("open-twwd-ai"));
  };

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* =========================================================================
          SLIDE 1: SOUNDLESS HERO VIDEO WITH DEEP NAVY-TEAL GRADIENT OVERLAY
         ========================================================================= */}
      <section className="relative pt-28 pb-14 min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#0A1F38]">
        {/* Background Visual Element */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img
            src="/images/hero-rig.jpg"
            alt="Tikur Wuha Drilling Rig"
            className="absolute inset-0 w-full h-full object-cover object-[center_35%] scale-105 filter brightness-90"
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero-rig.jpg"
            className="absolute inset-0 w-full h-full object-cover object-[center_35%] scale-105 filter brightness-90"
          >
            <source src="/videos/drilling-hero.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Required Deep Navy-Teal Gradient Overlay:
            linear-gradient(135deg, rgba(10,31,56,0.72), rgba(14,116,144,0.55), rgba(10,31,56,0.76)) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,31,56,0.72), rgba(14,116,144,0.55), rgba(10,31,56,0.76))",
          }}
        />

        {/* Geologic Subsurface Grid Overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="heroGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#06B6D4" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGrid)" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left flex flex-col justify-center items-center lg:items-start">
          {/* Top Certification Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-cyan-400/40 text-cyan-200 text-xs sm:text-sm font-semibold mb-6 shadow-lg animate-in fade-in duration-700">
            <ShieldCheck className="w-4 h-4 text-[#D97706]" />
            <span>Grade One Water Well Drilling Contractor</span>
            <span className="hidden sm:inline text-cyan-400/60">•</span>
            <span className="hidden sm:inline text-amber-300 font-mono">WWDC/1/260</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-heading tracking-tight max-w-4xl leading-[1.12] mb-6">
            Precision Deep Water Well Drilling{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-amber-300 bg-clip-text text-transparent">
              Up to 750 Meters
            </span>
          </h1>

          {/* Subheadline on Grade One Status & 24/7 Two-Shift Operations */}
          <p className="text-base sm:text-xl text-slate-200 max-w-3xl leading-relaxed mb-9">
            Certified Grade One General Contractor (Certificate No.{" "}
            <strong className="text-amber-300 font-semibold">WWDC/1/260</strong>, Addis Ababa,
            Ethiopia). Delivering high-yield production boreholes through complex volcanic and
            sedimentary aquifers with continuous{" "}
            <strong className="text-cyan-300 font-semibold">24/7 two-shift field drilling operations</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            {/* Request a Drilling Quote */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm sm:text-base shadow-xl shadow-amber-950/40 border border-amber-300/40 active:scale-95 transition-all group"
            >
              <span>Request a Drilling Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Ask TWWD Technical AI */}
            <button
              onClick={openAIChat}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#0A1F38]/80 hover:bg-[#0A1F38] backdrop-blur-md text-white font-bold text-sm sm:text-base border border-cyan-400/50 hover:border-cyan-300 shadow-xl shadow-[#0A1F38]/40 active:scale-95 transition-all group"
            >
              <MessageSquareText className="w-5 h-5 text-cyan-300 group-hover:scale-110 transition-transform" />
              <span>Ask TWWD Technical AI</span>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Bilingual
              </span>
            </button>
          </div>

          {/* Quick Micro-Credentials */}
          <div className="mt-12 pt-8 border-t border-white/10 w-full flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>ABEM SAS 1000 Geophysics</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Rotary Mud & DTH Air Percussion</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>72-Hour Pumping Test Protocols</span>
            </div>
          </div>
        </div>

        {/* Bottom subtle scroll chevron */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-slate-400">
          <span className="text-[10px] font-mono tracking-widest uppercase">Explore Technical Specs</span>
          <div className="w-5 h-9 rounded-full border-2 border-slate-500/60 flex items-start justify-center p-1">
            <div className="w-1.5 h-2 rounded-full bg-cyan-400 animate-bounce" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SLIDE 2: KEY METRICS STRIP
          750m Max Drilling Depth | 18+ Completed Production Wells |
          24/7 Two-Shift Operations | Grade One Certified (WWDC/1/260)
         ========================================================================= */}
      <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-[#E2E8F0] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TWWD_METRICS.map((metric, index) => {
              const icons = [
                <Droplets key="1" className="w-6 h-6 text-[#0E7490]" />,
                <Building2 key="2" className="w-6 h-6 text-[#D97706]" />,
                <Clock key="3" className="w-6 h-6 text-[#0E7490]" />,
                <Award key="4" className="w-6 h-6 text-[#D97706]" />,
              ];

              return (
                <div
                  key={metric.label}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-[#E2E8F0] hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2.5 rounded-xl bg-[#F8FAFC] group-hover:bg-cyan-50 border border-[#E2E8F0] transition-colors">
                      {icons[index]}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-400 tracking-wider uppercase">
                      Metric 0{index + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight mb-1">
                      {metric.value}
                    </div>
                    <div className="text-sm font-bold text-[#0A1F38] mb-0.5">
                      {metric.label}
                    </div>
                    <div className="text-xs text-[#0E7490] font-medium mb-2">
                      {metric.labelAm}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2">
                      {metric.subtext}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SLIDE 3: CORE SERVICES GRID WITH IMAGES
          1. Deep & Shallow Water Well Drilling (/images/hero-rig.jpg)
          2. Water Well Rehabilitation (/images/compressor-pump.jpg)
          3. Geophysical Logging (SAS 1000) & Pumping Tests (/images/field-hydrogeology.jpg)
          4. Borehole Construction & Design (/images/borehole-design.jpg)
         ========================================================================= */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5" />
                Comprehensive Hydrogeological Engineering
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight">
                Core Drilling & Water Well Services
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Delivering complete well life-cycle solutions: scientific resistivity logging,
                rotary/DTH excavation, yield recovery descaling, and high-precision casing design.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0E7490] hover:text-[#0A1F38] group flex-shrink-0"
            >
              <span>Request Custom Engineering Scope</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Services 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {TWWD_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:shadow-xl hover:border-cyan-500/50 transition-all duration-300 flex flex-col"
              >
                {/* Visual / Image Block */}
                <ServiceVisual
                  id={service.id}
                  imageSrc={service.image}
                  title={service.title}
                  tag={service.tag}
                />

                {/* Content Block */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-[#0A1F38] font-heading mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#0E7490] font-semibold mb-3">
                      {service.titleAm}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                      {service.shortDesc}
                    </p>

                    {/* Technical Feature Checkmarks */}
                    <div className="space-y-2 mb-6 bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Technical Highlights:
                      </div>
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-[#0A1F38]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:text-[#B45309]"
                    >
                      <span>Inquire About This Service</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={openAIChat}
                      className="text-xs font-semibold text-slate-500 hover:text-[#0E7490] flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-600" />
                      <span>Ask AI Specs</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SLIDE 4: FLAGSHIP DEEP WELLS & CLEAN TESTIMONIAL CARDS
          1. 450m Filwuha Towfik Mosque
          2. 420m Sheger City Administration
          3. 360m Ethiopian Airlines Group HQ
          Plus clean quote/summary cards from MIDROC Geo Exploration & ASER Construction PLC
         ========================================================================= */}
      <section className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D97706]/10 text-[#D97706] text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              Verified Production Track Record
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight">
              Flagship Deep Wells Across Ethiopia
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Overcoming intense thermal faulting, fractured volcanic ignimbrite, and critical
              infrastructure constraints to yield high-volume sustainable groundwater.
            </p>
          </div>

          {/* 3 Flagship Deep Wells Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {TWWD_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E2E8F0] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-[#0E7490]/10 text-[#0E7490] border border-[#0E7490]/20">
                      {project.badge}
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-[#D97706] font-heading font-mono">
                      {project.depth}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0A1F38] font-heading mb-2">
                    {project.title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span>Client: {project.client}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-mono">
                  <span className="font-bold text-slate-700">Geology:</span> {project.geology}
                </div>
              </div>
            ))}
          </div>

          {/* Clean Testimonial Cards (No scanned letters) */}
          <div className="mt-12">
            <div className="text-center mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A1F38] font-heading">
                Enterprise & Contractor Verifications
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Written appraisal summaries from premier Ethiopian engineering and construction corporations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {TWWD_TESTIMONIALS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E2E8F0] shadow-sm relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-100 to-transparent rounded-bl-full pointer-events-none opacity-50" />

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#D97706]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Official Contractor Reference
                      </span>
                    </div>
                    <span className="text-xs font-mono text-cyan-800 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                      Addis Ababa, Ethiopia
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-base text-slate-700 italic leading-relaxed mb-6 font-serif">
                    “{item.quote}”
                  </blockquote>

                  {/* Amharic Summary */}
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 mb-6 font-sans">
                    <div className="font-bold text-[10px] text-[#0E7490] uppercase tracking-wider mb-0.5">
                      የአማርኛ ማጠቃለያ፡
                    </div>
                    {item.quoteAm}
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
                        Verified Execution
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.projectHighlight}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: HIGH-PRECISION DRILLING RIG FLEET & QUOTE INVITATION
         ========================================================================= */}
      <section className="bg-gradient-to-br from-[#0A1F38] via-[#071526] to-[#0A1F38] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-[#0E7490]/30 to-transparent p-8 sm:p-12 rounded-3xl border border-[#0E7490]/40 backdrop-blur-sm shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D97706]/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5" />
                24/7 Field Dispatch Ready
              </div>
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight">
                Plan Your Deep Borehole With Certified Grade One Precision
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Connect directly with our senior hydrogeologists and mechanical drilling engineers in
                Addis Ababa. We provide scientific lithological evaluation, casing string modeling,
                and site-specific BOQs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-sm shadow-lg shadow-amber-950/50 transition-all text-center"
              >
                <span>Request Project Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:+251911204016"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-slate-600 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#D97706]" />
                <span>+251 91 120 4016</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
