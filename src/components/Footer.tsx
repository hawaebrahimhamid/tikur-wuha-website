
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";

import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Clock,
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
    { name: "Flagship Projects", href: "/projects" },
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

  return (
    <footer className="relative overflow-hidden border-t border-[#22D3C5]/20 bg-[#071526] text-slate-300">

      {/* Subtle background texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]">
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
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
              Grade One contractor providing professional groundwater
              investigation, water well drilling and rehabilitation
              services across Ethiopia.
            </p>

            {/* Contractor credential */}
            <div className="flex items-start gap-3 rounded-xl border border-[#22D3C5]/15 bg-[#0F766E]/10 p-4">

              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#22D3C5]" />

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white">
                  Licensed Grade One Contractor
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Certificate No.{" "}
                  <span className="font-semibold text-[#C8A96B]">
                    WWDC/1/260
                  </span>
                  {" "}· Ethiopian Construction Authority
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
                <li key={item.name}>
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

          {/* Core services */}
          <div className="space-y-5 lg:col-span-3">

            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
              <Droplets className="h-4 w-4 text-[#22D3C5]" />
              Our Expertise
            </h4>

            <ul className="space-y-3 text-sm text-slate-400">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#22D3C5]" />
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
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C8A96B]" />

                <span className="leading-6 text-slate-400">
                  {TWWD_COMPANY_INFO.address}
                </span>
              </div>

              {/* Phone numbers */}
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C8A96B]" />

                <div className="flex flex-col gap-2">
                  {TWWD_COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="text-slate-400 transition-colors hover:text-[#22D3C5]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C8A96B]" />

                <a
                  href={`mailto:${TWWD_COMPANY_INFO.email}`}
                  className="break-all text-slate-400 transition-colors hover:text-[#22D3C5]"
                >
                  {TWWD_COMPANY_INFO.email}
                </a>
              </div>

              {/* WhatsApp */}
              <a
                href={TWWD_COMPANY_INFO.whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-slate-300 transition-colors hover:text-[#22D3C5]"
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-[#22D3C5]/20 bg-[#0F766E]/20 text-[#22D3C5]">
                  <svg
                    viewBox="0 0 32 32"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.01 3C8.84 3 3.01 8.82 3.01 15.98c0 2.29.6 4.53 1.74 6.5L3 29l6.69-1.72a12.96 12.96 0 0 0 6.32 1.64h.01c7.17 0 13-5.82 13-12.98A12.9 12.9 0 0 0 25.21 6.8 12.9 12.9 0 0 0 16.01 3Zm0 23.72h-.01c-1.91 0-3.79-.52-5.42-1.51l-.39-.23-3.97 1.02 1.06-3.87-.25-.4a10.73 10.73 0 0 1-1.65-5.75c0-5.89 4.8-10.68 10.7-10.68 2.85 0 5.53 1.11 7.55 3.13a10.62 10.62 0 0 1 3.13 7.55c0 5.89-4.8 10.68-10.75 10.68Z" />
                  </svg>
                </span>

                <span className="text-sm font-semibold">
                  WhatsApp: {TWWD_COMPANY_INFO.whatsAppPhone}
                </span>
              </a>

              {/* Working hours */}
              <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#22D3C5]" />

                <span className="text-xs leading-6 text-slate-400">
                  {TWWD_COMPANY_INFO.workingHours}
                </span>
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
              License: WWDC/1/260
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
