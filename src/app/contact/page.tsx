"use client";

import React, { useState } from "react";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";
import { Reveal, cardHoverElevation } from "@/components/MotionPrimitives";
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
  ExternalLink,
  Droplets,
  RotateCcw,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [formData, setFormData] = useState({
    clientName: "",
    organization: "",
    phone: "",
    email: "",
    location: "",
    projectCategory: "Commercial & Industrial",
    targetDepth: "350m",
    requiredService: "02 Deep & Shallow Borehole Drilling (Mud Rotary & DTH)",
    notes: "",
  });

  const generateWhatsAppMessage = () => {
    return (
      `Hello TIKUR WUHA Well Drilling PLC,\n\n` +
      `I would like to request an official drilling consultation & project scoping:\n\n` +
      `• Client Name: ${formData.clientName || "N/A"}\n` +
      `• Organization: ${formData.organization || "N/A"}\n` +
      `• Phone Number: ${formData.phone || "N/A"}\n` +
      `• Email: ${formData.email || "N/A"}\n` +
      `• Project Site Location: ${formData.location || "N/A"}\n` +
      `• Target Depth: ${formData.targetDepth || "N/A"}\n` +
      `• Primary Service: ${formData.requiredService}\n` +
      `• Additional Scope Notes: ${formData.notes || "None provided"}\n\n` +
      `Thank you!`
    );
  };

  const handleWhatsAppDirectSend = () => {
    if (!formData.clientName.trim() || !formData.phone.trim()) {
      setValidationError("Please enter at least your Full Name and Phone Number before sending via WhatsApp.");
      return;
    }
    setValidationError("");
    const url = `https://wa.me/251912221993?text=${encodeURIComponent(generateWhatsAppMessage())}`;
    window.open(url, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName.trim() || !formData.phone.trim() || !formData.location.trim()) {
      setValidationError("Please fill out all required fields (*).");
      return;
    }
    setValidationError("");
    setSubmitted(true);
  };

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("twwd:open-ai"));
    window.dispatchEvent(new CustomEvent("open-twwd-ai"));
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            HEADER & INTRO
           ========================================================================= */}
        <Reveal direction="up" delay={50}>
          <div className="max-w-4xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0E7490]/20">
              <Phone className="w-4 h-4 text-[#D97706]" />
              Direct Engineering Consultation & Quotations
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
              Contact Tikur Wuha PLC
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed font-medium">
              Headquartered in{" "}
              <strong className="text-[#0A1F38]">Addis Ababa, Bole Sub-City, Woreda 06, House No. New</strong>.
              Connect directly with our Grade One drilling superintendents and senior hydrogeologists for site-specific
              evaluations, 24/7 project scheduling, and formal engineering BOQs.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* =========================================================================
              LEFT COLUMN: HEAD OFFICE COORDINATES & DISPATCH
             ========================================================================= */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="up" delay={100}>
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

                  {/* WhatsApp Direct */}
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
            </Reveal>

            {/* Engineering Standard Notice */}
            <Reveal direction="up" delay={200}>
              <div className="bg-amber-50 rounded-3xl p-6 sm:p-7 border border-amber-200/80 text-xs text-amber-950 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#D97706]">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Notice on Drilling Pricing & Quotations</span>
                </div>
                <p className="leading-relaxed text-slate-700">
                  In strict compliance with Grade One engineering standards, Tikur Wuha PLC does not issue
                  arbitrary fixed per-meter rates. Every deep drilling quotation requires evaluation of target
                  depth, anticipated volcanic basalt/ignimbrite stratigraphy, required casing strings (API 5L), and geophysical survey data.
                </p>
              </div>
            </Reveal>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: INTERACTIVE INQUIRY FORM WITH WHATSAPP PREFILL
             ========================================================================= */}
          <div className="lg:col-span-7">
            <Reveal direction="up" delay={150}>
              <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-sm">
                {submitted ? (
                  <div className="py-10 text-center space-y-5 animate-in fade-in duration-300">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-[#0A1F38] font-heading">
                        Inquiry Successfully Registered
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed mt-1">
                        Thank you for contacting Tikur Wuha Well Drilling and Related Work PLC. Our engineering office has recorded your scoping parameters and will contact you directly within 24 hours.
                      </p>
                    </div>

                    {/* Submission Recap Card */}
                    <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200 text-left text-xs text-slate-700 space-y-2 max-w-md mx-auto">
                      <span className="font-bold text-[#0A1F38] block text-[11px] uppercase tracking-wider mb-1">
                        Submitted Project Parameters:
                      </span>
                      <div><strong>Client:</strong> {formData.clientName} ({formData.organization || "Private"})</div>
                      <div><strong>Phone:</strong> {formData.phone}</div>
                      <div><strong>Email:</strong> {formData.email}</div>
                      <div><strong>Location:</strong> {formData.location}</div>
                      <div><strong>Target Depth:</strong> {formData.targetDepth}</div>
                      <div><strong>Service:</strong> {formData.requiredService}</div>
                      {formData.notes && <div><strong>Notes:</strong> {formData.notes}</div>}
                    </div>

                    {/* Actions: Send via WhatsApp + Reset */}
                    <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        onClick={handleWhatsAppDirectSend}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Send Pre-Filled Copy via WhatsApp</span>
                      </button>

                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            clientName: "",
                            organization: "",
                            phone: "",
                            email: "",
                            location: "",
                            projectCategory: "Commercial & Industrial",
                            targetDepth: "350m",
                            requiredService: "02 Deep & Shallow Borehole Drilling (Mud Rotary & DTH)",
                            notes: "",
                          });
                        }}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Submit Another Scope</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-[#0A1F38] font-heading">
                        Request Site Scoping & Official BOQ
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Fill out your hydrogeological parameters below, or click "Send via WhatsApp" to chat with our engineering desk immediately.
                      </p>
                    </div>

                    {validationError && (
                      <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Eng. Dawit Bekele"
                          value={formData.clientName}
                          onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Enterprise / Organization
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Real Estate / Agro-Industry"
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
                          Estimated Target Depth
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 250m / 350m / 500m / 750m"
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
                        rows={3}
                        placeholder="Describe any existing hydrogeological surveys, target discharge requirements (L/s), power availability, or site access conditions..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-[#F8FAFC]"
                      />
                    </div>

                    {/* Submit Buttons: Form Submit + WhatsApp Quick Send */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-xs sm:text-sm shadow-xl shadow-amber-950/20 flex items-center justify-center gap-2 transition-all active:scale-95"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Project For Engineering Review</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppDirectSend}
                        className="py-4 px-6 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2 transition-all active:scale-95"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4 fill-current text-white"
                        >
                          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" fill="none" />
                        </svg>
                        <span>Send via WhatsApp</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
