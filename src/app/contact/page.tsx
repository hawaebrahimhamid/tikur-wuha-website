
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { TWWD_COMPANY_INFO } from "@/lib/twwd-data";
import { Reveal } from "@/components/MotionPrimitives";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquareText,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Droplets,
  Building2,
  ExternalLink,
} from "lucide-react";

export default function ContactPage() {
  const [validationError, setValidationError] = useState("");

  const [formData, setFormData] = useState({
    clientName: "",
    organization: "",
    phone: "",
    email: "",
    location: "",
    targetDepth: "350m",
    requiredService:
      "02 Deep & Shallow Borehole Drilling (Mud Rotary & DTH)",
    notes: "",
  });

  const updateField = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const generateWhatsAppMessage = () => {
    return `Hello Tikur Wuha Well Drilling & Related Work PLC,

I would like to request an engineering consultation and project quotation.

CLIENT INFORMATION
Client Name: ${formData.clientName}
Organization: ${formData.organization || "Not provided"}
Phone: ${formData.phone}
Email: ${formData.email}

PROJECT INFORMATION
Site Location: ${formData.location}
Estimated Target Depth: ${formData.targetDepth}
Required Service: ${formData.requiredService}

Additional Project Details:
${formData.notes || "No additional information provided"}

Thank you. I look forward to hearing from your engineering team.`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.clientName.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.location.trim()
    ) {
      setValidationError(
        "Please complete all required fields before continuing."
      );
      return;
    }

    setValidationError("");

    const whatsappNumber = TWWD_COMPANY_INFO.whatsAppPhone.replace(
      /\D/g,
      ""
    );

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=` +
      encodeURIComponent(generateWhatsAppMessage());

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("twwd:open-ai"));
    window.dispatchEvent(new CustomEvent("open-twwd-ai"));
  };

  return (
    <main className="w-full bg-[#F8FAFC]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative isolate min-h-[440px] sm:min-h-[500px] flex items-center overflow-hidden bg-[#081C32]">

        <Image
          src="/images/hero-rig.jpg"
          alt="Tikur Wuha water well drilling rig"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-20"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06182B]/95 via-[#081C32]/80 to-[#081C32]/35" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081C32]/80 via-transparent to-[#081C32]/20" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 sm:py-32">

          <Reveal direction="up" delay={50}>
            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-200 mb-6">
                <Droplets className="w-4 h-4" />
                Engineering Consultation & Project Inquiries
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mb-6">
                Let's Build Your
                <span className="block text-[#22D3C5]">
                  Water Future.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
                Planning a groundwater development project?
                Connect with Tikur Wuha Well Drilling & Related
                Work PLC for professional drilling services,
                hydrogeological investigations and engineering
                consultations.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">

                <a
                  href="#project-inquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#F59E0B] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all"
                >
                  Request a Consultation
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={TWWD_COMPANY_INFO.whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-7 py-4 text-sm font-bold text-white transition-all"
                >
                  <MessageSquareText className="w-4 h-4" />
                  Contact via WhatsApp
                </a>

              </div>

              <div className="flex flex-wrap gap-x-7 gap-y-3 mt-9 text-xs sm:text-sm text-slate-300">

                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#22D3C5]" />
                  Grade One Contractor
                </div>

                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-[#22D3C5]" />
                  Groundwater Development
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#22D3C5]" />
                  24/7 Field Operations
                </div>

              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className="py-16 sm:py-20">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Reveal direction="up">
            <div className="max-w-3xl mx-auto text-center">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0E7490]">
                Get In Touch
              </span>

              <h2 className="text-3xl sm:text-4xl font-black text-[#081C32] mt-3 mb-5">
                Let's Discuss Your Project
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you need a new borehole, well rehabilitation,
                pumping tests or hydrogeological investigations,
                our team is ready to discuss your project requirements.
              </p>

            </div>
          </Reveal>

          {/* =====================================================
              CONTACT INFORMATION + INQUIRY FORM
          ===================================================== */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-12 items-start">

            {/* LEFT: CONTACT INFORMATION */}

            <div className="lg:col-span-5 space-y-6">

              <Reveal direction="up" delay={100}>

                <div className="bg-[#081C32] text-white p-7 sm:p-9 rounded-3xl shadow-xl">

                  <div className="mb-8">
                    <span className="text-xs uppercase tracking-widest font-bold text-[#22D3C5]">
                      Our Office
                    </span>

                    <h3 className="text-2xl font-black mt-2">
                      Contact Information
                    </h3>

                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      Reach our Addis Ababa headquarters for
                      project inquiries and engineering consultations.
                    </p>
                  </div>

                  <div className="space-y-7">

                    {/* ADDRESS */}

                    <div className="flex items-start gap-4">

                      <div className="w-11 h-11 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-[#22D3C5]" />
                      </div>

                      <div>
                        <h4 className="font-bold text-sm mb-1">
                          Head Office
                        </h4>

                        <p className="text-sm text-slate-300 leading-relaxed">
                          {TWWD_COMPANY_INFO.address}
                        </p>
                      </div>

                    </div>

                    {/* PHONE */}

                    <div className="flex items-start gap-4">

                      <div className="w-11 h-11 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-[#22D3C5]" />
                      </div>

                      <div>
                        <h4 className="font-bold text-sm mb-2">
                          Direct Telephone
                        </h4>

                        <a
                          href={`tel:${TWWD_COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
                          className="block text-sm text-cyan-200 hover:text-white transition-colors"
                        >
                          {TWWD_COMPANY_INFO.primaryPhone}
                        </a>

                        <a
                          href={`tel:${TWWD_COMPANY_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                          className="block text-sm text-slate-300 hover:text-white transition-colors mt-1"
                        >
                          {TWWD_COMPANY_INFO.secondaryPhone}
                        </a>
                      </div>

                    </div>

                    {/* WHATSAPP */}

                    <div className="flex items-start gap-4">

                      <div className="w-11 h-11 rounded-xl bg-emerald-400/10 flex items-center justify-center shrink-0">
                        <MessageSquareText className="w-5 h-5 text-emerald-400" />
                      </div>

                      <div>
                        <h4 className="font-bold text-sm mb-1">
                          WhatsApp
                        </h4>

                        <a
                          href={TWWD_COMPANY_INFO.whatsAppLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-emerald-300 hover:text-white transition-colors"
                        >
                          {TWWD_COMPANY_INFO.whatsAppPhone}
                        </a>
                      </div>

                    </div>

                    {/* EMAIL */}

                    <div className="flex items-start gap-4">

                      <div className="w-11 h-11 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-[#22D3C5]" />
                      </div>

                      <div>
                        <h4 className="font-bold text-sm mb-1">
                          Official Email
                        </h4>

                        <a
                          href={`mailto:${TWWD_COMPANY_INFO.email}`}
                          className="text-sm text-cyan-200 hover:text-white break-all transition-colors"
                        >
                          {TWWD_COMPANY_INFO.email}
                        </a>
                      </div>

                    </div>

                    {/* OPERATIONS */}

                    <div className="flex items-start gap-4">

                      <div className="w-11 h-11 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-[#22D3C5]" />
                      </div>

                      <div>
                        <h4 className="font-bold text-sm mb-1">
                          Field Operations
                        </h4>

                        <p className="text-sm text-slate-300">
                          24/7 two-shift field operations
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          Office hours: Monday – Saturday,
                          8:30 AM – 5:30 PM
                        </p>
                      </div>

                    </div>

                  </div>

                  {/* AI ASSISTANT */}

                  <div className="border-t border-slate-700 mt-8 pt-6">

                    <button
                      type="button"
                      onClick={openAIChat}
                      className="w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0F766E] hover:from-cyan-600 hover:to-teal-600 px-5 py-4 text-sm font-bold text-white transition-all"
                    >
                      <MessageSquareText className="w-5 h-5" />
                      Ask TWWD Technical AI
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-center text-xs text-slate-400 mt-3">
                      Get assistance with drilling services and project inquiries.
                    </p>

                  </div>

                </div>

              </Reveal>

              {/* QUOTATION NOTICE */}

              <Reveal direction="up" delay={150}>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">

                  <div className="flex items-center gap-2 text-[#B45309] font-bold text-sm mb-3">
                    <ShieldCheck className="w-5 h-5" />
                    Engineering & Quotation Notice
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    Drilling quotations depend on project location,
                    target depth, geological conditions, casing
                    requirements, and the requested services.
                    Final pricing is determined following technical
                    evaluation and project scoping.
                  </p>

                </div>

              </Reveal>

            </div>

            {/* RIGHT: PROJECT INQUIRY FORM */}

            <div className="lg:col-span-7" id="project-inquiry">

              <Reveal direction="up" delay={150}>

                <div className="bg-white p-6 sm:p-9 lg:p-10 rounded-3xl border border-slate-200 shadow-sm">

                  <div className="mb-8">

                    <span className="text-xs font-bold uppercase tracking-widest text-[#0E7490]">
                      Project Inquiry
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-black text-[#081C32] mt-2">
                      Request an Engineering Consultation
                    </h3>

                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                      Share your project details below. Your completed
                      inquiry will be prepared and opened in WhatsApp
                      for you to send to our engineering team.
                    </p>

                  </div>

                  {validationError && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 mb-6">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {validationError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">

                    {/* CLIENT DETAILS */}

                    <div>
                      <h4 className="text-sm font-bold text-[#081C32] mb-4 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#0E7490]" />
                        Client Information
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Full Name *
                          </label>

                          <input
                            type="text"
                            required
                            value={formData.clientName}
                            onChange={(e) =>
                              updateField("clientName", e.target.value)
                            }
                            placeholder="Your full name"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Organization
                          </label>

                          <input
                            type="text"
                            value={formData.organization}
                            onChange={(e) =>
                              updateField("organization", e.target.value)
                            }
                            placeholder="Company or organization"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Phone Number *
                          </label>

                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              updateField("phone", e.target.value)
                            }
                            placeholder="+251 91 234 5678"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Email Address *
                          </label>

                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              updateField("email", e.target.value)
                            }
                            placeholder="name@company.com"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20"
                          />
                        </div>

                      </div>
                    </div>

                    <div className="border-t border-slate-100" />

                    {/* PROJECT DETAILS */}

                    <div>
                      <h4 className="text-sm font-bold text-[#081C32] mb-4 flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-[#0E7490]" />
                        Project Requirements
                      </h4>

                      <div className="space-y-4">

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Project Site Location *
                          </label>

                          <input
                            type="text"
                            required
                            value={formData.location}
                            onChange={(e) =>
                              updateField("location", e.target.value)
                            }
                            placeholder="e.g. Burayu, Oromia"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-2">
                              Estimated Target Depth
                            </label>

                            <select
                              value={formData.targetDepth}
                              onChange={(e) =>
                                updateField("targetDepth", e.target.value)
                              }
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490]"
                            >
                              <option value="250m">250 meters</option>
                              <option value="350m">350 meters</option>
                              <option value="450m">450 meters</option>
                              <option value="500m">500 meters</option>
                              <option value="750m">750 meters</option>
                              <option value="Not yet determined">Not yet determined</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-2">
                              Required Service
                            </label>

                            <select
                              value={formData.requiredService}
                              onChange={(e) =>
                                updateField("requiredService", e.target.value)
                              }
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0E7490]"
                            >
                              <option>
                                01 Hydrogeological & Geophysical Investigations
                              </option>
                              <option>
                                02 Deep & Shallow Borehole Drilling (Mud Rotary & DTH)
                              </option>
                              <option>
                                03 Borehole Casing, Screen & Sanitary Grouting
                              </option>
                              <option>
                                04 Well Development & Pumping Tests
                              </option>
                              <option>
                                05 Borehole Camera Inspection & Rehabilitation
                              </option>
                              <option>
                                06 Solar & Submersible Pump Integration
                              </option>
                            </select>
                          </div>

                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">
                            Additional Project Details
                          </label>

                          <textarea
                            rows={5}
                            value={formData.notes}
                            onChange={(e) =>
                              updateField("notes", e.target.value)
                            }
                            placeholder="Describe your project, geological information, existing surveys, expected water demand, or site access conditions..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none resize-y focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20"
                          />
                        </div>

                      </div>
                    </div>

                    {/* SUBMIT */}

                    <div className="border-t border-slate-100 pt-6">

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition-all active:scale-[0.98]"
                      >
                        <Send className="w-4 h-4" />
                        Continue to WhatsApp
                        <ExternalLink className="w-4 h-4" />
                      </button>

                      <p className="text-center text-xs text-slate-500 mt-4 leading-relaxed">
                        Your message will open in WhatsApp.
                        Review it and press Send to contact TWWD.
                      </p>

                    </div>

                  </form>

                </div>

              </Reveal>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FINAL CALL TO ACTION
      ===================================================== */}

      <section className="bg-[#081C32] py-16 sm:py-20">

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

          <Reveal direction="up">

            <div className="w-14 h-14 rounded-2xl bg-[#22D3C5]/10 border border-[#22D3C5]/20 flex items-center justify-center mx-auto mb-6">
              <Droplets className="w-7 h-7 text-[#22D3C5]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white mb-5">
              Ready to Start Your Groundwater Project?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
              Contact Tikur Wuha Well Drilling & Related Work PLC
              to discuss your site requirements and engineering needs.
            </p>

            <a
              href={TWWD_COMPANY_INFO.whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-[#D97706] hover:bg-[#F59E0B] px-8 py-4 text-sm font-bold text-white transition-all"
            >
              Talk to Our Team
              <ArrowRight className="w-4 h-4" />
            </a>

          </Reveal>

        </div>

      </section>

    </main>
  );
}
