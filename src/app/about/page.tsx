import React from "react";
import Link from "next/link";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";
import {
  ShieldCheck,
  Award,
  Layers,
  Clock,
  CheckCircle2,
  Users,
  Compass,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "About Us | TIKUR WUHA WELL DRILLING AND RELATED WORK PLC",
  description:
    "Learn about Tikur Wuha Well Drilling, Grade One Contractor (Certificate No. WWDC/1/260) with over 18 major deep wells drilled up to 750 meters depth in Ethiopia.",
};

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-[#D97706]" />
            Corporate Credentials & Heritage
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
            About Tikur Wuha Well Drilling PLC
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Registered Grade One Water Well Drilling & Rehabilitation General Contractor under the
            Ministry of Water and Energy (Certificate No.{" "}
            <span className="text-[#D97706] font-bold">WWDC/1/260</span>), based in Addis Ababa,
            Ethiopia.
          </p>
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-7 rounded-2xl border border-[#E2E8F0] shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#0A1F38] text-cyan-300 flex items-center justify-center mb-5">
              <Award className="w-6 h-6 text-[#D97706]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F38] font-heading mb-2">
              Grade One Certification
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Certified at the top classification level (WWDC/1/260), allowing nationwide deployment
              for deep exploratory and municipal production wells up to 750 meters depth.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#E2E8F0] shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#0E7490] text-white flex items-center justify-center mb-5">
              <Clock className="w-6 h-6 text-amber-300" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F38] font-heading mb-2">
              24/7 Two-Shift Operations
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our rotational drilling crews work in non-stop 12-hour shifts, ensuring rapid penetration
              rates, continuous borehole mud conditioning, and accelerated project delivery.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#E2E8F0] shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#0A1F38] text-white flex items-center justify-center mb-5">
              <Compass className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F38] font-heading mb-2">
              Hydrogeological Rigor
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every well is guided by scientific lithology logging, ABEM SAS 1000 geophysical data,
              and 72-hour aquifer testing to guarantee sustainable long-term discharge.
            </p>
          </div>
        </div>

        {/* Detailed Corporate Profile */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E2E8F0] shadow-sm mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading">
                Engineering Water Security Across Ethiopia
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Founded with a mission to deliver resilient groundwater infrastructure, Tikur Wuha
                Well Drilling and Related Work PLC has grown into one of Ethiopia’s leading specialized
                water contractors. We combine heavy mechanical drilling power with in-depth
                hydrogeological science to tap into high-yielding aquifers beneath challenging volcanic
                strata.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From high-capacity municipal wells in Sheger City to sensitive industrial infrastructure
                at Ethiopian Airlines and complex thermal zones at Filwuha Towfik Mosque, our portfolio
                demonstrates unwavering technical excellence and safety discipline.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#0A1F38] font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0E7490]" />
                  <span>Licensed under Ministry of Water</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0E7490]" />
                  <span>Heavy Rotary & DTH Air Rigs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0E7490]" />
                  <span>25+ Completed Deep Wells</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0E7490]" />
                  <span>Bilingual Technical Team</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0A1F38] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-amber-400 tracking-wider">
                  Registration Details
                </span>
                <h3 className="text-lg font-bold text-white mt-1 mb-4 font-heading">
                  Ministry Registry & Compliance
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Company Name</span>
                    <span className="font-semibold text-white">{TWWD_COMPANY_INFO.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Amharic Name</span>
                    <span className="font-semibold text-white">{TWWD_COMPANY_INFO.amharicName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Certificate Number</span>
                    <span className="font-bold text-amber-400 font-mono text-sm">
                      {TWWD_COMPANY_INFO.licenseNo}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Contractor Grade</span>
                    <span className="font-semibold text-cyan-300">Grade One General Contractor</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Headquarters</span>
                    <span className="font-semibold text-white">{TWWD_COMPANY_INFO.address}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-700">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-xs sm:text-sm transition-all"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
