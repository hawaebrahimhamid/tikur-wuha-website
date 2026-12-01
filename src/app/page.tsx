
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import {
  TWWD_CLIENT_PARTNERS,
  TWWD_TESTIMONIALS,
} from "@/lib/twwd-data";

import {
  Reveal,
  AnimatedCounter,
} from "@/components/MotionPrimitives";

import { HydrogeologicalServicesGrid } from "@/components/HydrogeologicalServicesGrid";

import {
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Activity,
  Award,
  Clock,
  CheckCircle2,
  FileText,
  Building2,
  MessageSquareText,
  PhoneCall,
  Compass,
  Gauge,
} from "lucide-react";

/* =========================================================
   HERO SLIDER DATA
========================================================= */

const HERO_SLIDES = [
  {
    id: "drilling",
    image: "/images/services/t5-rig.jpg",
    title: "Advanced Water Well Drilling",
    description:
      "Deep and shallow borehole construction using rotary mud and DTH drilling methods.",
    badge: "Up to 750m Drilling Capacity",
    position: "center 38%",
  },
  {
    id: "investigation",
    image: "/images/services/d2-field-site.png",
    title: "Scientific Groundwater Investigation",
    description:
      "Hydrogeological assessment and geophysical logging to support informed drilling decisions.",
    badge: "SAS 1000 Geophysical Logging",
    position: "center 45%",
  },
  {
    id: "development",
    image: "/images/services/tw2-blowout.png",
    title: "Borehole Development & Testing",
    description:
      "Professional well development, air-lift cleaning and aquifer pumping tests.",
    badge: "Well Development • Pumping Tests",
    position: "center 45%",
  },
  {
    id: "water",
    image: "/images/services/tw3-solar-flow.jpg",
    title: "Integrated Water Engineering",
    description:
      "Practical water-well solutions designed around site conditions and water requirements.",
    badge: "Engineering • Water Supply",
    position: "center 45%",
  },
];

/* =========================================================
   COMPANY PERFORMANCE METRICS
========================================================= */

const METRICS = [
  {
    label: "Maximum Drilling Capacity",
    value: 750,
    suffix: "m",
    description:
      "Specified maximum drilling capacity of the company's drilling rig.",
    icon: Gauge,
    accent: "teal",
    category: "Equipment",
  },
  {
    label: "Deepest Completed Well",
    value: 500,
    suffix: "m",
    description:
      "Completed deep well at Birhan Goah Real Estate.",
    icon: Award,
    accent: "gold",
    category: "Achievement",
  },
  {
    label: "Project Experience",
    value: 25,
    suffix: "+",
    description:
      "Project experience across institutional, commercial and other sectors.",
    icon: Building2,
    accent: "teal",
    category: "Experience",
  },
  {
    label: "Operational Coverage",
    value: 24,
    suffix: "/7",
    description:
      "Field operations organized around two 12-hour shifts.",
    icon: Clock,
    accent: "gold",
    category: "Operations",
  },
];

/* =========================================================
   ENGINEERING HIGHLIGHTS
========================================================= */

const ENGINEERING_HIGHLIGHTS = [
  "Hydrogeological investigation",
  "Rotary mud & DTH drilling",
  "500m-rated borehole camera inspection",
  "Well development & pumping tests",
];

const SECTION_PILL =
  "inline-flex items-center gap-2 rounded-full border border-[#0F766E]/15 bg-[#0F766E]/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E]";

/* =========================================================
   HOME PAGE
========================================================= */

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /* Move to the next slide */

  const nextSlide = useCallback(() => {
    setCurrentSlide(
      (previous) => (previous + 1) % HERO_SLIDES.length
    );
  }, []);

  /* Move to the previous slide */

  const previousSlide = useCallback(() => {
    setCurrentSlide(
      (previous) =>
        (previous - 1 + HERO_SLIDES.length) %
        HERO_SLIDES.length
    );
  }, []);

  /* Automatic slider */

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(nextSlide, 4500);

    return () => window.clearInterval(interval);
  }, [isPaused, nextSlide]);

  /* Open the global AI assistant */

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("twwd:open-ai"));
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section
        className="relative isolate flex min-h-[calc(100svh-5rem)] items-start overflow-hidden bg-[#081C32] pb-24 pt-28 sm:pt-32 lg:pt-28"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="Tikur Wuha company introduction"
      >

        {/* Background image slider */}

        <div className="absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, index) => {
            const active = index === currentSlide;

            return (
              <div
                key={slide.id}
                className={`absolute inset-0 z-0 transition-opacity duration-700 ease-in-out ${active
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
                  }`}
                aria-hidden="true"
              >
                <img
                  src={slide.image}
                  alt=""
                  draggable={false}
                  className={`h-full w-full object-cover brightness-110 saturate-[1.08] transition-transform duration-[3500ms] ease-out ${active ? "scale-105" : "scale-100"
                    }`}
                  style={{ objectPosition: slide.position }}
                />
              </div>
            );
          })}
        </div>

        {/* Background overlay */}

        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(105deg, rgba(5,22,40,0.86) 0%, rgba(8,28,50,0.76) 48%, rgba(8,55,61,0.48) 100%)",
          }}
        />

        {/* Subtle professional hero lighting */}
        <div
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "radial-gradient(ellipse at 72% 42%, rgba(34,211,197,0.12) 0%, transparent 48%)",
          }}
        />


        {/* Technical background grid */}

        <div className="pointer-events-none absolute inset-0 z-[2] opacity-[0.09]">
          <svg
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="twwdHeroGrid"
                width="56"
                height="56"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 56 0 L 0 0 0 56"
                  fill="none"
                  stroke="#22D3C5"
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>

            <rect
              width="100%"
              height="100%"
              fill="url(#twwdHeroGrid)"
            />
          </svg>
        </div>

        {/* Decorative lighting */}

        <div className="pointer-events-none absolute -right-32 top-1/4 z-[2] h-96 w-96 rounded-full bg-[#0F766E]/20 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-40 left-1/4 z-[2] h-80 w-80 rounded-full bg-[#22D3C5]/10 blur-[100px]" />

        {/* Hero content */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="max-w-4xl">

            {/* Compact contractor badge */}

            <Reveal direction="down" delay={80} duration={550}>
              <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#22D3C5]/30 bg-[#081C32]/75 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.11em] text-[#C6F7F0] shadow-lg backdrop-blur-md sm:mb-6 sm:px-4 sm:text-[11px]">

                <ShieldCheck className="h-4 w-4 shrink-0 text-[#C8A96B]" />

                <span>
                  TWWD
                </span>

                <span className="text-[#22D3C5]/50">
                  |
                </span>

                <span>
                  Grade 1 Drilling Contractor
                </span>

                <span className="hidden text-[#22D3C5]/50 sm:inline">
                  |
                </span>

                <span className="font-mono text-[#E4CE9E]">
                  WWDC/1/260
                </span>

              </div>
            </Reveal>

            {/* Main heading */}

            <h1 className="max-w-4xl text-[2.4rem] font-black leading-[1.12] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.25rem]">
              <Reveal direction="up" delay={150} duration={600}>
                Groundwater Expertise.
              </Reveal>

              <Reveal direction="up" delay={300} duration={600}>
                <span className="mt-2 block bg-gradient-to-r from-[#22D3C5] via-[#A8F3E9] to-[#C8A96B] bg-clip-text text-transparent">
                  Engineered for Reliable Water.
                </span>
              </Reveal>
            </h1>

            {/* Short professional company introduction */}

            <Reveal direction="up" delay={550} duration={600}>
              <p className="mt-5 max-w-2xl text-[13px] leading-6 text-slate-200 sm:mt-6 sm:text-[15px] sm:leading-7 lg:text-base">
                TWWD delivers end-to-end groundwater solutions:
                investigation, water-well drilling, borehole development,
                rehabilitation, and pumping tests.
              </p>
            </Reveal>

            {/* Main actions */}

            <Reveal direction="up" delay={680} duration={600}>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">

                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#22D3C5]/30 bg-[#0F766E] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#0F766E]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#115E59] focus:outline-none focus:ring-4 focus:ring-[#22D3C5]/30"
                >
                  Request a Drilling Quote

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#22D3C5]/60 hover:bg-white/[0.14] focus:outline-none focus:ring-4 focus:ring-white/20"
                >
                  Explore Our Projects

                  <ChevronRight className="h-4 w-4 text-[#22D3C5]" />
                </Link>

                <button
                  type="button"
                  onClick={openAIChat}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#C8A96B]/50 bg-[#C8A96B] px-6 py-3.5 text-sm font-bold text-[#081C32] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#D8BD8B] focus:outline-none focus:ring-4 focus:ring-[#C8A96B]/30"
                >
                  <MessageSquareText className="h-4 w-4" />

                  Ask TWWD AI

                  <span className="rounded-md bg-[#081C32]/10 px-2 py-1 text-[9px] font-black uppercase tracking-wider">
                    EN / AM
                  </span>
                </button>

              </div>
            </Reveal>

            {/* Engineering highlights */}

            <Reveal direction="up" delay={800} duration={600}>
              <div className="mt-7 grid max-w-4xl grid-cols-1 gap-x-6 gap-y-3 border-t border-white/15 pt-5 sm:grid-cols-2 lg:grid-cols-4">

                {ENGINEERING_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3C5]" />

                    <span>{item}</span>
                  </div>
                ))}

              </div>
            </Reveal>

          </div>
        </div>

        {/* Slider controls */}

        <div className="absolute bottom-4 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Current slide information */}

          <div className="hidden items-center gap-3 rounded-xl border border-white/15 bg-[#081C32]/75 px-4 py-2.5 text-xs text-white shadow-lg backdrop-blur-md sm:flex">

            <span className="h-2 w-2 animate-pulse rounded-full bg-[#22D3C5]" />

            <span className="font-mono font-bold text-[#22D3C5]">
              0{currentSlide + 1} / 0{HERO_SLIDES.length}
            </span>

            <span className="text-slate-300">
              {HERO_SLIDES[currentSlide].badge}
            </span>

          </div>

          {/* Slide navigation */}

          <div className="ml-auto flex items-center gap-2">

            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous hero image"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#081C32]/75 text-white backdrop-blur-md transition-colors hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#22D3C5]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show hero image ${index + 1}`}
                  aria-current={
                    index === currentSlide ? "true" : undefined
                  }
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                    ? "w-7 bg-[#22D3C5]"
                    : "w-2 bg-white/50 hover:bg-white"
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero image"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#081C32]/75 text-white backdrop-blur-md transition-colors hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#22D3C5]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

          </div>
        </div>

      </section>

      {/* =====================================================
          COMPANY PERFORMANCE METRICS
      ===================================================== */}

      <section className="relative border-b border-[#DCE8EC] bg-[#F5F8FA] py-14 sm:py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <Reveal direction="up" delay={80}>
            <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">

              <span className={SECTION_PILL}>
                <Activity className="h-3.5 w-3.5" />
                Our Engineering Capabilities
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Capability Built on Experience
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Drilling capacity, completed project experience
                and technical resources supporting our groundwater
                engineering services.
              </p>

            </div>
          </Reveal>

          {/* Metric cards */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {METRICS.map((metric, index) => {
              const Icon = metric.icon;
              const isGold = metric.accent === "gold";

              return (
                <Reveal
                  key={metric.label}
                  direction="up"
                  delay={index * 110}
                  duration={700}
                >
                  <article
                    className={`group flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${isGold
                      ? "border-[#C8A96B]/30 hover:border-[#C8A96B]"
                      : "border-[#DCE8EC] hover:border-[#0F766E]/50"
                      }`}
                  >

                    <div className="mb-6 flex items-center justify-between">

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border ${isGold
                          ? "border-[#C8A96B]/25 bg-[#C8A96B]/10 text-[#A18448]"
                          : "border-[#0F766E]/15 bg-[#0F766E]/10 text-[#0F766E]"
                          }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        {metric.category}
                      </span>

                    </div>

                    <div>

                      <div
                        className={`text-4xl font-black tracking-tight ${isGold
                          ? "text-[#A18448]"
                          : "text-[#0A1F38]"
                          }`}
                      >
                        <AnimatedCounter
                          target={metric.value}
                          suffix={metric.suffix}
                        />
                      </div>

                      <h3 className="mt-2 text-sm font-bold text-[#0A1F38]">
                        {metric.label}
                      </h3>

                      <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-6 text-slate-500">
                        {metric.description}
                      </p>

                    </div>

                  </article>
                </Reveal>
              );
            })}

          </div>
        </div>
      </section>

      {/* =====================================================
          HYDROGEOLOGICAL SERVICES
      ===================================================== */}

      <HydrogeologicalServicesGrid />

      {/* =====================================================
          INSTITUTIONAL & COMMERCIAL EXPERIENCE
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-24">

        <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#0F766E]/[0.05] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <Reveal direction="up" delay={80}>
            <div className="mx-auto mb-12 max-w-3xl text-center">

              <span className={SECTION_PILL}>
                <Building2 className="h-3.5 w-3.5" />
                Institutional & Commercial Experience
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                Trusted Across Diverse Project Sectors
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Our project experience includes institutional
                facilities, commercial developments, industrial
                sites, religious institutions and real estate projects.
              </p>

            </div>
          </Reveal>

          {/* Partner cards */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {TWWD_CLIENT_PARTNERS.map((partner, index) => (
              <Reveal
                key={partner.id}
                direction="up"
                delay={index * 80}
                duration={700}
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${index % 2 === 0
                    ? "border-[#DCE8EC] hover:border-[#0F766E]/50"
                    : "border-[#E9DFC9] hover:border-[#C8A96B]/70"
                    }`}
                >

                  {/* Top accent */}

                  <div
                    className={`absolute left-0 top-0 h-1 w-full ${index % 2 === 0
                      ? "bg-[#0F766E]"
                      : "bg-[#C8A96B]"
                      }`}
                  />

                  <div className="mb-5 flex items-center justify-between gap-3">

                    <span
                      className={`rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${index % 2 === 0
                        ? "bg-[#0F766E]/10 text-[#0F766E]"
                        : "bg-[#C8A96B]/15 text-[#92733D]"
                        }`}
                    >
                      {partner.tag}
                    </span>

                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 ${index % 2 === 0
                        ? "text-[#0F766E]"
                        : "text-[#B08D4D]"
                        }`}
                    />

                  </div>

                  <h3 className="text-base font-black leading-snug text-[#0A1F38] transition-colors group-hover:text-[#0F766E]">
                    {partner.name}
                  </h3>

                  <p className="mt-2 text-xs font-semibold text-slate-500">
                    {partner.sector}
                  </p>

                  <div className="mt-6 flex-1 border-t border-slate-100 pt-4">

                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F766E]">
                      Project Scope
                    </span>

                    <p className="mt-2 text-xs leading-6 text-slate-600">
                      {partner.verifiedScope}
                    </p>

                  </div>

                </article>
              </Reveal>
            ))}

          </div>

          {/* Client references */}

          {TWWD_TESTIMONIALS.length > 0 && (
            <div className="mt-20">

              <Reveal direction="up" delay={100}>
                <div className="mb-10 text-center">

                  <span className={SECTION_PILL}>
                    <FileText className="h-3.5 w-3.5" />
                    Client References
                  </span>

                  <h3 className="mt-4 text-2xl font-black text-[#0A1F38] sm:text-3xl">
                    Project Experience & References
                  </h3>

                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                    Selected project references highlighting the
                    company's water-well engineering experience.
                  </p>

                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                {TWWD_TESTIMONIALS.map((item, index) => (
                  <Reveal
                    key={`${item.client}-${index}`}
                    direction={index % 2 === 0 ? "left" : "right"}
                    delay={index * 100}
                  >
                    <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE8EC] bg-gradient-to-br from-white via-white to-[#F2F8F7] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/40 hover:shadow-xl sm:p-9">

                      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#0F766E]/[0.06] blur-2xl" />

                      <div className="relative z-10">

                        <div className="mb-6 flex items-center justify-between gap-3">

                          <div className="flex items-center gap-2">

                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8A96B]/15">
                              <FileText className="h-4 w-4 text-[#A18448]" />
                            </div>

                            <span className="text-xs font-bold uppercase tracking-wider text-[#0A1F38]">
                              Client Reference
                            </span>

                          </div>

                          <span className="rounded-full border border-[#0F766E]/15 bg-[#0F766E]/10 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#0F766E]">
                            Project Record
                          </span>

                        </div>

                        <blockquote className="text-sm leading-7 text-slate-700">
                          “{item.quote}”
                        </blockquote>

                      </div>

                      <div className="relative z-10 mt-8 flex flex-col justify-between gap-4 border-t border-[#DCE8EC] pt-5 sm:flex-row sm:items-end">

                        <div>
                          <h4 className="text-sm font-black text-[#0A1F38]">
                            {item.client}
                          </h4>

                          <p className="mt-1 text-xs text-slate-500">
                            {item.role}
                          </p>
                        </div>

                        <div className="sm:text-right">

                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                            Project
                          </span>

                          <span className="mt-1 block text-xs text-slate-600">
                            {item.projectHighlight}
                          </span>

                        </div>

                      </div>

                    </article>
                  </Reveal>
                ))}

              </div>
            </div>
          )}

        </div>
      </section>

      {/* =====================================================
          FINAL CONSULTATION SECTION
      ===================================================== */}


      {/* =====================================================
    FINAL CONSULTATION SECTION
===================================================== */}

      <section className="relative isolate overflow-hidden border-t border-white/10 bg-[#071526] py-12 text-white sm:py-16">

        {/* Subtle background lighting */}
        <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#0F766E]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-64 w-64 rounded-full bg-[#22D3C5]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <Reveal direction="up" delay={100}>
            <div className="relative overflow-hidden rounded-2xl border border-[#22D3C5]/20 bg-gradient-to-r from-[#0B2C42] via-[#0A263B] to-[#0B3440] p-6 shadow-xl sm:p-8 lg:p-10">

              {/* Subtle top accent */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#0F766E] via-[#22D3C5] to-[#C8A96B]" />

              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1fr_auto] lg:gap-10">

                {/* Consultation message */}
                <div className="max-w-2xl">

                  <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#E4CE9E] sm:text-[10px]">
                    <Compass className="h-3.5 w-3.5" />
                    Groundwater Engineering Experts
                  </span>

                  <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                    Planning a Water Well Project?
                    <span className="mt-1 block text-[#22D3C5]">
                      Let's Find the Right Solution.
                    </span>
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-[15px] sm:leading-7">
                    From groundwater investigation to drilling and well development,
                    our team is ready to discuss your project requirements.
                  </p>

                </div>

                {/* Consultation actions */}
                <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">

                  <Link
                    href="/contact"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#22D3C5]/30 bg-[#0F766E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0F766E]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#115E59] focus:outline-none focus:ring-4 focus:ring-[#22D3C5]/30"
                  >
                    Request a Consultation
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href="tel:+251982838353"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#22D3C5]/40 hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
                  >
                    <PhoneCall className="h-4 w-4 text-[#22D3C5]" />
                    Call Our Team
                  </a>

                </div>

              </div>

            </div>
          </Reveal>

        </div>
      </section>


    </div>
  );
}
