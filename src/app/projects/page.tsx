
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SafeImage from "@/components/SafeImage";

import {
  TWWD_PROJECTS,
  TWWD_TESTIMONIALS,
  TWWD_PROJECT_IMAGES,
  type ProjectItem,
} from "@/lib/twwd-data";

import {
  Reveal,
  AnimatedCounter,
  cardHoverElevation,
} from "@/components/MotionPrimitives";

import {
  Award,
  MapPin,
  Building2,
  ArrowRight,
  Search,
  Quote,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Layers,
  Compass,
  SlidersHorizontal,
  X,
  Gauge,
  Clock,
} from "lucide-react";

type SectorFilter =
  | "all"
  | "ultra-deep"
  | "commercial"
  | "real-estate"
  | "religious"
  | "municipal"
  | "infrastructure"
  | "other";

const PROJECT_METRICS = [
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

const sectorFilters: { id: SectorFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ultra-deep", label: "Ultra-Deep (≥350m)" },
  { id: "commercial", label: "Commercial" },
  { id: "real-estate", label: "Real Estate" },
  { id: "religious", label: "Religious" },
  { id: "municipal", label: "Municipal" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "other", label: "Other" },
];

function getDepthValue(project: ProjectItem): number {
  if (typeof project.depthValue === "number") {
    return project.depthValue;
  }

  const match = project.depth.match(/[\d.]+/);
  return match ? Number(match[0]) : 0;
}

function matchesSector(
  project: ProjectItem,
  sector: SectorFilter
): boolean {
  if (sector === "all") return true;

  if (sector === "ultra-deep") {
    return getDepthValue(project) >= 350;
  }

  return project.category === sector;
}

function ProjectImage({ project }: { project: ProjectItem }) {
  return (
    <div className="relative h-60 shrink-0 overflow-hidden bg-[#0B253B] sm:h-64">
      <SafeImage
        src={TWWD_PROJECT_IMAGES[project.id] ?? "/images/hero-rig.jpg"}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        fallbackIcon={<Compass className="h-9 w-9 text-cyan-300" />}
        fallbackText={`${project.depth} borehole`}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1F38] via-transparent to-transparent" />

      <span className="absolute left-3 top-3 rounded-lg border border-cyan-300/30 bg-[#0A1F38]/80 px-3 py-1.5 text-[11px] font-bold text-cyan-200 backdrop-blur">
        {project.badge}
      </span>

      <span className="absolute bottom-3 right-3 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
        {project.depth}
      </span>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  return (
    <Reveal direction="up" delay={(index % 3) * 70}>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:border-cyan-500/40 ${cardHoverElevation}`}
      >
        <ProjectImage project={project} />

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-cyan-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-800">
              {project.category.replace("-", " ")}
            </span>

            <span className="text-[10px] font-medium text-slate-400">
              Project {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mb-3 text-lg font-bold leading-snug text-[#0A1F38] transition-colors group-hover:text-cyan-800">
            {project.title}
          </h3>

          <div className="mb-4 space-y-2 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{project.location}</span>
            </div>

            <div className="flex items-start gap-2">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
              <span>{project.client}</span>
            </div>
          </div>

          <p className="mb-5 text-sm leading-relaxed text-slate-600">
            {project.description}
          </p>

          <div className="mt-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#0A1F38]">
              Subsurface Geology
            </span>

            <p className="text-xs leading-relaxed text-slate-600">
              {project.geology}
            </p>
          </div>

          {(project.completionDate || project.acceptanceRate) && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
              {project.completionDate && (
                <span className="text-slate-500">
                  {project.completionDate}
                </span>
              )}

              {project.acceptanceRate && (
                <span className="font-semibold text-emerald-700">
                  {project.acceptanceRate}
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsPage() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeSector, setActiveSector] =
    useState<SectorFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const projects = TWWD_PROJECTS ?? [];
  const testimonials = TWWD_TESTIMONIALS ?? [];

  const FEATURED_PROJECT_IDS = [
    "birhan-goah-real-estate",
    "tofik-mosque-filwuha",
    "sheger-hamla-19",
    "ethiopian-airlines-hq",
    "burayu-wells-1",
    "sululta-sampolo",
  ];

  const flagshipProjects = FEATURED_PROJECT_IDS
    .map((id) => projects.find((project) => project.id === id))
    .filter(
      (project): project is ProjectItem =>
        project !== undefined && project.status !== "upcoming"
    );

  const deepestProject = projects.length
    ? Math.max(...projects.map(getDepthValue))
    : null;

  const clientCount = new Set(
    projects.map((project) => project.client)
  ).size;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const sectorMatch = matchesSector(project, activeSector);

      const searchableValues = [
        project.title,
        project.client,
        project.location,
        project.geology,
        project.depth,
        project.description,
      ];

      const searchMatch =
        !query ||
        searchableValues.some((value) =>
          value.toLowerCase().includes(query)
        );

      return sectorMatch && searchMatch;
    });
  }, [projects, activeSector, searchQuery]);

  const resetFilters = () => {
    setActiveSector("all");
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen w-full bg-[#F8FAFC] pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">



        {/* PAGE INTRODUCTION */}
        <Reveal direction="up" delay={50}>
          <section className="relative isolate mb-10 min-h-[400px] overflow-hidden rounded-3xl bg-[#081C32] shadow-xl sm:min-h-[460px]">

            {/* Hero background image */}
            <Image
              src="/images/hero-rig.jpg"
              alt="Tikur Wuha water well drilling rig at a project site"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="z-0 object-cover object-center"
            />

            {/* Image overlays */}
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#081C32]/95 via-[#081C32]/80 to-[#081C32]/35" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#081C32]/65 via-transparent to-[#081C32]/20" />

            {/* Hero content */}
            <div className="relative z-20 flex min-h-[400px] max-w-4xl flex-col justify-center px-6 py-14 sm:min-h-[460px] sm:px-12 lg:px-16">

              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-200 backdrop-blur-sm">
                <Award className="h-4 w-4 text-[#C8A96B]" />
                Project Experience & Engineering Portfolio
              </div>

              <h1 className="mb-5 font-heading text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Our Completed
                <span className="block text-[#22D3C5]">
                  Drilling Projects
                </span>
              </h1>

              <p className="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-lg">
                Explore selected groundwater drilling projects and engineering
                work undertaken by Tikur Wuha Well Drilling and Related Work PLC.
                Each project highlights its location, drilling depth, client,
                and geological setting.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#featured-projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#115E59]"
                >
                  View Featured Projects
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Discuss a Project
                </Link>
              </div>
            </div>
          </section>
        </Reveal>



        {/* PROJECT PERFORMANCE METRICS */}
        <section className="relative mb-12 bg-transparent pt-2 pb-8 sm:pt-3 sm:pb-10">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_METRICS.map((metric, index) => {
              const Icon = metric.icon;
              const isGold = metric.accent === "gold";

              return (
                <Reveal
                  key={metric.label}
                  direction="up"
                  delay={index * 90}
                  duration={650}
                >
                  <article
                    className={`group relative h-full overflow-hidden rounded-2xl border bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${isGold
                      ? "border-[#C8A96B]/30 hover:border-[#C8A96B]"
                      : "border-[#0F766E]/20 hover:border-[#0F766E]/60"
                      }`}
                  >
                    {/* Top accent */}
                    <div
                      className={`absolute left-0 top-0 h-1 w-full ${isGold
                        ? "bg-gradient-to-r from-[#A18448] via-[#C8A96B] to-[#E8D7AF]"
                        : "bg-gradient-to-r from-[#0F766E] via-[#22D3C5] to-[#A8F3E9]"
                        }`}
                    />

                    {/* Category and icon */}
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-[0.15em] ${isGold ? "text-[#92743D]" : "text-[#0F766E]"
                          }`}
                      >
                        {metric.category}
                      </span>

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${isGold
                          ? "bg-[#FBF7ED] text-[#A18448]"
                          : "bg-[#EAF8F6] text-[#0F766E]"
                          }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Metric value */}
                    <div
                      className={`text-4xl font-black tracking-tight sm:text-[2.6rem] ${isGold ? "text-[#A18448]" : "text-[#0F766E]"
                        }`}
                    >
                      <AnimatedCounter
                        target={metric.value}
                        suffix={metric.suffix}
                      />
                    </div>

                    {/* Metric title */}
                    <h3 className="mt-2 text-sm font-extrabold leading-5 text-[#0A1F38]">
                      {metric.label}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {metric.description}
                    </p>

                    {/* Footer */}
                    <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${isGold ? "bg-[#C8A96B]" : "bg-[#0F766E]"
                          }`}
                      />
                      <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        TWWD Engineering
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>



        {/* FEATURED PROJECTS */}
        <section id="featured-projects" className="mb-16 scroll-mt-28">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-amber-700">
                Selected Project Highlights
              </span>

              <h2 className="font-heading text-2xl font-black text-[#0A1F38] sm:text-3xl">
                Featured Borehole Projects
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                A selection of projects from the company portfolio.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-xl border border-cyan-800/15 bg-cyan-50 px-3 py-2 text-xs font-semibold text-cyan-900 sm:self-auto">
              <Sparkles className="h-4 w-4 text-amber-600" />
              {flagshipProjects.length} featured
            </span>
          </div>

          {flagshipProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {flagshipProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Compass className="mx-auto mb-3 h-9 w-9 text-slate-400" />

              <p className="font-semibold text-slate-700">
                Project information is being prepared.
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Please contact our team for project details.
              </p>
            </div>
          )}
        </section>

        {/* PROJECT DIRECTORY */}
        <section className="mb-16">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-cyan-800">
                Project Directory
              </span>

              <h2 className="font-heading text-2xl font-black text-[#0A1F38] sm:text-3xl">
                Explore Our Projects
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowAllProjects((current) => !current)
              }
              aria-expanded={showAllProjects}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A1F38] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-cyan-800"
            >
              <Layers className="h-4 w-4 text-cyan-300" />

              {showAllProjects
                ? "Hide Project Directory"
                : "Explore All Projects"}

              {showAllProjects ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {showAllProjects && (
            <div className="animate-in fade-in duration-300">
              {/* FILTER PANEL */}
              <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-cyan-800" />

                  <h3 className="font-bold text-[#0A1F38]">
                    Search and Filter Projects
                  </h3>
                </div>

                <div className="relative mb-5">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search by project, client, location, depth or geology..."
                    aria-label="Search projects"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/10"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {sectorFilters.map((filter) => {
                    const active = activeSector === filter.id;

                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setActiveSector(filter.id)}
                        aria-pressed={active}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${active
                          ? "border-[#0A1F38] bg-[#0A1F38] text-white"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-700 hover:text-cyan-800"
                          }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">
                    Showing{" "}
                    <strong className="text-[#0A1F38]">
                      {filteredProjects.length}
                    </strong>{" "}
                    of {projects.length} listed projects
                  </p>

                  {(activeSector !== "all" || searchQuery) && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-xs font-bold text-cyan-800 hover:text-cyan-950"
                    >
                      Reset filters
                    </button>
                  )}
                </div>
              </div>

              {/* FILTERED RESULTS */}
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
                  <Search className="mx-auto mb-3 h-9 w-9 text-slate-400" />

                  <h3 className="font-bold text-slate-800">
                    No matching projects found
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Try another search term or select a different category.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-cyan-800 px-5 py-2.5 text-xs font-bold text-white hover:bg-cyan-900"
                  >
                    Reset search and filters
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* CLIENT TESTIMONIALS */}
        {testimonials.length > 0 && (
          <section className="overflow-hidden rounded-3xl bg-[#0A1F38] p-7 text-white shadow-xl sm:p-12">
            <div className="mb-9 max-w-3xl">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-amber-400">
                Client Feedback
              </span>

              <h2 className="font-heading text-2xl font-black sm:text-3xl">
                Client Testimonials
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Feedback and project references shared by our clients
                and project partners.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <article
                  key={`${testimonial.client}-${index}`}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
                >
                  <div>
                    <Quote className="mb-4 h-8 w-8 text-cyan-300" />

                    <blockquote className="text-sm leading-relaxed text-slate-200">
                      “{testimonial.quote}”
                    </blockquote>


                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-bold text-white">
                      {testimonial.client}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {testimonial.role}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {testimonial.location}
                    </p>

                    <p className="mt-3 text-xs font-semibold text-amber-300">
                      {testimonial.projectReference ||
                        testimonial.projectHighlight}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT CTA */}
        <section className="mt-14 rounded-3xl border border-cyan-800/15 bg-cyan-50 p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-cyan-800">
                Start a Project
              </span>

              <h2 className="font-heading text-2xl font-black text-[#0A1F38]">
                Planning a Water Well Drilling Project?
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Contact our team to discuss your site, groundwater
                requirements, drilling scope, and technical needs.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0A1F38] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-cyan-800"
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}
