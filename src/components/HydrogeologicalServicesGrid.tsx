
"use client";

import Image from "next/image";
import Link from "next/link";
import {
    Compass,
    ArrowRight,
    Sparkles,
    MapPin,
    Building2,
} from "@/components/icons";

import {
    TWWD_PROJECTS,
    type ProjectItem,
} from "@/lib/twwd-data";


/**
 * Featured project image mapping.
 */
const FEATURED_PROJECT_IMAGES = [
    {
        projectId: "birhan-goah-real-estate",
        image: "/images/NW1.PNG",
    },
    {
        projectId: "tofik-mosque-filwuha",
        image: "/images/NW2.PNG",
    },
    {
        projectId: "sheger-hamla-19",
        image: "/images/NW3.PNG",
    },
    {
        projectId: "ethiopian-airlines-hq",
        image: "/images/NW4.PNG",
    },
    {
        projectId: "burayu-wells-1",
        image: "/images/NW5.PNG",
    },
    {
        projectId: "sululta-sampolo",
        image: "/images/NW6.PNG",
    },
];

const FEATURED_PROJECTS = FEATURED_PROJECT_IMAGES
    .map((item) => {
        const project = TWWD_PROJECTS.find(
            (record) => record.id === item.projectId
        );

        if (!project) return null;

        return {
            project,
            image: item.image,
        };
    })
    .filter(
        (
            item
        ): item is {
            project: ProjectItem;
            image: string;
        } => item !== null
    );

/**
 * Featured project/video mapping.
 *
 * Project details come from TWWD_PROJECTS.
 * Only the video paths are maintained here.
 */
/**
 * Individual featured project image.
 */
function ProjectImage({
    project,
    image,
}: {
    project: ProjectItem;
    image: string;
}) {
    return (
        <Image
            src={image}
            alt={`Tikur Wuha project: ${project.title}`}
            fill
            quality={75}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
    );
}



/**
 * Main homepage featured projects section.
 *
 * Keep this export name to preserve the existing
 * import in src/app/page.tsx.
 */
export function HydrogeologicalServicesGrid() {
    return (
        <section
            id="featured-projects"
            className="relative overflow-hidden bg-white py-20 sm:py-24"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                {/* Section heading */}
                <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/15 bg-[#0F766E]/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E]">
                        <Compass className="h-3.5 w-3.5" />
                        Selected Project Highlights
                    </span>

                    <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                        Featured Borehole{" "}
                        <span className="text-[#0F766E]">
                            Projects
                        </span>
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                        Explore selected groundwater development projects
                        undertaken by Tikur Wuha Well Drilling and Related
                        Work PLC across Ethiopia.
                    </p>
                </div>

                {/* Featured project count */}
                <div className="mb-7 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-700">
                        Project Portfolio
                    </p>

                    <span className="rounded-full border border-cyan-800/15 bg-cyan-50 px-3 py-1.5 text-xs font-bold text-cyan-900">
                        {FEATURED_PROJECTS.length} Featured Projects
                    </span>
                </div>

                {/* Featured project cards */}
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {FEATURED_PROJECTS.map(({ project, image }, index) => (
                        <article
                            key={project.id}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
                        >
                            {/* Project image */}
                            <div className="relative h-60 shrink-0 overflow-hidden bg-[#0B253B] sm:h-64">
                                <ProjectImage
                                    project={project}
                                    image={image}
                                />

                                <div className="absolute left-4 top-4 rounded-lg bg-[#0B253B]/90 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-sm">
                                    PROJECT {String(index + 1).padStart(2, "0")}
                                </div>

                                <div className="absolute right-4 top-4 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-bold text-[#071526]">
                                    {project.depth}
                                </div>

                                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071526]/60 to-transparent" />
                            </div>

                            {/* Project information */}
                            <div className="flex flex-1 flex-col p-6">

                                <span className="mb-3 text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                                    {project.badge}
                                </span>

                                <h3 className="mb-3 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-cyan-800 sm:text-xl">
                                    {project.title}
                                </h3>

                                <p className="mb-4 text-sm leading-6 text-slate-600">
                                    {project.description}
                                </p>

                                {/* Project details */}
                                <div className="mb-5 space-y-3 border-t border-slate-100 pt-4">

                                    <div className="flex items-start gap-3">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
                                        <div>
                                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                                Location
                                            </span>
                                            <p className="text-sm font-medium text-slate-800">
                                                {project.location}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
                                        <div>
                                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                                Client
                                            </span>
                                            <p className="text-sm font-medium text-slate-800">
                                                {project.client}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                {/* Project link */}
                                <div className="mt-auto border-t border-slate-100 pt-4">
                                    <Link
                                        href="/projects"
                                        className="inline-flex items-center gap-2 text-sm font-bold text-cyan-800 transition-all hover:gap-3 hover:text-cyan-600"
                                    >
                                        View Project Portfolio
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>

                            </div>
                        </article>
                    ))}
                </div>

                {/* View all projects */}
                <div className="mt-10 text-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-full border border-[#0B253B] px-6 py-3 text-sm font-bold text-[#0B253B] transition-colors hover:bg-[#0B253B] hover:text-white"
                    >
                        Explore All Projects
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Existing AI Assistant CTA — preserved */}
                <div className="mt-14 rounded-2xl bg-[#0B253B] px-6 py-8 text-center sm:px-10">
                    <div className="mx-auto flex max-w-3xl flex-col items-center">

                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                            <Sparkles className="h-6 w-6" />
                        </div>

                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                            Need Help Choosing the Right Service?
                        </h3>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                            Tell us about your groundwater project. Our website
                            assistant can help you explore our services and find
                            the right starting point.
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                window.dispatchEvent(
                                    new CustomEvent("twwd:open-ai")
                                )
                            }
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-bold text-[#071526] transition-colors hover:bg-cyan-300"
                        >
                            Ask Our AI Assistant
                            <Sparkles className="h-4 w-4" />
                        </button>

                    </div>
                </div>

            </div>
        </section>
    );
}
