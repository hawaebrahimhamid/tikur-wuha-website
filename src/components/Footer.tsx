
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";

import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  ArrowUpRight,
  Droplets,
  Layers,
} from "lucide-react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Drilling Equipment", href: "/equipment" },
    { name: "Our Projects", href: "/projects" },
    { name: "Contact Us", href: "/contact" },
  ];

  const services = [
    "Water Well Drilling",
    "Well Rehabilitation",
    "Hydrogeological Investigation",
    "Geophysical Logging",
    "Borehole Camera Inspection",
    "Pumping Tests & Aquifer Evaluation",
  ];

  const phoneNumbers = [
    TWWD_COMPANY_INFO.primaryPhone,
    TWWD_COMPANY_INFO.secondaryPhone,
  ].filter(Boolean);

  return (
    <footer className="relative overflow-hidden border-t border-[#22D3C5]/20 bg-[#071526] text-slate-300">
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]">
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <pattern
            id="footerGrid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#22D3C5"
              strokeWidth="1"
            />
          </pattern>

          <rect width="100%" height="100%" fill="url(#footerGrid)" />
        </svg>
      </div>

      {/* Main footer */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Company information */}
          <div className="space-y-5 lg:col-span-4">
            <Logo variant="light" showBadge={true} />

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              TIKUR WUHA Well Drilling and Related Work PLC is a
              Grade One contractor providing groundwater
              investigation, water well drilling, and rehabilitation
              services across Ethiopia.
            </p>

            {/* Contractor credential */}
            <div className="flex items-start gap-3 rounded-xl border border-[#22D3C5]/15 bg-[#0F766E]/10 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3C5]" />

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white">
                  Grade One Contractor
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Certificate No.{" "}
                  <span className="font-semibold text-[#C8A96B]">
                    {TWWD_COMPANY_INFO.licenseNo}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-5 lg:col-span-2">
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
              <Layers className="h-4 w-4 text-[#22D3C5]" />
              Explore
            </h4>

            <ul className="space-y-3 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-[#22D3C5]"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {item.name}
                    </span>

                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-5 lg:col-span-3">
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
              <Droplets className="h-4 w-4 text-[#22D3C5]" />
              Our Expertise
            </h4>

            <ul className="space-y-3 text-sm text-slate-400">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3C5]" />

                  <span className="leading-5">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div className="space-y-5 lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h4>

            <div className="space-y-4 text-sm">

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96B]" />

                <span className="leading-6 text-slate-400">
                  {TWWD_COMPANY_INFO.address}
                </span>
              </div>

              {/* Phone numbers */}
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96B]" />

                <div className="flex flex-col gap-2">
                  {phoneNumbers.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      className="text-slate-400 transition-colors hover:text-[#22D3C5]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96B]" />

                <a
                  href={`mailto:${TWWD_COMPANY_INFO.email}`}
                  className="break-all text-slate-400 transition-colors hover:text-[#22D3C5]"
                >
                  {TWWD_COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-5 text-slate-500">
            © {currentYear} {TWWD_COMPANY_INFO.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="text-slate-500">
              License: {TWWD_COMPANY_INFO.licenseNo}
            </span>

            <span className="hidden text-slate-700 sm:inline">|</span>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-semibold text-[#22D3C5] transition-colors hover:text-[#C8A96B]"
            >
              Request a Drilling Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
