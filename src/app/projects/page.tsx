"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TWWD_PROJECTS,
  TWWD_TESTIMONIALS,
  ProjectItem,
} from "@/lib/twwd-data";
import {
  Award,
  MapPin,
  Building2,
  FileText,
  ArrowRight,
  ShieldCheck,
  Droplets,
  Layers,
  Search,
  Quote,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

type ProjectCategoryFilter = "all" | "ultra-deep" | "commercial" | "real-estate" | "religious";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Projects (18+)" },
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
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
            <Award className="w-4 h-4 text-[#D97706]" />
            18+ Completed Production Wells Nationwide
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
            Completed Projects & Field References
          </h1>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed">
            From national flag-carrier aviation hubs to complex geothermal thermal zones and municipal
            production networks, explore our track record of deep groundwater engineering across Ethiopia.
          </p>
        </div>

        {/* Flagship Deep Wells (350m - 450m) Spotlight Banner */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-mono uppercase text-[#D97706] font-bold tracking-wider block">
                Engineering Highlights
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading">
                Flagship Deep Wells (350m–450m)
              </h2>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 text-[#D97706] text-xs font-bold border border-[#D97706]/30">
              <Sparkles className="w-3.5 h-3.5" />
              High Transmissivity Formations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flagshipProjects.map((p) => (
              <div
                key={p.id}
                className="bg-[#0A1F38] text-white rounded-3xl p-6 shadow-xl border border-[#0E7490]/40 flex flex-col justify-between hover:border-cyan-400 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-md bg-white/10 text-cyan-300 font-mono text-xs font-bold border border-cyan-400/20">
                      {p.depth}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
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
                  <span className="text-cyan-400">100% Verified</span>
                </div>
              </div>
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
                All 18+ Certified Project References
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
            <div
              key={project.id}
              className="bg-white rounded-3xl p-6 sm:p-9 border border-[#E2E8F0] shadow-sm hover:shadow-lg hover:border-cyan-500/40 transition-all"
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
                    <div className="text-2xl sm:text-3xl font-black text-amber-400 font-heading mb-3">
                      {project.depth}
                    </div>

                    <div className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Field Schedule:</span>
                        <span className="font-semibold text-white">24/7 Two-Shift</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Well Development:</span>
                        <span className="font-semibold text-white">5-Step Protocol</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Aquifer Testing:</span>
                        <span className="font-semibold text-emerald-300">72h Constant Rate</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-[11px] text-cyan-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>100% Client Handover Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 mb-16">
            <Award className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-[#0A1F38]">No project records matched your criteria</h4>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search terms or select another category filter.
            </p>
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

        {/* Verified Client Testimonials Section */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-3">
              <Quote className="w-4 h-4 text-[#D97706]" />
              Verified Client References
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              Verified Industry Endorsements
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Leading exploration institutions and general civil contractors attest to our drilling
              discipline, geological reporting accuracy, and on-schedule execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TWWD_TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="p-3 rounded-2xl bg-[#0E7490]/10 text-[#0E7490]">
                      <Quote className="w-6 h-6" />
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-md border border-amber-200">
                      Official Client Statement
                    </span>
                  </div>

                  <div className="mb-4">
                    <span className="text-xs font-mono font-bold uppercase text-[#0E7490] block mb-1">
                      Project Reference
                    </span>
                    <h4 className="text-base font-bold text-[#0A1F38]">
                      {t.projectReference}
                    </h4>
                  </div>

                  <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed italic mb-6">
                    “{t.quote}”
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-[#0A1F38] font-heading text-base">
                      {t.client}
                    </h5>
                    <span className="text-xs text-slate-500 block">
                      {t.role} • {t.location}
                    </span>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-[#D97706]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#0A1F38] rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black font-heading">
              Ready to Discuss Your Deep Water Well Project?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our engineering superintendents review site lithology and prepare complete engineering BOQs within 24 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm shadow-md transition-all whitespace-nowrap"
          >
            Request Official Quotation
          </Link>
        </div>
      </div>
    </div>
  );
}
