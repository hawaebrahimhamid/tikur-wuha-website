"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";
import { MessageSquareText, Menu, X, PhoneCall, ShieldCheck } from "lucide-react";

interface NavbarProps {
  onOpenAI?: () => void;
}

export default function Navbar({ onOpenAI }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Equipment", href: "/equipment" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const handleOpenAI = () => {
    if (onOpenAI) {
      onOpenAI();
    } else {
      window.dispatchEvent(new CustomEvent("twwd:open-ai"));
      window.dispatchEvent(new CustomEvent("open-twwd-ai"));
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A1F38]/95 backdrop-blur-md shadow-lg shadow-[#0A1F38]/20 border-b border-[#0E7490]/30 py-3"
          : "bg-gradient-to-b from-[#0A1F38]/90 via-[#0A1F38]/70 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Slot */}
          <div className="flex-shrink-0 flex items-center">
            <Logo variant="light" showBadge={true} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                    isActive
                      ? "text-cyan-300 bg-white/10 shadow-sm"
                      : "text-slate-200 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href={`tel:${TWWD_COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white rounded-lg border border-slate-700 hover:border-cyan-500/60 bg-[#0A1F38]/60 transition-colors font-mono"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D97706]" />
              <span>{TWWD_COMPANY_INFO.primaryPhone}</span>
            </a>

            <button
              onClick={handleOpenAI}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white rounded-lg bg-gradient-to-r from-[#0E7490] to-[#0A1F38] hover:from-[#06B6D4] hover:to-[#0E7490] border border-cyan-400/40 shadow-md shadow-cyan-950/40 hover:shadow-cyan-500/20 active:scale-95 transition-all"
            >
              <MessageSquareText className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Ask TWWD AI</span>
            </button>
          </div>

          {/* Mobile Menu & AI Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={handleOpenAI}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-white rounded-md bg-[#0E7490] hover:bg-[#06B6D4] border border-cyan-300/40"
              aria-label="Open TWWD AI"
            >
              <MessageSquareText className="w-3.5 h-3.5 text-cyan-200" />
              <span>AI</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A1F38] border-b border-[#0E7490]/40 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top-2">
          <div className="flex items-center justify-between py-2 border-b border-slate-700/60 mb-2">
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              <span>Grade One Certified: WWDC/1/260</span>
            </div>
            <a
              href={`tel:${TWWD_COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="text-xs text-cyan-300 font-semibold flex items-center gap-1 font-mono"
            >
              <PhoneCall className="w-3 h-3" />
              {TWWD_COMPANY_INFO.primaryPhone}
            </a>
          </div>

          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-base font-semibold ${
                  isActive
                    ? "text-cyan-300 bg-white/10 font-bold"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenAI();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white rounded-lg bg-gradient-to-r from-[#0E7490] to-[#0A1F38] border border-cyan-400/40 shadow-lg"
            >
              <MessageSquareText className="w-4 h-4 text-cyan-300" />
              <span>Ask TWWD Technical AI (English & Amharic)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
