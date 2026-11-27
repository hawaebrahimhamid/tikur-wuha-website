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
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    phone: "",
    email: "",
    location: "",
    targetDepth: "",
    serviceType: "deep-drilling",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("open-twwd-ai"));
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4">
            <Phone className="w-4 h-4 text-[#D97706]" />
            Direct Engineering Inquiry & Quotations
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
            Contact Tikur Wuha Well Drilling PLC
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Headquartered in Addis Ababa, Ethiopia. Connect directly with our Grade One drilling
            superintendents for site-specific hydrogeological evaluations, project scheduling, and
            formal BOQs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Office Details & Strict Pricing Policy Notice */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0A1F38] text-white p-7 sm:p-8 rounded-3xl border border-[#0E7490]/40 shadow-xl space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block mb-1">
                  Head Office Coordinates
                </span>
                <h3 className="text-xl font-bold font-heading text-white">
                  Addis Ababa Headquarters
                </h3>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Physical Location:</span>
                    <span>{TWWD_COMPANY_INFO.address}</span>
                    <span className="text-xs text-cyan-300 block">{TWWD_COMPANY_INFO.addressAm}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Direct Telephones:</span>
                    <div className="space-y-1 mt-1 font-mono text-cyan-200">
                      {TWWD_COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="block hover:text-white transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Official Email:</span>
                    <a
                      href={`mailto:${TWWD_COMPANY_INFO.email}`}
                      className="text-cyan-200 hover:text-white transition-colors"
                    >
                      {TWWD_COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Operations Schedule:</span>
                    <span>{TWWD_COMPANY_INFO.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/80">
                <button
                  onClick={openAIChat}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0A1F38] hover:from-[#06B6D4] hover:to-[#0E7490] border border-cyan-400/40 text-white font-bold text-xs sm:text-sm transition-all"
                >
                  <MessageSquareText className="w-4 h-4 text-cyan-300" />
                  <span>Ask Technical Questions via AI Assistant</span>
                </button>
              </div>
            </div>

            {/* Strict Grounding & Pricing Policy Notice Card */}
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200/80 text-xs text-amber-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#D97706]">
                <AlertCircle className="w-4 h-4" />
                <span>Notice on Drilling Pricing & Quotations</span>
              </div>
              <p className="leading-relaxed">
                In strict compliance with engineering standards, Tikur Wuha PLC does not provide
                invented or flat per-meter estimates without hydrogeological assessment. Final project
                pricing depends on actual subsurface lithology, required casing steel/uPVC grade, and
                aquifer characteristics.
              </p>
            </div>
          </div>

          {/* Right Column: Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] shadow-sm">
              <h2 className="text-2xl font-black text-[#0A1F38] font-heading mb-2">
                Request a Formal Drilling Quotation
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-8">
                Complete this form to receive a preliminary site review and formal engineering Bill of
                Quantities (BOQ).
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-950 font-heading">
                    Inquiry Received Successfully
                  </h3>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    Thank you. Our senior hydrogeology team in Addis Ababa has received your project
                    details and will follow up within 24 hours. For urgent field dispatch, please call{" "}
                    <a href="tel:+251911204016" className="font-bold underline">
                      +251 91 120 4016
                    </a>
                    .
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ato / W/ro / Eng. ..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Organization / Enterprise
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({ ...formData, organization: e.target.value })
                        }
                        placeholder="Company, Municipality, Farm..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none"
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
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+251 9..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none"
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
                        placeholder="you@domain.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none"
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
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Addis Ababa, Oromia, Amhara, etc."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Estimated Target Depth (Meters)
                      </label>
                      <input
                        type="number"
                        min="50"
                        max="750"
                        value={formData.targetDepth}
                        onChange={(e) => setFormData({ ...formData, targetDepth: e.target.value })}
                        placeholder="e.g. 250m, 450m (up to 750m)"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Service Category
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none bg-white"
                    >
                      <option value="deep-drilling">Deep Water Well Drilling (up to 750m)</option>
                      <option value="shallow-drilling">Shallow Production Well Drilling</option>
                      <option value="rehabilitation">Well Rehabilitation & Compressor Air Jetting</option>
                      <option value="geophysics">Geophysical Survey (ABEM SAS 1000 VES)</option>
                      <option value="pumping-test">Aquifer Pumping Test (72-Hour Constant Rate)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Project Geological Notes / Survey Details
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Mention existing hydrogeological surveys, target discharge yield, site accessibility, or timeline requirements..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-xs sm:text-sm outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white font-bold text-sm shadow-lg shadow-amber-950/20 flex items-center justify-center gap-2 transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Official Drilling Quote Request</span>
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
