
"use client";

import Image from "next/image";
import Link from "next/link";

import {
  TWWD_COMPANY_INFO,
  TWWD_LEADERSHIP,
} from "@/lib/twwd-data";

import {
  Reveal,
  cardHoverElevation,
} from "@/components/MotionPrimitives";

import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Users,
  Compass,
  ArrowRight,
  Droplets,
  FileCheck2,
  HardHat,
  PhoneCall,
  Search,
  Gauge,
  Eye,
  Wind,
  Drill,
  Target,
  Settings,
  Activity,
} from "lucide-react";

/* =========================================================
   PAGE DATA
========================================================= */

const ENGINEERING_CAPABILITIES = [
  {
    title: "Hydrogeological Investigation",
    description:
      "Groundwater assessment and geophysical investigations to support borehole siting and informed drilling decisions.",
    icon: Search,
  },
  {
    title: "Water Well Drilling",
    description:
      "Deep and shallow borehole construction using rotary mud and down-the-hole drilling methods.",
    icon: Drill,
  },
  {
    title: "Well Development & Rehabilitation",
    description:
      "Borehole development and rehabilitation using appropriate mechanical, hydraulic and air-lift techniques.",
    icon: Droplets,
  },
  {
    title: "Testing & Inspection",
    description:
      "Pumping tests, water-level measurements and borehole camera inspection to evaluate well performance and condition.",
    icon: FileCheck2,
  },
];

const COMPANY_VALUES = [
  {
    title: "Professionalism",
    titleAm: "ሙያዊነት",
    description:
      "We value technical competence, accountability and professional conduct.",
    icon: Award,
  },
  {
    title: "Integrity",
    titleAm: "ታማኝነት",
    description:
      "We aim to maintain transparency and honesty in our work and relationships.",
    icon: ShieldCheck,
  },
  {
    title: "Safety",
    titleAm: "ደህንነት",
    description:
      "We promote safe working practices and responsible site management.",
    icon: HardHat,
  },
  {
    title: "Collaboration",
    titleAm: "ትብብር",
    description:
      "We work with clients, technical teams and project stakeholders to meet project needs.",
    icon: Users,
  },
];

const TECHNICAL_HIGHLIGHTS = [
  {
    label: "Drilling Rig",
    value: "PRD DTH / Mud Rotary",
    detail: "Drilling system",
    icon: Drill,
  },
  {
    label: "Rated Drilling Capacity",
    value: "Up to 750 m",
    detail: "Subject to geological and operational conditions",
    icon: Gauge,
  },
  {
    label: "Air Compressor",
    value: "Atlas Copco XRV 650",
    detail: "1,350 CFM · 450 PSI",
    icon: Wind,
  },
  {
    label: "Borehole Inspection",
    value: "Up to 500 m",
    detail: "Borehole camera capability",
    icon: Eye,
  },
];

const SECTION_PILL =
  "inline-flex items-center gap-2 rounded-full border border-[#0F766E]/15 bg-[#0F766E]/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E]";

/* =========================================================
   ABOUT PAGE
========================================================= */

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F5F8FA] pt-20 pb-16 sm:pt-24 sm:pb-24">

      {/* =====================================================
          1. COMPANY INTRODUCTION
      ===================================================== */}

      <section className="mx-auto mb-16 max-w-7xl px-4 sm:px-8 lg:px-10">
        <Reveal direction="up" delay={60}>
          <div className="relative isolate min-h-[430px] overflow-hidden rounded-[1.5rem] bg-[#081C32] shadow-xl sm:min-h-[460px] lg:min-h-[490px]">

            <Image
              src="/images/hero-rig.jpg"
              alt="Tikur Wuha water well drilling rig"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#081C32]/95 via-[#081C32]/75 to-[#081C32]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081C32]/55 via-transparent to-transparent" />

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0F766E]/20 blur-3xl" />

            <div className="relative z-10 flex min-h-[430px] max-w-3xl flex-col justify-center px-6 py-9 sm:min-h-[460px] sm:px-10 sm:py-10 lg:min-h-[490px] lg:px-14">

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#22D3C5]/30 bg-[#081C32]/50 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-[#22D3C5] backdrop-blur-sm sm:text-[10px]">
                <ShieldCheck className="h-4 w-4" />
                Grade One Water Well Drilling Contractor
              </span>

              <h1 className="mt-5 text-3xl font-black leading-[1.12] tracking-tight text-white sm:mt-6 sm:text-4xl lg:text-5xl">
                About Tikur Wuha
                <span className="mt-2 block bg-gradient-to-r from-[#22D3C5] via-[#4BC6B5] to-[#E4CE9E] bg-clip-text text-transparent">
                  Groundwater Engineering & Water Solutions
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-xs leading-6 text-slate-200 sm:mt-6 sm:text-sm sm:leading-7">
                Tikur Wuha Well Drilling and Related Work PLC is an Ethiopian
                groundwater engineering contractor providing hydrogeological
                investigation, water well drilling, borehole development,
                rehabilitation, pumping tests and related technical services.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-[10px] font-bold text-white backdrop-blur-sm sm:text-xs">
                  <ShieldCheck className="h-4 w-4 text-[#22D3C5]" />
                  Grade One Contractor
                </div>

                <div className="inline-flex items-center gap-2 rounded-lg border border-[#C8A96B]/40 bg-[#081C32]/60 px-3 py-2 text-[10px] font-bold text-[#E4CE9E] backdrop-blur-sm sm:text-xs">
                  <FileCheck2 className="h-4 w-4" />
                  <span className="font-mono">
                    {TWWD_COMPANY_INFO.licenseNo}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#C8A96B] px-5 py-2.5 text-xs font-bold text-[#081C32] transition-all hover:-translate-y-1 hover:bg-[#D8BD8B] sm:text-sm"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/equipment"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:text-sm"
                >
                  Explore Our Equipment
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

            </div>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          2. COMPANY PROFILE
      ===================================================== */}

      <section className="mx-auto mb-16 max-w-7xl px-5 sm:px-8 lg:px-10">

        <Reveal direction="up" delay={70}>
          <div className="mx-auto mb-10 max-w-3xl text-center">

            <span className={SECTION_PILL}>
              <Compass className="h-3.5 w-3.5" />
              Company Profile
            </span>

            <h2 className="mt-5 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
              Building Groundwater Solutions Through Engineering
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Established in July 2024 and headquartered in Addis Ababa,
              Tikur Wuha Well Drilling and Related Work PLC provides
              groundwater investigation, drilling and related engineering
              services.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Our work brings together hydrogeological investigation,
              geophysical surveys, borehole construction, well development,
              pumping tests and borehole inspection. We select appropriate
              methods and equipment according to geological conditions,
              borehole design and project requirements.
            </p>

          </div>
        </Reveal>

        {/* Mission and Vision */}

        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

          <Reveal direction="up" delay={100}>
            <article className="h-full rounded-3xl border border-[#DCE8EC] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">

              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-[#0F766E]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                  Our Vision
                </span>
                <Eye className="h-6 w-6 text-[#C8A96B]" />
              </div>

              <h3 className="text-2xl font-black text-[#0A1F38]">
                Our Vision
              </h3>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                To contribute to sustainable groundwater development
                by becoming a trusted provider of professional water
                well drilling and related engineering services.
              </p>

            </article>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <article className="h-full rounded-3xl border border-[#DCE8EC] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">

              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-[#C8A96B]/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#94733A]">
                  Our Mission
                </span>
                <Target className="h-6 w-6 text-[#0F766E]" />
              </div>

              <h3 className="text-2xl font-black text-[#0A1F38]">
                Our Mission
              </h3>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                To provide dependable groundwater investigation,
                drilling, borehole development and testing services
                through appropriate technology, skilled personnel
                and responsible field practices.
              </p>

            </article>
          </Reveal>

        </div>

        {/* Core Values */}

        <Reveal direction="up" delay={100}>
          <div className="mb-7 text-center">

            <h3 className="text-xl font-black text-[#0A1F38] sm:text-2xl">
              Our Core Values
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              The principles that guide our professional conduct
              and relationships.
            </p>

          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {COMPANY_VALUES.map((value, index) => {
            const Icon = value.icon;

            return (
              <Reveal
                key={value.title}
                direction="up"
                delay={index * 80}
              >
                <article
                  className={`h-full rounded-2xl border border-[#DCE8EC] bg-white p-6 shadow-sm ${cardHoverElevation}`}
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7F5] text-[#0F766E]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h4 className="mt-5 text-base font-extrabold text-[#0A1F38]">
                    {value.title}
                  </h4>

                  <span className="mt-1 block text-xs font-semibold text-[#B08D4D]">
                    {value.titleAm}
                  </span>

                  <p className="mt-3 text-xs leading-6 text-slate-600">
                    {value.description}
                  </p>

                </article>
              </Reveal>
            );
          })}

        </div>

      </section>

      {/* =====================================================
          3. ENGINEERING CAPABILITIES
      ===================================================== */}

      <section className="mb-16 bg-white py-16 sm:py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <Reveal direction="up" delay={70}>
            <div className="mx-auto mb-10 max-w-3xl text-center">

              <span className={SECTION_PILL}>
                <Gauge className="h-3.5 w-3.5" />
                Engineering Capabilities
              </span>

              <h2 className="mt-5 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Integrated Groundwater Services
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Technical services covering groundwater investigation,
                borehole construction, development and performance
                evaluation.
              </p>

            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {ENGINEERING_CAPABILITIES.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <Reveal
                  key={capability.title}
                  direction="up"
                  delay={index * 80}
                >
                  <article
                    className={`h-full rounded-2xl border border-[#DCE8EC] bg-[#F9FBFC] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#0F766E]/40 hover:bg-white hover:shadow-lg ${cardHoverElevation}`}
                  >

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#0F766E]/15 bg-[#EAF7F5] text-[#0F766E]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-6 text-base font-extrabold leading-6 text-[#0A1F38]">
                      {capability.title}
                    </h3>

                    <p className="mt-3 text-xs leading-7 text-slate-600">
                      {capability.description}
                    </p>

                    <div className="mt-5 h-1 w-10 rounded-full bg-[#C8A96B]" />

                  </article>
                </Reveal>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================================
          4. TECHNICAL CAPACITY & EQUIPMENT
      ===================================================== */}

      <section className="mx-auto mb-16 max-w-7xl px-5 sm:px-8 lg:px-10">

        <Reveal direction="up" delay={70}>
          <div className="relative isolate overflow-hidden rounded-3xl border border-[#0F766E]/20 bg-[#081C32] text-white shadow-xl">

            {/* Background image */}

            <Image
              src="/images/services/t5-rig.jpg"
              alt="Water well drilling equipment supporting TWWD operations"
              fill
              sizes="(max-width: 1024px) 100vw, 1280px"
              className="object-cover object-center"
            />

            {/* Dark overlays for readability */}

            <div className="absolute inset-0 bg-[#081C32]/90" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#081C32]/95 via-[#081C32]/85 to-[#0F766E]/65" />

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0F766E]/20 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">

              {/* Technical introduction */}

              <div className="p-7 sm:p-10 lg:col-span-5 lg:p-12">

                <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3C5]/30 bg-white/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#22D3C5] backdrop-blur-sm">
                  <Settings className="h-3.5 w-3.5" />
                  Technical Capacity
                </span>

                <h2 className="mt-6 text-2xl font-black leading-tight sm:text-4xl">
                  Equipment Supporting Our Operations
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-200">
                  Our technical resources support groundwater drilling,
                  borehole development, pumping operations and inspection.
                  Equipment is selected and operated according to project
                  requirements and site conditions.
                </p>

                <div className="mt-7 flex items-start gap-3 rounded-xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm">

                  <Drill className="mt-1 h-5 w-5 shrink-0 text-[#22D3C5]" />

                  <div>
                    <h3 className="text-sm font-bold text-white">
                      PRD Drilling Rig
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-slate-200">
                      DTH and mud rotary drilling system with a
                      rated capacity of up to 750 metres, subject
                      to geological and operational conditions.
                    </p>
                  </div>

                </div>

                <Link
                  href="/equipment"
                  className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#C8A96B] px-6 py-3 text-sm font-bold text-[#081C32] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#D8BD8B]"
                >
                  Explore All Equipment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

              </div>

              {/* Technical highlights */}

              <div className="relative overflow-hidden border-t border-white/15 bg-[#081C32]/35 p-7 backdrop-blur-[2px] sm:p-10 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-12">

                <div className="relative">

                  <div className="mb-7">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8A96B]">
                      Equipment Overview
                    </span>

                    <h3 className="mt-3 text-xl font-black sm:text-2xl">
                      Engineering Equipment Highlights
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-300">
                      Selected equipment and technical capabilities
                      supporting our field operations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    {TECHNICAL_HIGHLIGHTS.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-white/15 bg-[#081C32]/75 p-5 transition-all duration-300 hover:border-[#22D3C5]/50 hover:bg-[#081C32]/95"
                        >

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3C5]/20 bg-[#0F766E]/30 text-[#22D3C5]">
                            <Icon className="h-5 w-5" />
                          </div>

                          <span className="mt-5 block text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                            {item.label}
                          </span>

                          <h4 className="mt-2 text-base font-extrabold text-white">
                            {item.value}
                          </h4>

                          <p className="mt-2 text-xs leading-6 text-slate-300">
                            {item.detail}
                          </p>

                        </div>
                      );
                    })}

                  </div>

                  <div className="mt-6 flex items-start gap-3 border-t border-white/15 pt-6">

                    <Activity className="mt-1 h-5 w-5 shrink-0 text-[#C8A96B]" />

                    <p className="text-xs leading-6 text-slate-200">
                      Detailed equipment descriptions and specifications
                      are available on our Equipment page.
                    </p>

                  </div>

                </div>
              </div>

            </div>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          5. LEADERSHIP & CONTACT CTA
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <Reveal direction="up" delay={70}>
          <div className="mx-auto mb-10 max-w-3xl text-center">

            <span className={SECTION_PILL}>
              <Users className="h-3.5 w-3.5" />
              Leadership & Management
            </span>

            <h2 className="mt-5 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
              The People Behind Our Work
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Our management team guides company operations,
              coordinates projects and supports reliable
              groundwater engineering services.
            </p>

          </div>
        </Reveal>

        {/* Leadership cards */}

        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2">

          {TWWD_LEADERSHIP.map((leader, index) => (
            <Reveal
              key={leader.id}
              direction="up"
              delay={index * 100}
            >
              <article
                className={`flex h-full flex-col rounded-2xl border border-[#DCE8EC] bg-white p-7 shadow-sm sm:p-8 ${cardHoverElevation}`}
              >

                <div className="mb-6 flex items-center justify-between gap-3">

                  <div className="flex items-center gap-4">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#0F766E]/20 bg-gradient-to-br from-[#081C32] to-[#0F766E] font-mono text-xl font-black text-white shadow-sm">
                      {leader.initials}
                    </div>

                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Leadership
                      </span>

                      <span className="mt-1 block text-xs font-bold text-[#0F766E]">
                        {leader.badge}
                      </span>
                    </div>

                  </div>

                  <span className="rounded-full border border-slate-200 bg-[#F5F8FA] px-3 py-1 text-[10px] font-bold text-[#0A1F38]">
                    {leader.category}
                  </span>

                </div>

                <h3 className="text-xl font-black text-[#0A1F38] sm:text-2xl">
                  {leader.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-2">

                  <span className="text-xs font-bold uppercase tracking-wide text-[#B08D4D]">
                    {leader.title}
                  </span>

                  {leader.titleAm && (
                    <>
                      <span className="text-slate-300">•</span>

                      <span className="text-xs font-semibold text-[#0F766E]">
                        {leader.titleAm}
                      </span>
                    </>
                  )}

                </div>

                <p className="mt-5 text-xs leading-7 text-slate-600 sm:text-sm">
                  {leader.bio}
                </p>

                {leader.credentials?.length > 0 && (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-[#F5F8FA] p-4">

                    <span className="mb-3 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Credentials & Experience
                    </span>

                    <div className="space-y-2">

                      {leader.credentials.map((credential, credentialIndex) => (
                        <div
                          key={credentialIndex}
                          className="flex items-start gap-2 text-xs leading-6 text-slate-700"
                        >
                          <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                          <span>{credential}</span>
                        </div>
                      ))}

                    </div>
                  </div>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">

                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Award className="h-4 w-4 text-[#B08D4D]" />
                    {leader.experience}
                  </div>

                  {(leader.languages?.length ?? 0) > 0 && (
                    <span className="rounded-lg border border-[#0F766E]/15 bg-[#0F766E]/5 px-2.5 py-1.5 text-[10px] font-semibold text-[#0F766E]">
                      {leader.languages?.join(" • ")}
                    </span>
                  )}

                </div>

              </article>
            </Reveal>
          ))}

        </div>

        {/* Final consultation CTA */}

        <Reveal direction="up" delay={100}>
          <div className="relative overflow-hidden rounded-3xl border border-[#DCE8EC] bg-white p-7 shadow-sm sm:p-10">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0F766E]/[0.06] blur-3xl" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">

              <div className="max-w-2xl">

                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#B08D4D]">
                  <Compass className="h-4 w-4" />
                  Engineering Consultation
                </span>

                <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-[#0A1F38] sm:text-3xl">
                  Planning a Groundwater Development Project?
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Contact our team to discuss your groundwater
                  investigation needs, drilling requirements and
                  project objectives.
                </p>

              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">

                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-[#115E59]"
                >
                  Contact Our Team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={`tel:${TWWD_COMPANY_INFO.primaryPhone.replace(/\s/g, "")}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#DCE8EC] bg-[#F5F8FA] px-6 py-3.5 text-sm font-bold text-[#0A1F38] transition-all hover:border-[#0F766E]/40 hover:bg-[#EAF7F5]"
                >
                  <PhoneCall className="h-4 w-4 text-[#0F766E]" />
                  Call Our Team
                </a>

              </div>

            </div>
          </div>
        </Reveal>

      </section>

    </main>
  );
}
