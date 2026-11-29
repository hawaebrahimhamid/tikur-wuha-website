"use client";

import React, { useState } from "react";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquareText,
  Building2,
  ArrowRight,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    clientName: "",
    organization: "",
    phone: "",
    email: "",
    location: "",
    projectCategory: "Commercial & Aviation",
    targetDepth: "",
    requiredService: "Deep Water Well Drilling (up to 750m)",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("twwd:open-ai"));
    window.dispatchEvent(new CustomEvent("open-twwd-ai"));
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
            <Phone className="w-4 h-4 text-[#D97706]" />
            Direct Engineering Inquiry & Quotations
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
            Contact Tikur Wuha Well Drilling PLC
          </h1>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed">
            Headquartered in <strong className="text-[#0A1F38]">Addis Ababa, Bole Sub-City, Woreda 06, House No. New</strong>.
            Connect directly with our Grade One drilling superintendents for site-specific hydrogeological
            evaluations, 24/7 project scheduling, and formal engineering BOQs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Office Details & 24/7 Schedule */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0A1F38] text-white p-7 sm:p-9 rounded-3xl border border-[#0E7490]/40 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block mb-1">
                  Head Office Coordinates
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                  Addis Ababa Headquarters
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                {/* Office Location */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Official Office Location:</span>
                    <span>{TWWD_COMPANY_INFO.address}</span>
                    <span className="text-xs text-cyan-300 block font-amharic mt-0.5">
                      {TWWD_COMPANY_INFO.addressAm}
                    </span>
                  </div>
                </div>

                {/* Direct Phone */}
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Direct Engineering Hotlines:</span>
                    <div className="space-y-1 mt-1 font-mono text-cyan-200 text-sm font-bold">
                      <a
                        href={`tel:${TWWD_COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
                        className="block hover:text-white transition-colors"
                      >
                        {TWWD_COMPANY_INFO.primaryPhone} (Primary Dispatch)
                      </a>
                      <a
                        href={`tel:${TWWD_COMPANY_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                        className="block text-xs text-slate-300 hover:text-white transition-colors"
                      >
                        {TWWD_COMPANY_INFO.secondaryPhone} (Operations Desk)
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div>
                    <span className="font-semibold text-white block">WhatsApp Direct Chat:</span>
                    <a
                      href={TWWD_COMPANY_INFO.whatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-300 font-mono font-bold hover:text-emerald-200 transition-colors block text-sm"
                    >
                      {TWWD_COMPANY_INFO.whatsAppPhone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Official Inquiries & BOQs:</span>
                    <a
                      href={`mailto:${TWWD_COMPANY_INFO.email}`}
                      className="text-cyan-200 hover:text-white transition-colors font-mono"
                    >
                      {TWWD_COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* 24/7 Operations Note */}
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">24/7 Field Operations:</span>
                    <span className="text-amber-300 font-semibold block">
                      Continuous 24/7 Two-Shift Field Rigs
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Bole HQ Office: Monday – Saturday (8:30 AM – 5:30 PM)
                    </span>
                  </div>
                </div>
              </div>

              {/* Ask Technical AI Button */}
              <div className="pt-4 border-t border-slate-700/80">
                <button
                  onClick={openAIChat}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0A1F38] hover:from-[#06B6D4] hover:to-[#0E7490] border border-cyan-400/40 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
                >
                  <MessageSquareText className="w-4 h-4 text-cyan-300" />
                  <span>Ask TWWD Technical AI (Bilingual)</span>
                </button>
              </div>
            </div>

            {/* Engineering Standard Notice */}
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200/80 text-xs text-amber-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#D97706]">
                <AlertCircle className="w-4 h-4" />
                <span>Notice on Drilling Pricing & Quotations</span>
              </div>
              <p className="leading-relaxed">
                In strict compliance with Grade One engineering standards, Tikur Wuha PLC does not issue
                arbitrary fixed per-meter rates. Every deep drilling quotation requires evaluation of target
                depth, anticipated basalt/ignimbrite stratigraphy, required casing strings, and geophysical survey data.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Quotation Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#0A1F38] font-heading">
                  Inquiry Successfully Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Tikur Wuha Well Drilling PLC. Our drilling superintendents and
                  hydrogeologists will review your geological parameters and contact you within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#0E7490] text-white font-bold text-xs"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1F38] font-heading">
                    Request an Official Project Scoping & BOQ
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Please provide your project parameters for our engineering team to assess.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ato Dawit Bekele"
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Organization / Enterprise
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Real Estate / Industrial Park"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +251 91 234 5678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Project Site Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Burayu, Oromia / Bole, Addis Ababa"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Estimated Target Depth (Meters)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 350m / 500m / 750m"
                      value={formData.targetDepth}
                      onChange={(e) => setFormData({ ...formData, targetDepth: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Primary Service Required
                  </label>
                  <select
                    value={formData.requiredService}
                    onChange={(e) => setFormData({ ...formData, requiredService: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                  >
                    <option>01 Hydrogeological & Geophysical Investigations (SAS 1000)</option>
                    <option>02 Deep & Shallow Borehole Drilling (Mud Rotary & DTH)</option>
                    <option>03 Borehole Casing, Screen & Sanitary Grouting (API 5L Grade B)</option>
                    <option>04 Multi-Stage Well Development & Pumping Tests</option>
                    <option>05 Borehole Camera Inspection (500m) & Rehabilitation</option>
                    <option>06 Solar & Submersible Pump System Integration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Geological Background & Additional Scope Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe any existing hydrogeological surveys, target discharge requirements (L/s), power availability, or site access conditions..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm shadow-xl shadow-amber-950/20 flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Project For Engineering Review</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
