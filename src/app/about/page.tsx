
"use client";

import Link from "next/link";
import {
  TWWD_COMPANY_INFO,
  TWWD_LEADERSHIP,
} from "@/lib/twwd-data";

import {
  Reveal,
  AnimatedCounter,
  cardHoverElevation,
} from "@/components/MotionPrimitives";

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
  Building2,
  PhoneCall,
  Globe2,
  Gauge,
  Search,
  Wrench,
} from "lucide-react";

/* =========================================================
   PAGE DATA
   Kept locally to avoid requiring additional data exports.
========================================================= */

const COMPANY_METRICS = [
  {
    target: 30,
    suffix: "",
    label: "Total Workforce",
    description:
      "A multidisciplinary workforce supporting drilling, hydrogeology, field operations and technical services.",
    icon: Users,
  },
  {
    target: 500,
    suffix: "m",
    label: "Deepest Completed Well",
    description:
      "A completed production borehole at Birhan Goah Real Estate.",
    icon: Droplets,
  },
  {
    target: 25,
    suffix: "+",
    label: "Project Experience",
    description:
      "Experience across institutional, commercial, religious and real estate projects.",
    icon: Building2,
  },
  {
    target: 24,
    suffix: "/7",
    label: "Field Operations",
    description:
      "Field operations organized around two 12-hour shifts.",
    icon: Clock,
  },
];

const ENGINEERING_CAPABILITIES = [
  {
    title: "Hydrogeological Investigation",
    description:
      "Groundwater assessment and geophysical investigation to support borehole siting and drilling decisions.",
    icon: Search,
  },
  {
    title: "Water Well Drilling",
    description:
      "Deep and shallow borehole construction using rotary mud and down-the-hole drilling methods.",
    icon: Wrench,
  },
  {
    title: "Well Development & Rehabilitation",
    description:
      "Appropriate mechanical, hydraulic and air-lift techniques for borehole development and rehabilitation.",
    icon: Droplets,
  },
  {
    title: "Testing & Inspection",
    description:
      "Pumping tests, water-level measurements and borehole camera inspection to assess well performance and condition.",
    icon: FileCheck2,
  },
];

const CLIENT_PARTNERS = [
  {
    name: "Ethiopian Airlines Group",
    sector: "Aviation & Institutional",
    scope: "One production borehole, executed to 360m against a 350m contract depth.",
  },
  {
    name: "Birhan Goah Real Estate",
    sector: "Real Estate",
    scope: "Deep production borehole completed to 500m.",
  },
  {
    name: "Tofik Mosque",
    sector: "Religious Institution",
    scope: "Water well drilling project at Filwuha, with a reported depth of 450m.",
  },
  {
    name: "Sheger / Hamla-19 Project",
    sector: "Development Project",
    scope: "Water well drilling project with a reported depth of 420m.",
  },
  {
    name: "Mulugeta Mekonnen Melese",
    sector: "Real Estate",
    scope: "Two deep water wells, each drilled to 350m, in Burayu.",
  },
  {
    name: "Sampolo Food Complex",
    sector: "Commercial & Industrial",
    scope: "Two water wells with reported depths ranging from 300m to 350m.",
  },
  {
    name: "Al Imran Mosque",
    sector: "Religious Institution",
    scope: "Borehole executed to 255m against a 250m contract depth at CMC Altad.",
  },
  {
    name: "Kebena & Lentebur Hulegeb Business PLC",
    sector: "Commercial",
    scope: "Two water wells, each reported at 350m.",
  },
];

const VISION_MISSION_VALUES = {
  vision: {
    title: "Our Vision",
    statement:
      "To contribute to sustainable groundwater development by becoming a trusted provider of professional water well drilling and related engineering services.",
    points: [
      "Support responsible groundwater development.",
      "Build lasting professional relationships.",
      "Strengthen technical capacity and service quality.",
    ],
  },
  mission: {
    title: "Our Mission",
    statement:
      "To provide dependable groundwater investigation, drilling, borehole development and testing services through appropriate technology, skilled personnel and responsible field practices.",
    points: [
      "Apply suitable methods to site and geological conditions.",
      "Maintain professional and safe field operations.",
      "Deliver technical services aligned with project requirements.",
    ],
  },
  values: [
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
  ],
};

const WELL_DEVELOPMENT_STEPS = [
  {
    number: "01",
    title: "Chemical Treatment",
    subtitle: "Where technically appropriate",
    description:
      "Suitable dispersing agents may be introduced when required to help loosen drilling-fluid residues and clay deposits around the borehole screen and gravel pack.",
    equipment: "Chemical treatment and circulation equipment",
  },
  {
    number: "02",
    title: "Mechanical Surging",
    subtitle: "Screen-zone agitation",
    description:
      "Controlled mechanical surging helps mobilize fine particles around the screened interval and improve communication between the aquifer and borehole.",
    equipment: "Surge block and suitable lifting equipment",
  },
  {
    number: "03",
    title: "Compressed-Air Development",
    subtitle: "Air-lift circulation",
    description:
      "Compressed air and air-lift techniques can agitate water inside the borehole and remove mobilized fine materials through controlled discharge.",
    equipment: "Air compressor and air-lift assembly",
  },
  {
    number: "04",
    title: "Targeted Jetting",
    subtitle: "Screen-zone cleaning",
    description:
      "Where suitable for the borehole construction, targeted water jetting helps remove accumulated fine materials from screen openings and surrounding gravel-pack zones.",
    equipment: "Jetting assembly and circulation equipment",
  },
  {
    number: "05",
    title: "Pumping & Performance Testing",
    subtitle: "Yield and recovery assessment",
    description:
      "Step-drawdown, constant-rate and recovery tests are selected according to project requirements to evaluate borehole performance.",
    equipment: "Submersible test pumps and water-level instruments",
  },
];

const SECTION_PILL =
  "inline-flex items-center gap-2 rounded-full border border-[#0F766E]/15 bg-[#0F766E]/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E]";

/* =========================================================
   ABOUT PAGE
========================================================= */

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F5F8FA] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* 1. COMPANY INTRODUCTION */}

        <Reveal direction="up" delay={60}>
          <section className="mb-16 max-w-4xl">
            <span className={SECTION_PILL}>
              <ShieldCheck className="h-3.5 w-3.5" />
              Grade One Water Well Drilling Contractor
            </span>

            <h1 className="mt-6 text-3xl font-black leading-tight tracking-tight text-[#0A1F38] sm:text-5xl lg:text-6xl">
              About Tikur Wuha
              <span className="mt-2 block bg-gradient-to-r from-[#0F766E] via-[#22A99B] to-[#B08D4D] bg-clip-text text-transparent">
                Groundwater Engineering & Water Solutions
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Tikur Wuha Well Drilling and Related Work PLC is an
              Ethiopian groundwater engineering contractor providing
              hydrogeological investigation, water well drilling,
              borehole development, rehabilitation, pumping tests
              and related technical services.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#0F766E]/15 bg-white px-4 py-3 shadow-sm">
                <ShieldCheck className="h-5 w-5 text-[#0F766E]" />
                <span className="text-xs font-bold text-[#0A1F38]">
                  Grade One Contractor
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-[#C8A96B]/30 bg-white px-4 py-3 shadow-sm">
                <FileCheck2 className="h-5 w-5 text-[#A18448]" />
                <span className="font-mono text-xs font-bold text-[#0A1F38]">
                  {TWWD_COMPANY_INFO.licenseNo}
                </span>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 2. COMPANY METRICS */}

        <section className="mb-20">
          <Reveal direction="up" delay={80}>
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className={SECTION_PILL}>
                <Activity className="h-3.5 w-3.5" />
                Company at a Glance
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Experience Supported by Technical Resources
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                An overview of our workforce, project experience,
                drilling achievements and field operations.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_METRICS.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <Reveal
                  key={metric.label}
                  direction="up"
                  delay={index * 90}
                  duration={700}
                >
                  <article
                    className={`h-full rounded-2xl border border-[#DCE8EC] bg-white p-6 shadow-sm ${cardHoverElevation}`}
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0F766E]/20 bg-[#EAF7F5] text-[#0F766E]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="text-4xl font-black tracking-tight text-[#0F766E] sm:text-[2.7rem]">
                      <AnimatedCounter
                        target={metric.target}
                        suffix={metric.suffix}
                        duration={2200}
                      />
                    </div>

                    <h3 className="mt-3 text-sm font-extrabold leading-6 text-[#0A1F38]">
                      {metric.label}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-600">
                      {metric.description}
                    </p>

                    <div className="mt-5 h-1 w-12 rounded-full bg-[#C8A96B]" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 3. COMPANY OVERVIEW */}

        <Reveal direction="up" delay={80}>
          <section className="mb-20 overflow-hidden rounded-3xl border border-[#DCE8EC] bg-white shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="space-y-6 p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  <HardHat className="h-4 w-4 text-[#B08D4D]" />
                  Company Overview
                </span>

                <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0A1F38] sm:text-4xl">
                  Engineering Groundwater Solutions Across Ethiopia
                </h2>

                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  Established in July 2024 and headquartered in
                  Addis Ababa, Tikur Wuha Well Drilling and Related
                  Work PLC provides services throughout the
                  groundwater development process.
                </p>

                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  Our work brings together hydrogeological
                  investigation, geophysical logging, borehole
                  construction, well development, pumping tests
                  and borehole inspection. We select appropriate
                  methods and equipment according to geological
                  conditions, borehole design and project requirements.
                </p>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                  {[
                    "Grade One drilling contractor",
                    "Drilling capacity up to 750 metres",
                    "500m deepest completed well",
                    "25+ project experience",
                    "Multidisciplinary technical workforce",
                    "Integrated groundwater services",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden bg-[#081C32] p-7 text-white sm:p-10 lg:col-span-5 lg:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0F766E]/25 blur-3xl" />

                <div className="relative">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8A96B]">
                    Corporate Credentials
                  </span>

                  <h3 className="mt-3 text-2xl font-black">
                    Company Profile
                  </h3>

                  <div className="mt-7 space-y-5 text-sm">
                    <div className="border-b border-white/10 pb-4">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Registered Company
                      </span>
                      <span className="font-semibold text-white">
                        {TWWD_COMPANY_INFO.name}
                      </span>
                    </div>

                    <div className="border-b border-white/10 pb-4">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Headquarters
                      </span>
                      <span className="font-semibold text-white">
                        {TWWD_COMPANY_INFO.address}
                      </span>
                    </div>

                    <div className="border-b border-white/10 pb-4">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        General Manager
                      </span>
                      <span className="font-semibold text-white">
                        Mr. Abedela Ahmed Adem
                      </span>
                    </div>

                    <div className="border-b border-white/10 pb-4">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Projects General Manager
                      </span>
                      <span className="font-semibold text-cyan-200">
                        Mr. Mohammed Jemal
                      </span>
                    </div>

                    <div className="border-b border-white/10 pb-4">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Contractor Certificate
                      </span>
                      <span className="font-mono font-bold text-[#E4CE9E]">
                        {TWWD_COMPANY_INFO.licenseNo}
                      </span>
                    </div>

                    <div>
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Registration Authority
                      </span>
                      <span className="font-semibold text-white">
                        Ethiopian Construction Authority
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="group relative mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#C8A96B] px-5 py-3 text-sm font-bold text-[#081C32] transition-all hover:-translate-y-1 hover:bg-[#D8BD8B]"
                >
                  Request an Engineering Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 4. TECHNICAL CAPABILITIES */}

        <section className="mb-20">
          <Reveal direction="up" delay={80}>
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className={SECTION_PILL}>
                <Gauge className="h-3.5 w-3.5" />
                Our Technical Capabilities
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Integrated Groundwater Services
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Technical services covering investigation,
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
                  delay={index * 90}
                >
                  <article
                    className={`h-full rounded-2xl border border-[#DCE8EC] bg-white p-6 shadow-sm ${cardHoverElevation}`}
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0F766E]/15 bg-[#EAF7F5] text-[#0F766E]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="text-base font-extrabold leading-6 text-[#0A1F38]">
                      {capability.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-600">
                      {capability.description}
                    </p>

                    <div className="mt-5 h-1 w-10 rounded-full bg-[#C8A96B]" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 5. VISION, MISSION AND VALUES */}

        <section className="mb-20">
          <Reveal direction="up" delay={80}>
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className={SECTION_PILL}>
                <Compass className="h-3.5 w-3.5" />
                Strategic Foundation
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Vision, Mission & Core Values
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Our strategic direction is guided by responsible
                engineering, professional conduct and sustainable
                groundwater development.
              </p>
            </div>
          </Reveal>

          <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              {
                ...VISION_MISSION_VALUES.vision,
                label: "Our Vision",
                icon: Compass,
                gold: false,
              },
              {
                ...VISION_MISSION_VALUES.mission,
                label: "Our Mission",
                icon: Compass,
                gold: true,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} direction="up" delay={100}>
                  <article className="h-full rounded-3xl border border-[#DCE8EC] bg-white p-7 shadow-sm sm:p-9">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="rounded-full bg-[#0F766E]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                        {item.label}
                      </span>

                      <Icon className="h-5 w-5 text-[#C8A96B]" />
                    </div>

                    <h3 className="text-2xl font-black text-[#0A1F38]">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-sm leading-7 text-slate-700">
                      {item.statement}
                    </p>

                    <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                      {item.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-6 text-slate-700"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0F766E]" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VISION_MISSION_VALUES.values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} direction="up" delay={index * 80}>
                  <article
                    className={`flex h-full flex-col justify-between rounded-2xl border border-[#0F766E]/25 bg-[#081C32] p-6 text-white ${cardHoverElevation}`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                        Core Value 0{index + 1}
                      </span>

                      <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#E4CE9E]">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold">
                        {value.title}
                      </h3>

                      <span className="mt-1 block text-xs font-semibold text-[#E4CE9E]">
                        {value.titleAm}
                      </span>

                      <p className="mt-4 text-xs leading-6 text-slate-300">
                        {value.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Professional Commitment
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 6. PROJECT EXPERIENCE */}

        <section className="relative mb-20 overflow-hidden rounded-3xl border border-[#DCE8EC] bg-white px-5 py-14 shadow-sm sm:px-8 sm:py-20">
          <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-[#0F766E]/[0.06] blur-3xl" />

          <div className="relative">
            <Reveal direction="up" delay={80}>
              <div className="mx-auto mb-12 max-w-3xl text-center">
                <span className={SECTION_PILL}>
                  <Building2 className="h-3.5 w-3.5" />
                  Institutional & Commercial Experience
                </span>

                <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                  Project Experience Across Diverse Sectors
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  Our project experience includes institutional
                  facilities, commercial developments, industrial
                  sites, religious institutions and real estate
                  projects.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CLIENT_PARTNERS.map((partner, index) => (
                <Reveal
                  key={partner.name}
                  direction="up"
                  delay={index * 70}
                  duration={700}
                >
                  <article
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${index % 2 === 0
                      ? "border-[#DCE8EC] hover:border-[#0F766E]/50"
                      : "border-[#E9DFC9] hover:border-[#C8A96B]/70"
                      }`}
                  >
                    <div
                      className={`absolute left-0 top-0 h-1 w-full ${index % 2 === 0
                        ? "bg-[#0F766E]"
                        : "bg-[#C8A96B]"
                        }`}
                    />

                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="rounded-lg bg-[#0F766E]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#0F766E]">
                        {partner.sector}
                      </span>

                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E]" />
                    </div>

                    <h3 className="text-base font-black leading-snug text-[#0A1F38] transition-colors group-hover:text-[#0F766E]">
                      {partner.name}
                    </h3>

                    <div className="mt-6 flex-1 border-t border-slate-100 pt-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F766E]">
                        Project Scope
                      </span>

                      <p className="mt-2 text-xs leading-6 text-slate-600">
                        {partner.scope}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mt-8 text-center text-[11px] leading-6 text-slate-500">
              Project references and descriptions are presented
              according to the company's available project records.
            </p>

            <div className="mt-8 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0F766E] transition-colors hover:text-[#0A1F38]"
              >
                Explore More Project Experience
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. LEADERSHIP AND TECHNICAL TEAM */}

        <section className="mb-20">
          <Reveal direction="up" delay={80}>
            <div className="mb-10 max-w-3xl">
              <span className={SECTION_PILL}>
                <Users className="h-3.5 w-3.5" />
                Executive Governance & Technical Team
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Leadership & Technical Specialists
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Our leadership and technical personnel bring
                together company management, project coordination,
                hydrogeological expertise and drilling operations.
              </p>
            </div>
          </Reveal>

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TWWD_LEADERSHIP.map((leader, index) => (
              <Reveal key={leader.id} direction="up" delay={index * 90}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border border-[#DCE8EC] bg-white p-7 shadow-sm sm:p-8 ${cardHoverElevation}`}
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0F766E]/20 bg-gradient-to-br from-[#081C32] to-[#0F766E] font-mono text-xl font-black text-white shadow-sm">
                          {leader.initials}
                        </div>

                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Team Member {String(leader.order).padStart(2, "0")}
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
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Award className="h-4 w-4 text-[#B08D4D]" />
                      {leader.experience}
                    </div>

                    {leader.languages && (
                      <div className="flex items-center gap-1.5 rounded-lg border border-[#0F766E]/15 bg-[#0F766E]/5 px-2.5 py-1.5 text-[10px] font-semibold text-[#0F766E]">
                        <Globe2 className="h-3.5 w-3.5" />
                        {leader.languages.join(" • ")}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* WORKFORCE */}

          <div className="overflow-hidden rounded-3xl border border-[#0F766E]/25 bg-[#081C32] p-7 text-white shadow-xl sm:p-10">
            <div className="mb-8 border-b border-white/10 pb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8A96B]">
                Field Workforce & Operations
              </span>

              <h3 className="mt-3 text-xl font-black sm:text-2xl">
                Multidisciplinary Technical Workforce
              </h3>

              <p className="mt-3 max-w-2xl text-xs leading-6 text-slate-300">
                A coordinated workforce supporting drilling,
                hydrogeological assessment, field logistics,
                equipment operation and technical supervision.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                  Total Workforce
                </span>
                <div className="mt-2 text-3xl font-black">
                  <AnimatedCounter target={30} duration={2200} />
                </div>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  Company workforce supporting field and office activities.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                  Technical Personnel
                </span>
                <div className="mt-2 text-3xl font-black text-[#E4CE9E]">
                  <AnimatedCounter target={14} duration={2200} />
                </div>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  Technical specialists supporting engineering and field operations.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                  Field Schedule
                </span>
                <div className="mt-2 text-3xl font-black">24/7</div>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  Field operations organized around two 12-hour shifts.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                  Technical Focus
                </span>
                <div className="mt-2 text-xl font-black text-[#E4CE9E]">
                  Integrated
                </div>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  Hydrogeology, drilling, equipment and well testing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. WELL DEVELOPMENT METHODOLOGY */}

        <section className="relative mb-20 overflow-hidden rounded-3xl border border-[#0F766E]/25 bg-[#081C32] p-6 text-white shadow-xl sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-[#0F766E]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#22D3C5]/10 blur-3xl" />

          <div className="relative">
            <div className="mb-10 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3C5]/20 bg-white/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                <Droplets className="h-3.5 w-3.5 text-[#C8A96B]" />
                Borehole Development & Testing
              </span>

              <h2 className="mt-5 text-2xl font-black leading-tight tracking-tight sm:text-4xl">
                A Structured Approach to Well Development
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Well development is an important stage of borehole
                completion. Appropriate techniques are selected
                according to borehole construction, geological
                conditions, screen design and project specifications.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
              {WELL_DEVELOPMENT_STEPS.map((step, index) => (
                <Reveal key={step.number} direction="up" delay={index * 80}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-all duration-300 hover:border-[#22D3C5]/40 hover:bg-white/[0.09]">
                    <div>
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3C5]/20 bg-[#0F766E] font-mono text-sm font-black text-white">
                        {step.number}
                      </div>

                      <h3 className="text-sm font-extrabold leading-6 text-white">
                        {step.title}
                      </h3>

                      <span className="mt-2 block text-[10px] font-bold uppercase tracking-wider text-[#22D3C5]">
                        {step.subtitle}
                      </span>

                      <p className="mt-4 text-xs leading-6 text-slate-300">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <span className="mb-2 block text-[9px] font-bold uppercase tracking-wider text-[#C8A96B]">
                        Typical Equipment
                      </span>

                      <p className="text-[11px] leading-5 text-slate-300">
                        {step.equipment}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-9 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Video className="h-5 w-5 shrink-0 text-[#22D3C5]" />
                <p className="text-xs leading-6 text-slate-300">
                  Borehole camera inspection supports visual
                  assessment of accessible borehole conditions.
                </p>
              </div>

              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-[#22D3C5] transition-colors hover:text-white"
              >
                Explore Project Experience
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 9. QUALITY, SAFETY AND RESPONSIBILITY */}

        <section className="mb-20">
          <Reveal direction="up" delay={80}>
            <div className="mb-8 max-w-3xl">
              <span className={SECTION_PILL}>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Responsible Field Practices
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Quality, Safety & Site Management
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Our field activities are guided by project
                specifications, appropriate technical procedures
                and responsible site practices.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Technical Supervision",
                description:
                  "Field coordination, drilling progress monitoring and technical reporting.",
                icon: Gauge,
              },
              {
                title: "Workplace Safety",
                description:
                  "Use of appropriate personal protective equipment, site demarcation and controlled access.",
                icon: HardHat,
              },
              {
                title: "Borehole Protection",
                description:
                  "Appropriate wellhead protection and sanitary completion practices according to project requirements.",
                icon: ShieldCheck,
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} direction="up" delay={index * 80}>
                  <article
                    className={`h-full rounded-2xl border border-[#DCE8EC] bg-white p-6 shadow-sm ${cardHoverElevation}`}
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7F5] text-[#0F766E]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="text-base font-extrabold text-[#0A1F38]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 10. FINAL CONSULTATION */}

        <section className="relative overflow-hidden rounded-3xl border border-[#DCE8EC] bg-white p-7 shadow-sm sm:p-10">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#B08D4D]">
                <Compass className="h-4 w-4" />
                Engineering Consultation
              </span>

              <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-[#0A1F38] sm:text-3xl">
                Planning a Groundwater Development Project?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Contact our team to discuss your project requirements,
                groundwater investigation needs and water well
                drilling objectives.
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
        </section>

      </div>
    </main>
  );
}
