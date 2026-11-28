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
  Calendar,
  Building2,
  Compass,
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
            Headquartered in <strong className="text-[#0A1F38]">Addis Ababa, Bole Sub-City, Woreda 06</strong>.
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
                    <span>Bole Sub-City, Woreda 06</span>
                    <span className="text-xs text-slate-400 block">Addis Ababa, Ethiopia</span>
                    <span className="text-xs text-cyan-300 block font-amharic mt-0.5">
                      {TWWD_COMPANY_INFO.addressAm}
                    </span>
                  </div>
                </div>

                {/* Direct Phone */}
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Direct Engineering Hotline:</span>
                    <div className="space-y-1 mt-1 font-mono text-cyan-200 text-sm font-bold">
                      <a
                        href="tel:+251911204016"
                        className="block hover:text-white transition-colors"
                      >
                        +251 91 120 4016 (Primary Dispatch)
                      </a>
                      <a
                        href="tel:+251911688345"
                        className="block text-xs text-slate-300 hover:text-white transition-colors"
                      >
                        +251 91 168 8345 (Operations Desk)
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Official Inquiries & BOQs:</span>
                    <a
                      href={`mailto:${TWWD_COMPANY_INFO.email}`}
                      className="text-cyan-200 hover:text-white transition-colors"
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
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0A1F38] hover:from-[#06B6D4] hover:to-[#0E7490] border border-cyan-400/40 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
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
                unsubstantiated flat rates without prior review of site coordinates and geological
                context. Final project pricing is determined by target depth, formation hardness, API steel
                casing diameters, and required gravel envelope volumes.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Drilling & Pumping Test Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-mono font-bold text-[#0E7490] uppercase tracking-wider block mb-1">
                  Drilling & Pumping Test Inquiry Form
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F38] font-heading">
                  Request a Formal Engineering BOQ
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Provide your project site details below. Our senior hydrogeologists will evaluate formation
                  data and follow up within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 sm:p-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-950 font-heading">
                    Inquiry Received Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-lg mx-auto leading-relaxed">
                    Thank you, <strong className="font-semibold">{formData.clientName || "Valued Client"}</strong>.
                    Our technical engineering superintendents at Bole Sub-City Woreda 06 have received your
                    request for <strong className="font-semibold">{formData.location || "your site"}</strong> (
                    {formData.targetDepth ? `${formData.targetDepth}m` : "custom depth"}). We will contact you at{" "}
                    <strong className="font-semibold">{formData.phone}</strong> with a detailed preliminary review.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all"
                    >
                      Submit Another Project Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Row 1: Client Name & Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Client / Contact Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.clientName}
                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                        placeholder="Eng. / Ato / W/ro Full Name"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Organization / Enterprise Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. Real Estate, Hotel, Factory, NGO..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+251 9..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      />
                    </div>
                  </div>

                  {/* Row 3: Location & Project Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Project Site Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g. Addis Ababa (Bole/Yeka), Oromia, etc."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Project Category *
                      </label>
                      <select
                        value={formData.projectCategory}
                        onChange={(e) => setFormData({ ...formData, projectCategory: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      >
                        <option value="Commercial & Aviation">Commercial & Aviation Infrastructure</option>
                        <option value="Municipal Water Supply">Municipal Water Supply Network</option>
                        <option value="Real Estate & Apartments">Real Estate & Residential Apartments</option>
                        <option value="Religious Institutions">Religious & Community Institutions</option>
                        <option value="Agro-Industry & Bottling">Agro-Industry, Farming & Bottling</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Target Depth & Required Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Target Depth in Meters (up to 750m) *
                      </label>
                      <input
                        type="number"
                        required
                        min="30"
                        max="750"
                        value={formData.targetDepth}
                        onChange={(e) => setFormData({ ...formData, targetDepth: e.target.value })}
                        placeholder="e.g. 250, 350, 450 (Meters)"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Required Service *
                      </label>
                      <select
                        value={formData.requiredService}
                        onChange={(e) => setFormData({ ...formData, requiredService: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                      >
                        <option value="Deep Water Well Drilling (up to 750m)">
                          Deep Water Well Drilling (up to 750m)
                        </option>
                        <option value="Shallow / Medium Production Well">
                          Shallow / Medium Production Well
                        </option>
                        <option value="72-Hour Certified Aquifer Pumping Test">
                          72-Hour Certified Aquifer Pumping Test
                        </option>
                        <option value="Geophysical Survey (ABEM SAS 1000 VES)">
                          Geophysical Survey (ABEM SAS 1000 VES)
                        </option>
                        <option value="Well Rehabilitation & High-Pressure Jetting">
                          Well Rehabilitation & High-Pressure Jetting
                        </option>
                        <option value="500m Downhole Camera Video Inspection">
                          500m Downhole Camera Video Inspection
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Row 5: Notes & Geological Details */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Notes / Existing Survey Data / Site Access
                    </label>
                    <textarea
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Specify existing VES survey results, required discharge rate (e.g. >20 L/s), terrain constraints, or project deadline..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none resize-none bg-white"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm sm:text-base shadow-lg shadow-amber-950/20 flex items-center justify-center gap-2 transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Drilling & Pumping Test Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
