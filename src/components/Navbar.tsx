
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";
import {
  MessageSquareText,
  Menu,
  X,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";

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

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu when the user navigates to another page.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Allow the user to close the mobile menu with Escape.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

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

  const phoneNumber = TWWD_COMPANY_INFO.primaryPhone;
  const phoneLink = `tel:${phoneNumber.replace(/\s+/g, "")}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A1F38]/95 backdrop-blur-md shadow-lg shadow-[#0A1F38]/20 border-b border-[#0E7490]/30 py-2.5 sm:py-3"
          : "bg-gradient-to-b from-[#0A1F38]/90 via-[#0A1F38]/70 to-transparent py-3 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <div className="min-w-0 flex-1 md:flex-none flex items-center">
            <Logo variant="light" showBadge={true} />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center space-x-1 lg:space-x-2"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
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

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href={phoneLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white rounded-lg border border-slate-700 hover:border-cyan-500/60 bg-[#0A1F38]/60 transition-colors font-mono"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D97706]" />
              <span>{phoneNumber}</span>
            </a>

            <button
              type="button"
              onClick={handleOpenAI}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white rounded-lg bg-gradient-to-r from-[#0E7490] to-[#0A1F38] hover:from-[#06B6D4] hover:to-[#0E7490] border border-cyan-400/40 shadow-md shadow-cyan-950/40 hover:shadow-cyan-500/20 active:scale-95 transition-all"
            >
              <MessageSquareText className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Ask TWWD AI</span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex shrink-0 items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={handleOpenAI}
              aria-label="Open TWWD AI assistant"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-cyan-300/40 bg-[#0E7490] px-2.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#06B6D4] active:scale-95"
            >
              <MessageSquareText className="h-3.5 w-3.5 text-cyan-200" />
              <span>AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-b border-[#0E7490]/40 bg-[#0A1F38] px-3 pb-5 pt-3 shadow-2xl sm:px-5 animate-in slide-in-from-top-2"
        >
          {/* Certification and Phone */}
          <div className="mb-3 flex flex-col items-start gap-2 border-b border-slate-700/60 px-1 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-amber-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#D97706]" />
              <span>Grade One Certified: WWDC/1/260</span>
            </div>

            <a
              href={phoneLink}
              className="inline-flex max-w-full items-center gap-1.5 break-all text-xs font-semibold text-cyan-300 transition-colors hover:text-white sm:whitespace-nowrap"
            >
              <PhoneCall className="h-3 w-3 shrink-0" />
              <span>{phoneNumber}</span>
            </a>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-white/10 font-bold text-cyan-300"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile AI Assistant */}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenAI();
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-cyan-400/40 bg-gradient-to-r from-[#0E7490] to-[#0A1F38] px-3 py-3 text-center text-xs font-bold text-white shadow-lg transition-all hover:from-[#06B6D4] hover:to-[#0E7490] active:scale-[0.98] sm:text-sm"
            >
              <MessageSquareText className="h-4 w-4 shrink-0 text-cyan-300" />
              <span>Ask TWWD Technical AI (English & Amharic)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
