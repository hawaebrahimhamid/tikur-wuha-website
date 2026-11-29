"use client";

import React, { useState, useEffect } from "react";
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

  return (
    <footer className="bg-[#0A1F38] text-slate-300 border-t border-[#0E7490]/30 relative overflow-hidden">
      {/* Decorative Aquifer Flow Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="footerGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#06B6D4" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#footerGrid)" />
        </svg>
      </div>

      {/* Top Strip: 24/7 Operational Dispatch */}
      <div className="bg-[#071526] border-b border-[#0E7490]/20 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-cyan-300 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>24/7 Field Operations Active: Two-Shift Rig Crews Dispatched Nationwide</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="text-amber-400 font-semibold">WWDC/1/260 Grade One</span>
            <span>Addis Ababa, Ethiopia</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Logo & Company Credential */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" showBadge={true} />
            <p className="text-sm text-slate-300 leading-relaxed">
              Grade One Water Well Drilling & Rehabilitation General Contractor licensed under the
              Ministry of Water and Energy (Certificate No.{" "}
              <span className="text-amber-400 font-semibold">WWDC/1/260</span>). Engineering
              high-capacity production boreholes up to 750 meters depth across Ethiopia.
            </p>

            <div className="p-3.5 rounded-xl bg-[#0E7490]/15 border border-[#0E7490]/30 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <ShieldCheck className="w-4 h-4 text-[#D97706]" />
                <span>Verified Federal Contractor</span>
              </div>
              <p className="text-xs text-slate-300">
                Registered for deep rotary mud drilling, DTH air hammer excavation, geophysical SAS
                1000 logging, and high-volume yield pumping tests.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider font-heading flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#06B6D4]" />
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Drilling Equipment", href: "/equipment" },
                { name: "Flagship Projects", href: "/projects" },
                { name: "Contact & Quote", href: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-cyan-300 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {item.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialized Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider font-heading flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#06B6D4]" />
              Core Capabilities
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1 font-bold">•</span>
                <span>Deep Water Well Drilling (up to 750m capacity)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1 font-bold">•</span>
                <span>Milestone 500m Production Well (Birhan Goah)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1 font-bold">•</span>
                <span>Well Rehabilitation & 500m Camera Inspection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1 font-bold">•</span>
                <span>ABEM SAS 1000 Geophysical VES Logging</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1 font-bold">•</span>
                <span>72-Hour Constant Rate Aquifer Pumping Tests</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1 font-bold">•</span>
                <span>API 5L Casing Strings & Sanitary Annular Grout</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider font-heading">
              Head Office Contact
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-1" />
                <span className="text-slate-300">{TWWD_COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-1" />
                <div className="flex flex-col text-slate-200 font-mono text-xs sm:text-sm">
                  {TWWD_COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="hover:text-cyan-300 transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D97706] flex-shrink-0" />
                <a
                  href={`mailto:${TWWD_COMPANY_INFO.email}`}
                  className="text-slate-200 hover:text-cyan-300 transition-colors text-xs sm:text-sm font-mono"
                >
                  {TWWD_COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                  W
                </span>
                <a
                  href={TWWD_COMPANY_INFO.whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors text-xs sm:text-sm font-mono font-semibold"
                >
                  WhatsApp: {TWWD_COMPANY_INFO.whatsAppPhone}
                </a>
              </div>
              <div className="flex items-start gap-3 pt-1">
                <Clock className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                <span className="text-xs text-slate-300">{TWWD_COMPANY_INFO.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {currentYear} {TWWD_COMPANY_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="text-slate-400">License: WWDC/1/260</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Grade One General Contractor</span>
            <span className="text-slate-600">|</span>
            <Link href="/contact" className="text-cyan-400 hover:text-cyan-300">
              Get Drilling Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
