
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Compass,
    ArrowRight,
    Sparkles,
} from "@/components/icons";

// Service card data structure
export interface HydroServiceCard {
    id: string;
    number: string;
    tag: string;
    title: string;
    image: string;
    fallbackImages?: string[];
    imageAlt: string;
    summary: string;
    focus: string;
}

// Hydrogeological services
export const HYDROGEOLOGICAL_SERVICES: HydroServiceCard[] = [
    {
        id: "geophysical-logging",
        number: "01",
        tag: "Geophysics • SAS 1000",
        title: "Hydrogeological & Geophysical Investigation",
        image: "/images/services/d2-field-site.png",
        fallbackImages: [
            "/images/services/d2-field-site.PNG",
            "/images/field-hydrogeology.jpg",
        ],
        imageAlt: "Hydrogeological field investigation and site assessment",
        summary:
            "Identify promising groundwater locations through geophysical surveys and hydrogeological assessment.",
        focus: "Groundwater potential assessment",
    },
    {
        id: "deep-drilling",
        number: "02",
        tag: "Rotary • DTH Drilling",
        title: "Deep & Shallow Borehole Drilling",
        image: "/images/services/t5-rig.jpg",
        fallbackImages: [
            "/images/services/t5-rig.JPG",
            "/images/hero-rig.jpg",
        ],
        imageAlt: "Truck-mounted water well drilling rig at a field site",
        summary:
            "Drill boreholes across different geological formations using professional drilling methods.",
        focus: "Reliable borehole construction",
    },
    {
        id: "casing-grouting",
        number: "03",
        tag: "Casing • Screens • Grouting",
        title: "Casing, Screen & Sanitary Sealing",
        image: "/images/services/casing-collar.png",
        fallbackImages: [
            "/images/services/casing-collar.PNG",
            "/images/borehole-design.jpg",
        ],
        imageAlt: "Water well casing installation at a borehole site",
        summary:
            "Complete boreholes with suitable casing, screens, gravel packs and sanitary seals.",
        focus: "Well protection and structural integrity",
    },
    {
        id: "development-pumping",
        number: "04",
        tag: "Air-Lift • Pumping Tests",
        title: "Well Development & Pumping Tests",
        image: "/images/services/tw2-blowout.png",
        fallbackImages: [
            "/images/services/tw2-blowout.PNG",
            "/images/compressor-pump.jpg",
        ],
        imageAlt: "Air-lift borehole development and water discharge",
        summary:
            "Develop boreholes and assess well yield through controlled pumping tests.",
        focus: "Well performance evaluation",
    },
    {
        id: "rehab-cctv",
        number: "05",
        tag: "CCTV • Rehabilitation",
        title: "Borehole Inspection & Rehabilitation",
        image: "/images/services/well-development.jpg",
        fallbackImages: [
            "/images/services/well-development.JPG",
            "/images/compressor-pump.jpg",
        ],
        imageAlt: "Water well development and rehabilitation work",
        summary:
            "Inspect borehole conditions and restore performance through targeted cleaning and rehabilitation.",
        focus: "Borehole condition and restoration",
    },
    {
        id: "solar-pump-systems",
        number: "06",
        tag: "Submersible • Solar Systems",
        title: "Submersible & Solar Pump Systems",
        image: "/images/services/tw3-solar-flow.jpg",
        fallbackImages: [
            "/images/services/tw3-solar-flow.JPG",
            "/images/field-hydrogeology.jpg",
        ],
        imageAlt: "Solar-powered groundwater pumping installation",
        summary:
            "Integrate pumping and solar solutions based on water demand and well conditions.",
        focus: "Efficient and reliable water supply",
    },
];

// Image component with fallback support
function ServiceCardImage({
    service,
}: {
    service: HydroServiceCard;
}) {
    const imagePaths = [
        service.image,
        ...(service.fallbackImages ?? []),
    ];

    const [attemptIndex, setAttemptIndex] = useState(0);
    const [imageFailed, setImageFailed] = useState(false);

    if (imageFailed) {
        return (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                <div className="text-center text-slate-400">
                    <Compass className="mx-auto mb-3 h-10 w-10" />
                    <span className="text-xs font-semibold uppercase tracking-widest">
                        Field Operations
                    </span>
                </div>
            </div>
        );
    }

    return (
        <img
            src={imagePaths[attemptIndex]}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => {
                if (attemptIndex < imagePaths.length - 1) {
                    setAttemptIndex((current) => current + 1);
                } else {
                    setImageFailed(true);
                }
            }}
        />
    );
}

// Service filters
type ServiceFilter = "all" | "investigation" | "completion";

// Main services grid
export function HydrogeologicalServicesGrid() {
    const [activeFilter, setActiveFilter] =
        useState<ServiceFilter>("all");

    const filteredServices = HYDROGEOLOGICAL_SERVICES.filter(
        (service) => {
            if (activeFilter === "all") return true;

            if (activeFilter === "investigation") {
                return ["geophysical-logging", "deep-drilling"].includes(
                    service.id
                );
            }

            return [
                "casing-grouting",
                "development-pumping",
                "rehab-cctv",
                "solar-pump-systems",
            ].includes(service.id);
        }
    );

    const filters: {
        id: ServiceFilter;
        label: string;
    }[] = [
            { id: "all", label: "All Services" },
            {
                id: "investigation",
                label: "Investigation & Drilling",
            },
            {
                id: "completion",
                label: "Completion & Maintenance",
            },
        ];

    return (
        <section
            id="services"
            className="relative overflow-hidden bg-white py-20 sm:py-24"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                {/* Section heading */}
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/15 bg-[#0F766E]/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0F766E]">
                        <Compass className="h-3.5 w-3.5" />
                        Our Expertise
                    </span>

                    <h2 className="mt-4 text-2xl font-black tracking-tight text-[#0A1F38] sm:text-4xl">
                        Comprehensive Groundwater{" "}
                        <span className="text-[#0F766E]">Solutions</span>
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                        From groundwater investigation to borehole development
                        and pumping systems, we provide integrated water well
                        services for projects across Ethiopia.
                    </p>
                </div>

                {/* Service filters */}
                <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            type="button"
                            aria-pressed={activeFilter === filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${activeFilter === filter.id
                                ? "bg-[#0B253B] text-white shadow-md"
                                : "border border-slate-200 bg-white text-slate-600 hover:border-cyan-500 hover:text-cyan-700"
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Service cards */}
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {filteredServices.map((service) => (
                        <article
                            key={service.id}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
                        >
                            {/* Service image */}
                            <div className="relative h-52 shrink-0 overflow-hidden bg-slate-100">
                                <ServiceCardImage service={service} />

                                <div className="absolute left-4 top-4 rounded-lg bg-[#0B253B]/90 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-sm">
                                    {service.number}
                                </div>

                                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071526]/50 to-transparent" />
                            </div>

                            {/* Card content */}
                            <div className="flex flex-1 flex-col p-6">
                                <span className="mb-3 text-[11px] font-bold uppercase tracking-wider text-cyan-700">
                                    {service.tag}
                                </span>

                                <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-cyan-800">
                                    {service.title}
                                </h3>

                                <p className="mb-5 text-sm leading-6 text-slate-600">
                                    {service.summary}
                                </p>

                                {/* Key service focus */}
                                <div className="mb-6 flex items-start gap-2 border-t border-slate-100 pt-4">
                                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
                                    <div>
                                        <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                            Service Focus
                                        </span>
                                        <p className="text-sm font-medium leading-5 text-slate-800">
                                            {service.focus}
                                        </p>
                                    </div>
                                </div>

                                {/* Contact link */}
                                <div className="mt-auto">
                                    <Link
                                        href={`/contact?service=${encodeURIComponent(service.id)}`}
                                        className="inline-flex items-center gap-2 text-sm font-bold text-cyan-800 transition-all hover:gap-3 hover:text-cyan-600"
                                    >
                                        Discuss This Service
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* AI assistant call to action */}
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
