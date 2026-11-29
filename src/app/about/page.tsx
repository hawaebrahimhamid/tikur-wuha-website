"use client";

import React from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { TWWD_COMPANY_INFO, TWWD_LEADERSHIP } from "@/lib/twwd-data";
import { Reveal, cardHoverElevation } from "@/components/MotionPrimitives";
import {
  ShieldCheck,
  Award,
  Clock,
  CheckCircle2,
  Users,
  Compass,
  ArrowRight,
  Droplets,
  Activity,
  Video,
  FileCheck2,
  HardHat,
  Search,
  Sparkles,
  Building2,
  PhoneCall,
  MapPin,
  GraduationCap,
  Globe2,
} from "lucide-react";

export default function AboutPage() {
  const wellDevelopmentSteps = [
    {
      step: 1,
      title: "Chemical Dispersal & 24-Hr STPP Soak",
      subtitle: "Sodium Tri-polyphosphate (STPP) Infiltration",
      desc: "Introduction of food-grade Sodium Tri-polyphosphate (STPP) solution into the aquifer zone, followed by a continuous 24-hour soaking period to chemically disperse bentonite mud cakes and clay binders adhering to borehole walls and gravel pack.",
    },
    {
      step: 2,
      title: "Mechanical Surging & Plunger Agitation",
      subtitle: "Borehole Surge Block Cycling",
      desc: "Deployment of heavy-duty close-tolerance surging plungers cycled vertically across the screen intervals. The resulting bidirectional hydraulic surging forces dispersed clay particles out of aquifer pore throats into the casing sump.",
    },
    {
      step: 3,
      title: "Compressed Air Surging & Air-Lift Evacuation",
      subtitle: "High-Pressure Compressor Agitation",
      desc: "Simultaneous high-pressure air-jetting and surging using our 1,350 CFM / 450 PSI compressor. Pressurized air pulses create rapid pressure oscillations that dislodge fine silts and evacuate them to the surface via open-ended discharge lines.",
    },
    {
      step: 4,
      title: "Double-Tube Air-Lift & High-Velocity Jetting",
      subtitle: "Targeted Screen Zone Washing",
      desc: "Precision double-pipe air-lift string equipped with horizontal high-velocity rotating jet nozzles. Each 2-meter screen slot section is systematically washed until discharged water achieves zero suspended sand content (<1 ppm).",
    },
    {
      step: 5,
      title: "Full-Capacity Over-Pumping & Step Testing",
      subtitle: "Turbidity Elimination & Stabilization",
      desc: "Deep submersible test pumps operate at 120% to 150% of the calculated design yield. Over-pumping stabilizes the graded silica gravel envelope, eliminates residual turbidity, and establishes true laminar inflow before final drawdown testing.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Hero Header */}
        <Reveal direction="up" delay={50}>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              Grade One Certified Contractor • WWDC/1/260
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              About Tikur Wuha Well Drilling PLC
            </h1>
            <p className="text-base sm:text-xl text-slate-700 leading-relaxed font-medium">
              Established in July 2024 and headquartered in Addis Ababa, Bole Sub-City, Woreda 06, House No. New, Tikur
              Wuha Well Drilling and Related Work PLC is a certified Grade One Water Well Drilling Contractor registered under the
              Ethiopian Ministry of Water and Energy (Certificate No. WWDC/1/260).
            </p>
          </div>
        </Reveal>

        {/* Corporate Trust & Performance Metrics Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          <Reveal direction="up" delay={100}>
            <div className={`bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 ${cardHoverElevation}`}>
              <div className="w-11 h-11 rounded-xl bg-[#0A1F38] text-cyan-300 flex items-center justify-center mb-4">
                <Users className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-[#0A1F38] font-heading">30 Staff</div>
              <div className="text-xs font-semibold text-[#0E7490] uppercase tracking-wider mt-0.5">
                14 Technical Specialists
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Drilling superintendents, hydrogeologists, geophysicists, and mud engineers deployed 24/7.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <div className={`bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 ${cardHoverElevation}`}>
              <div className="w-11 h-11 rounded-xl bg-[#0E7490] text-white flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-amber-300" />
              </div>
              <div className="text-2xl font-black text-[#0A1F38] font-heading">500m Milestone</div>
              <div className="text-xs font-semibold text-[#0E7490] uppercase tracking-wider mt-0.5">
                Deepest Executed Well
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Birhan Goah Real Estate 500m deep production borehole with 100% final client acceptance.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up" delay={260}>
            <div className={`bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 ${cardHoverElevation}`}>
              <div className="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center mb-4">
                <FileCheck2 className="w-5 h-5 text-emerald-200" />
              </div>
              <div className="text-2xl font-black text-[#0A1F38] font-heading">25+ Wells</div>
              <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mt-0.5">
                Completed Production Wells
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Zero contract non-performance claims or pending court disputes across all public and private projects.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up" delay={340}>
            <div className={`bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 ${cardHoverElevation}`}>
              <div className="w-11 h-11 rounded-xl bg-[#D97706] text-white flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-black text-[#0A1F38] font-heading">24/7 Shifts</div>
              <div className="text-xs font-semibold text-[#D97706] uppercase tracking-wider mt-0.5">
                Non-Stop Field Rigs
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Two 12-hour rotating technical crews to maintain continuous mud conditioning and borehole advancement.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Company Overview & Profile Section */}
        <Reveal direction="up" delay={100}>
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8F0] shadow-sm mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                  <HardHat className="w-4 h-4 text-[#D97706]" />
                  Institutional Background & Capabilities
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading">
                  Engineering Water Security Across Ethiopia
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  Established in July 2024 and headquartered in Addis Ababa, Bole Sub-City, Woreda 06, House No. New, Tikur
                  Wuha Well Drilling is a premier Grade One Water Well Drilling Contractor registered under the
                  Ethiopian Ministry of Water and Energy.
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Registered under Certificate No. <strong className="text-[#D97706] font-mono">WWDC/1/260</strong>,
                  our headquarters houses technical project engineering, hydrogeological data archives,
                  and mechanical logistics workshops. We combine heavy mechanical drilling power with in-depth
                  subsurface geophysics to tap high-yielding aquifers beneath challenging Ethiopian volcanic rock.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Grade One Contractor (WWDC/1/260)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>750m Rig Depth Capacity Nationwide</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>500m Deepest Executed Well (Birhan Goah)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>25+ Completed Production Wells</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>30 Permanent Staff (14 Specialists)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Zero Litigation & 100% On-Time Record</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0A1F38] text-white p-7 sm:p-9 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-amber-400 tracking-wider">
                    Official Entity Credentials
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white mt-1 mb-4">
                    Registry & Corporate Profile
                  </h3>

                  <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">Corporate Entity</span>
                      <span className="font-semibold text-white">{TWWD_COMPANY_INFO.name}</span>
                    </div>
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">Headquarters Address</span>
                      <span className="font-semibold text-white">{TWWD_COMPANY_INFO.address}</span>
                      <span className="text-cyan-300 text-xs block font-amharic mt-0.5">
                        {TWWD_COMPANY_INFO.addressAm}
                      </span>
                    </div>
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">General Manager</span>
                      <span className="font-semibold text-amber-300">{TWWD_COMPANY_INFO.generalManager}</span>
                    </div>
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">Deputy Manager</span>
                      <span className="font-semibold text-white">{TWWD_COMPANY_INFO.deputyManager}</span>
                    </div>
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">Projects General Manager</span>
                      <span className="font-semibold text-cyan-300">{TWWD_COMPANY_INFO.projectsGeneralManager}</span>
                    </div>
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">Drilling Superintendent</span>
                      <span className="font-semibold text-emerald-300">{TWWD_COMPANY_INFO.drillingSuperintendent}</span>
                    </div>
                    <div className="border-b border-white/10 pb-2">
                      <span className="text-slate-400 text-[11px] block">License & Grade</span>
                      <span className="font-bold text-amber-400 font-mono">
                        {TWWD_COMPANY_INFO.licenseNo} • {TWWD_COMPANY_INFO.badge}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Regulatory Authority</span>
                      <span className="font-semibold text-cyan-200">{TWWD_COMPANY_INFO.ministry}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm shadow-md transition-all group"
                  >
                    <span>Request Engineering Review</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Leadership & Technical Specialists Section (EXACT ORDER 1 TO 4) */}
        <div className="mb-20">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-3">
              <Users className="w-4 h-4 text-[#D97706]" />
              Executive Governance & Technical Specialists
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              Leadership & Technical Specialists
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Structured in exact operational hierarchy, our leadership combines executive governance, operational logistics,
              senior applied hydrogeology, and master electromechanical drilling command.
            </p>
          </div>

          {/* 4 Leadership Specialists in Exact Order */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
            {TWWD_LEADERSHIP.map((leader, lIdx) => (
              <Reveal key={leader.id} direction="up" delay={lIdx * 100}>
                <div
                  className={`bg-white rounded-3xl p-7 sm:p-9 border border-[#E2E8F0] shadow-sm hover:border-cyan-500/40 flex flex-col justify-between h-full ${cardHoverElevation}`}
                >
                  <div>
                    {/* Header with Initials Badge & Category */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A1F38] to-[#0E7490] text-white flex items-center justify-center font-black text-xl shadow-md border border-cyan-400/30 font-mono">
                          {leader.initials}
                        </div>
                        <div>
                          <span className="text-[11px] font-mono text-slate-400 uppercase font-bold block">
                            Specialist 0{leader.order}
                          </span>
                          <span className="text-xs font-bold text-[#0E7490]">
                            {leader.badge}
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#0A1F38]/5 text-[#0A1F38] text-[11px] font-mono font-bold border border-slate-200">
                        {leader.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-[#0A1F38] font-heading mb-0.5">
                      {leader.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="text-xs sm:text-sm font-mono font-bold uppercase text-[#D97706]">
                        {leader.title}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-bold text-[#0E7490] font-amharic">
                        {leader.titleAm}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                      {leader.bio}
                    </p>

                    {/* Verified Credentials Pills */}
                    <div className="space-y-1.5 mb-5 bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200 text-xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Verified Credentials & Experience:
                      </span>
                      {leader.credentials.map((cred, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2 text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0 mt-0.5" />
                          <span>{cred}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>{leader.experience}</span>
                    </div>
                    {leader.languages && (
                      <div className="flex items-center gap-1 text-[11px] font-mono text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                        <Globe2 className="w-3 h-3" />
                        <span>{leader.languages.join(" • ")}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Technical Workforce & Operational Strengths Box */}
          <div className="bg-[#0A1F38] text-white rounded-3xl p-8 sm:p-10 border border-[#0E7490]/40 shadow-xl">
            <div className="mb-6 pb-6 border-b border-white/10">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block mb-1">
                Field Workforce & Operational Standards
              </span>
              <h3 className="text-xl font-bold font-heading text-white">
                Multidisciplinary Technical Specialists & Shift Rigor
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-4">
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block mb-1">
                  Total Workforce
                </span>
                <div className="text-2xl sm:text-3xl font-black text-white font-heading">
                  30 Staff
                </div>
                <div className="text-xs text-amber-300 font-semibold mt-1">
                  14 Technical Specialists
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Senior drilling superintendents, hydrogeologists, geophysicists, mud technicians, and heavy mechanics.
                </p>
              </div>

              <div className="border-b md:border-b-0 lg:border-r border-white/10 pb-4 md:pb-0 lg:pr-4">
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block mb-1">
                  Field Schedule
                </span>
                <div className="text-2xl sm:text-3xl font-black text-white font-heading">
                  24/7 Operations
                </div>
                <div className="text-xs text-slate-300 font-semibold mt-1">
                  Two 12-Hour Daily Shifts
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Rotational day and night technical crews ensure continuous borehole conditioning and faster completion.
                </p>
              </div>

              <div className="border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-4">
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block mb-1">
                  Project Reliability
                </span>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-heading">
                  100% Rate
                </div>
                <div className="text-xs text-slate-300 font-semibold mt-1">
                  On-Time Completion
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Every commissioned production borehole drilled, developed, and handed over to design specifications.
                </p>
              </div>

              <div>
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block mb-1">
                  Legal Standing
                </span>
                <div className="text-2xl sm:text-3xl font-black text-amber-400 font-heading">
                  Zero Claims
                </div>
                <div className="text-xs text-slate-300 font-semibold mt-1">
                  Pristine Performance Record
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Zero contract disputes or non-performance penalties across all federal and private sector engagements.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stepped Well Development Protocol */}
        <div className="bg-[#0A1F38] rounded-3xl p-8 sm:p-12 text-white shadow-xl mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0E7490]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-12 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 border border-cyan-400/30">
              <Droplets className="w-3.5 h-3.5 text-amber-400" />
              Rigorous 5-Step Protocol
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white font-heading tracking-tight mb-4">
              Stepped Well Development Protocol
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Drilling a deep borehole is only half the engineering process. To unlock maximum aquifer
              transmissivity and guarantee sand-free water production for decades, Tikur Wuha strictly executes
              this sequential 5-step development procedure on every well.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {wellDevelopmentSteps.map((s) => (
              <div
                key={s.step}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/40 rounded-2xl p-5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0E7490] to-cyan-500 text-white font-black text-base flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform">
                    0{s.step}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5 leading-snug">{s.title}</h4>
                  <span className="text-[11px] font-mono font-semibold text-cyan-300 block mb-3">
                    {s.subtitle}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1.5 text-[10px] font-mono uppercase text-amber-300 font-bold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Phase 0{s.step} Verified
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300 relative z-10">
            <div className="flex items-center gap-3">
              <Video className="w-5 h-5 text-cyan-300" />
              <span>
                Verified via <strong>500m Color Downhole Camera</strong> prior to final client handover.
              </span>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-cyan-300 hover:text-white font-bold transition-colors"
            >
              <span>View Completed Production Wells</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Quality Assurance & Standards Consultation Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-[#D97706] uppercase tracking-wider block">
              Direct Technical Consultation
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#0A1F38] font-heading">
              Have a Deep Well or Hydrogeological Project in Mind?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Our Grade One team at Bole Sub-City Woreda 06, House No. New is available for immediate site surveys and BOQ preparation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/equipment"
              className="px-6 py-3.5 rounded-xl border border-slate-300 hover:border-cyan-600 text-[#0A1F38] font-bold text-xs sm:text-sm transition-all"
            >
              Inspect Fleet Specs
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-[#0E7490] hover:bg-[#0A1F38] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
            >
              Contact Drilling Office
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
