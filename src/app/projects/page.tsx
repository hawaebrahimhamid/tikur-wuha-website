import React from "react";
import Link from "next/link";
import { TWWD_PROJECTS, TWWD_TESTIMONIALS } from "@/lib/twwd-data";
import {
  Award,
  MapPin,
  Building2,
  FileText,
  ArrowRight,
  ShieldCheck,
  Droplets,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "Projects & Deep Wells | TIKUR WUHA WELL DRILLING AND RELATED WORK PLC",
  description:
    "Explore our 18+ completed deep production wells including 450m Filwuha Towfik Mosque, 420m Sheger City Administration, and 360m Ethiopian Airlines Group HQ.",
};

export default function ProjectsPage() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4">
            <Award className="w-4 h-4 text-[#D97706]" />
            Completed Production Wells & References
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
            Flagship Deep Water Well Projects
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            With 18+ major production wells drilled and commissioned nationwide, Tikur Wuha Well
            Drilling PLC delivers reliable groundwater for municipal governments, corporate
            campuses, and community institutions.
          </p>
        </div>

        {/* Detailed Projects Grid */}
        <div className="space-y-8 mb-20">
          {TWWD_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] shadow-sm hover:shadow-lg transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 text-xs font-bold rounded-lg bg-[#0E7490]/10 text-[#0E7490]">
                      {project.badge}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      Project Reference 0{idx + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading">
                    {project.title}
                  </h2>

                  <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#0E7490]" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-[#D97706]" />
                      <span>Client: {project.client}</span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <strong className="text-[#0A1F38] block mb-1">Subsurface Geological Formation:</strong>
                    <span>{project.geology}</span>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-[#0A1F38] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-mono uppercase text-cyan-300 font-bold block mb-1">
                      Final Drilled Depth
                    </span>
                    <div className="text-3xl sm:text-4xl font-black text-amber-400 font-heading mb-4">
                      {project.depth}
                    </div>

                    <div className="space-y-2 text-xs text-slate-300 border-t border-slate-700 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Operations:</span>
                        <span className="font-semibold text-white">24/7 Two-Shift</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Testing:</span>
                        <span className="font-semibold text-white">72h Pumping Test</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Status:</span>
                        <span className="font-semibold text-emerald-400">Commissioned & Active</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-700">
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E7490] hover:bg-[#06B6D4] text-white font-bold text-xs transition-colors"
                    >
                      <span>Inquire About Similar Depth</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contractor Testimonials */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8F0] shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-black text-[#0A1F38] font-heading mb-2">
              Verified Contractor Reference Appraisals
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Clean summaries of performance evaluations issued by enterprise exploration and construction partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TWWD_TESTIMONIALS.map((test, i) => (
              <div key={i} className="p-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between">
                <blockquote className="text-sm text-slate-700 italic leading-relaxed mb-6 font-serif">
                  “{test.quote}”
                </blockquote>
                <div className="pt-4 border-t border-slate-200">
                  <div className="font-bold text-sm text-[#0A1F38] font-heading">{test.client}</div>
                  <div className="text-xs text-slate-500">{test.role} • {test.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
