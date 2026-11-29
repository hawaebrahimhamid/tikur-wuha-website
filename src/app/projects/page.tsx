"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TWWD_PROJECTS,
  TWWD_TESTIMONIALS,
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
} from "lucide-react";

type ProjectCategoryFilter = "all" | "ultra-deep" | "commercial" | "real-estate" | "religious";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Projects (25+)" },
    { id: "ultra-deep", label: "Ultra-Deep Wells (≥350m)" },
    { id: "commercial", label: "Commercial & Aviation" },
    { id: "real-estate", label: "Real Estate & Apartments" },
    { id: "religious", label: "Religious Institutions" },
  ];

  // Flagship spotlight projects (>=350m)
  const flagshipProjects = TWWD_PROJECTS.filter(
    (p) => p.depthValue >= 350 && p.highlight
  );

  // Filtered projects
  const filteredProjects = TWWD_PROJECTS.filter((project) => {
    let matchesCategory = false;
    if (activeCategory === "all") {
      matchesCategory = true;
    } else if (activeCategory === "ultra-deep") {
      matchesCategory = project.depthValue >= 350;
    } else {
      matchesCategory = project.category === activeCategory;
    }

    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.geology.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal direction="up" delay={50}>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
              <Award className="w-4 h-4 text-[#D97706]" />
              25+ Completed Production Wells Nationwide
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              Completed Projects & Field References
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed">
              From our milestone 500m Birhan Goah Real Estate production well to Ethiopian Airlines HQ,
              complex geothermal fault zones at Filwuha Kazanchis, and municipal networks, explore our proven track record across Ethiopia.
            </p>
          </div>
        </Reveal>

        {/* Flagship Ultra-Deep Wells (350m - 500m) Spotlight Banner */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-mono uppercase text-[#D97706] font-bold tracking-wider block">
                Engineering Highlights
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading">
                Flagship Ultra-Deep Wells (350m–500m)
              </h2>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 text-[#D97706] text-xs font-bold border border-[#D97706]/30">
              <Sparkles className="w-3.5 h-3.5" />
              High Transmissivity Formations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flagshipProjects.map((p, idx) => (
              <Reveal key={p.id} direction="up" delay={idx * 80}>
                <div
                  className={`bg-[#0A1F38] text-white rounded-3xl p-6 shadow-xl border border-[#0E7490]/40 flex flex-col justify-between hover:border-cyan-400 group h-full ${cardHoverElevation}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 rounded-md bg-white/10 text-cyan-300 font-mono text-xs font-bold border border-cyan-400/20">
                        {p.badge}
                      </span>
                      <span className="text-2xl font-black text-[#D97706] font-mono">
                        {p.depth}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white font-heading mb-2 leading-snug group-hover:text-cyan-300 transition-colors">
                      {p.title}
                    </h3>
                    <div className="text-xs text-slate-300 space-y-1 mb-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-[#D97706] flex-shrink-0" />
                        <span className="truncate">{p.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400">
                        <Building2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span className="truncate">Client: {p.client}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-amber-300">
                    <span>72h Certified Yield</span>
                    <span className="text-cyan-400">{p.acceptanceRate || "100% Verified"}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Filter Bar & Search */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2E8F0] shadow-sm mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-mono uppercase text-[#0E7490] font-bold tracking-wider block mb-1">
                Project Archive
              </span>
              <h3 className="text-lg font-bold text-[#0A1F38] font-heading">
                All 25+ Certified Production Well References
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects, clients, depths..."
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
                  onClick={() => setActiveCategory(cat.id as ProjectCategoryFilter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-[#0A1F38] text-white shadow-md shadow-[#0A1F38]/20"
                      : "bg-[#F8FAFC] text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Projects List Grid */}
        <div className="space-y-6 mb-20">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} direction="up" delay={idx * 40}>
              <div
                className={`bg-white rounded-3xl p-6 sm:p-9 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 ${cardHoverElevation}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  {/* Left Info Column */}
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 text-xs font-bold rounded-lg bg-[#0E7490]/10 text-[#0E7490]">
                        {project.badge}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-400">
                        Ref #{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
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
                      <span className="text-[11px] text-slate-400">Grade One Standard</span>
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

        {/* Client Letters & Verifications Summary */}
        <div className="mt-16 bg-[#0A1F38] text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono uppercase text-amber-400 font-bold tracking-wider block mb-1">
              Third-Party Field Appraisals
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Institutional Verifications & Project Completion Handover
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
                className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-cyan-400 mb-3 opacity-60" />
                  <blockquote className="text-xs sm:text-sm text-slate-200 italic leading-relaxed mb-4">
                    “{t.quote}”
                  </blockquote>
                  <div className="text-xs text-slate-400 mb-4 bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="font-bold text-cyan-300 block mb-0.5">የአማርኛ ትርጉም፡</span>
                    {t.quoteAm}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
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
