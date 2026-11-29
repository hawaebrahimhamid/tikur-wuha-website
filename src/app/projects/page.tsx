"use client";

import React, { useState } from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import {
  TWWD_PROJECTS,
  TWWD_TESTIMONIALS,
  ProjectItem,
} from "@/lib/twwd-data";
import { Reveal, cardHoverElevation } from "@/components/MotionPrimitives";
import {
  Award,
  MapPin,
  Building2,
  FileText,
  ArrowRight,
  ShieldCheck,
  Droplets,
  Search,
  Quote,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Layers,
  Compass,
} from "lucide-react";

type SectorFilter = "all" | "ultra-deep" | "commercial-realestate" | "religious";

export default function ProjectsPage() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeSector, setActiveSector] = useState<SectorFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // 4 Default Flagship Ultra-Deep Wells
  const flagshipProjects = TWWD_PROJECTS.slice(0, 4);

  const sectorFilters = [
    { id: "all", label: "All Projects (25+)" },
    { id: "ultra-deep", label: "Ultra-Deep (≥350m)" },
    { id: "commercial-realestate", label: "Real Estate & Commercial" },
    { id: "religious", label: "Religious & Institutional" },
  ];

  // Filtered projects for the expanded 25+ directory
  const filteredProjects = TWWD_PROJECTS.filter((project) => {
    let matchesSector = false;
    if (activeSector === "all") {
      matchesSector = true;
    } else if (activeSector === "ultra-deep") {
      matchesSector = project.depthValue >= 350;
    } else if (activeSector === "commercial-realestate") {
      matchesSector =
        project.category === "commercial" || project.category === "real-estate";
    } else if (activeSector === "religious") {
      matchesSector = project.category === "religious";
    }

    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.geology.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.depth.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSector && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            HEADER & EXECUTIVE INTRO
           ========================================================================= */}
        <Reveal direction="up" delay={50}>
          <div className="max-w-4xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
              <Award className="w-4 h-4 text-[#D97706]" />
              25+ Completed Production Wells Nationwide • Zero Litigation
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              Completed Production Boreholes
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed font-medium">
              Explore our proven track record of deep groundwater engineering across Ethiopia:
              from national aviation infrastructure at Ethiopian Airlines Group HQ to complex geothermal fault zones
              at Filwuha and our landmark{" "}
              <strong className="text-[#0A1F38]">500-meter Birhan Goah Real Estate</strong> production borehole.
            </p>
          </div>
        </Reveal>

        {/* =========================================================================
            SECTION 1: 4 FLAGSHIP ULTRA-DEEP PRODUCTION BOREHOLES (DEFAULT SHOWCASE)
           ========================================================================= */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase text-[#D97706] font-bold tracking-wider block mb-1">
                Engineering Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading">
                4 Flagship Ultra-Deep Production Boreholes (360m–500m)
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-[#D97706] text-xs font-bold border border-[#D97706]/30 self-start sm:self-auto font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              100% Final Client Acceptance
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flagshipProjects.map((p, idx) => (
              <Reveal key={p.id} direction="up" delay={idx * 80}>
                <div
                  className={`bg-[#0A1F38] text-white rounded-3xl overflow-hidden border border-[#0E7490]/40 shadow-xl flex flex-col justify-between hover:border-cyan-400 h-full group ${cardHoverElevation}`}
                >
                  <div>
                    {/* Visual Photo / Fallback Box */}
                    <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                      <SafeImage
                        src={`/images/projects/${p.id}.jpg`}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        fallbackIcon={<Compass className="w-8 h-8 text-cyan-300" />}
                        fallbackText={`${p.depth} Deep Borehole`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F38] via-[#0A1F38]/30 to-transparent pointer-events-none" />

                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md text-cyan-300 font-mono text-xs font-bold border border-cyan-400/30">
                          {p.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3">
                        <span className="px-2.5 py-1 rounded-md bg-[#D97706] text-white font-mono text-xs font-bold shadow-md">
                          {p.depth}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-white font-heading mb-2 leading-snug group-hover:text-cyan-300 transition-colors">
                        {p.title}
                      </h3>

                      <div className="text-xs text-slate-300 space-y-1.5 mb-4">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <MapPin className="w-3.5 h-3.5 text-[#D97706] flex-shrink-0" />
                          <span className="truncate">{p.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Building2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                          <span className="truncate">Client: {p.client}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mb-4 border-t border-white/10 pt-3">
                        {p.description}
                      </p>

                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-300">
                        <strong className="text-amber-400 block text-[10px] uppercase font-mono mb-0.5">
                          Geology:
                        </strong>
                        <span className="leading-snug">{p.geology}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-amber-300">
                    <span>{p.completionDate || "Completed"}</span>
                    <span className="text-emerald-400 font-bold">
                      {p.acceptanceRate || "100% Accepted"}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* =========================================================================
            PROMINENT TOGGLE: SHOW ALL 25+ COMPLETED PROJECTS
           ========================================================================= */}
        <div className="mb-14 text-center">
          <button
            onClick={() => setShowAllProjects(!showAllProjects)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#0A1F38] via-[#0E7490] to-[#0A1F38] hover:from-[#0E7490] hover:to-[#0A1F38] text-white font-bold text-sm sm:text-base shadow-xl border border-cyan-400/40 transition-all hover:scale-[1.02] active:scale-95 group"
          >
            <Layers className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform" />
            <span>
              {showAllProjects
                ? "Collapse to 4 Flagship Projects"
                : "Show All 25+ Completed Projects Archive"}
            </span>
            {showAllProjects ? (
              <ChevronUp className="w-5 h-5 text-amber-300" />
            ) : (
              <ChevronDown className="w-5 h-5 text-amber-300" />
            )}
          </button>
          <span className="block text-xs text-slate-500 mt-2">
            Click to explore all residential, commercial, industrial, and religious deep boreholes.
          </span>
        </div>

        {/* =========================================================================
            EXPANDED 25+ PROJECTS DIRECTORY (WHEN TOGGLED)
           ========================================================================= */}
        {showAllProjects && (
          <div className="mb-20 animate-in fade-in duration-500">
            {/* Filter Bar & Search */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2E8F0] shadow-sm mb-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-mono uppercase text-[#0E7490] font-bold tracking-wider block mb-1">
                    Complete Borehole Archive
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A1F38] font-heading">
                    Filter 25+ Production Wells Nationwide
                  </h3>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search client, depth, geology, area..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                  />
                </div>
              </div>

              {/* Sector Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 pt-6">
                {sectorFilters.map((tab) => {
                  const isActive = activeSector === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSector(tab.id as SectorFilter)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-[#0A1F38] text-white shadow-md shadow-[#0A1F38]/20"
                          : "bg-[#F8FAFC] text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filterable Projects List Grid */}
            <div className="space-y-6">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} direction="up" delay={(idx % 6) * 40}>
                  <div
                    className={`bg-white rounded-3xl p-6 sm:p-9 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 ${cardHoverElevation}`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                      {/* Left Info Column */}
                      <div className="lg:col-span-8 space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="px-3 py-1 text-xs font-bold rounded-lg bg-[#0E7490]/10 text-[#0E7490] font-mono">
                            {project.badge}
                          </span>
                          <span className="text-xs font-mono font-bold text-slate-400">
                            Ref #{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                          </span>
                          <span className="text-xs font-bold text-amber-600 uppercase tracking-wider font-mono">
                            • {project.category.replace("-", " ")}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black text-[#0A1F38] font-heading">
                          {project.title}
                        </h3>

                        <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-600 pt-1">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#0E7490]" />
                            <span>{project.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Building2 className="w-4 h-4 text-[#D97706]" />
                            <span>Client: {project.client}</span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                          {project.description}
                        </p>

                        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700">
                          <strong className="text-[#0A1F38] block mb-0.5">Subsurface Geology:</strong>
                          <span>{project.geology}</span>
                        </div>
                      </div>

                      {/* Right Metrics Box */}
                      <div className="lg:col-span-4 bg-[#0A1F38] text-white p-6 sm:p-7 rounded-2xl flex flex-col justify-between h-full">
                        <div>
                          <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold block mb-1">
                            Target Depth
                          </span>
                          <div className="text-2xl sm:text-3xl font-black text-amber-400 font-heading mb-3 font-mono">
                            {project.depth}
                          </div>

                          <div className="space-y-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400">Pumping Test:</span>
                              <span className="text-emerald-400 font-semibold">72-Hour Constant Rate</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400">Acceptance Status:</span>
                              <span className="text-white font-semibold">
                                {project.acceptanceRate || "100% Client Acceptance"}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400">License:</span>
                              <span className="font-mono text-cyan-300">WWDC/1/260</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400">Grade One Quality</span>
                          <Link
                            href="/contact"
                            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                          >
                            <span>Inquire Similar Scope</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 mt-6">
                <Search className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-slate-700">No projects match your filter</h4>
                <p className="text-xs text-slate-500 mt-1">Try resetting your search query or selecting another sector.</p>
                <button
                  onClick={() => {
                    setActiveSector("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-5 py-2 rounded-xl bg-[#0E7490] text-white text-xs font-bold"
                >
                  Reset Project Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SECTION 3: VERIFIED CLIENT COMMENDATIONS (MIDROC & ASER)
           ========================================================================= */}
        <div className="mt-16 bg-[#0A1F38] text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono uppercase text-amber-400 font-bold tracking-wider block mb-1">
              Third-Party Field Appraisals
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Institutional Commendations & Handover Verifications
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              Every production well drilled by Tikur Wuha includes full stratigraphic cutting logs,
              geophysical resistivity curves, step-drawdown aquifer test sheets, and physical/chemical lab potability certificates.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TWWD_TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-cyan-400 mb-3 opacity-60" />
                  <blockquote className="text-xs sm:text-sm text-slate-200 italic leading-relaxed mb-4">
                    “{t.quote}”
                  </blockquote>
                  <div className="text-xs text-slate-300 mb-4 bg-white/5 p-3.5 rounded-2xl border border-white/5">
                    <span className="font-bold text-cyan-300 block mb-0.5">የአማርኛ ማጠቃለያ፡</span>
                    {t.quoteAm}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-white block">{t.client}</span>
                    <span className="text-slate-400 text-[11px]">{t.role}</span>
                  </div>
                  <span className="text-amber-400 font-mono text-[11px] font-semibold">
                    {t.projectReference}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certified under Federal Ministry of Water and Energy License WWDC/1/260</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-amber-300 hover:text-white font-bold transition-colors"
            >
              <span>Schedule Technical Consultation in Addis Ababa</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
