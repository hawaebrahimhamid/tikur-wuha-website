import React from "react";
import Link from "next/link";
import {
  Wrench,
  ShieldCheck,
  Zap,
  Gauge,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
} from "lucide-react";

export const metadata = {
  title: "Equipment & Rig Fleet | TIKUR WUHA WELL DRILLING AND RELATED WORK PLC",
  description:
    "Explore our heavy-duty drilling fleet: 750m rotary mud rigs, 25-bar air compressors, and ABEM Terrameter SAS 1000 geophysical logging equipment.",
};

export default function EquipmentPage() {
  const fleet = [
    {
      title: "Heavy Rotary Mud & DTH Percussion Drilling Rig",
      depthRating: "Up to 750m",
      category: "Primary Drilling Unit",
      description:
        "High-torque rotary rig equipped with high-mast pull-back capacity, mud swivel circulation system, and high-pressure down-the-hole (DTH) hammer percussion tooling for rapid penetration through fractured basalt, ignimbrite, and hard rock strata.",
      specs: [
        "Maximum Depth Capacity: 750 Meters",
        "Circulation Media: Mud Circulation & Air Percussion",
        "Casing Diameter Handling: 8” through 20”",
        "Shift System: Continuous 24/7 Two-Shift Operations",
      ],
    },
    {
      title: "High-Pressure Air Compressor Units (25-30 Bar)",
      depthRating: "30 Bar / 1,150 CFM",
      category: "Rehabilitation & DTH Tooling",
      description:
        "Industrial high-volume two-stage screw compressors providing exceptional air-lifting and borehole surging force. Utilized for deep DTH hammer drilling, wellbore sediment evacuation, screen chemical agitation, and yield restoration.",
      specs: [
        "Operating Pressure: 25 to 30 Bar",
        "Air Volume Delivery: 900 - 1,150 CFM",
        "Application: DTH drilling, air surging, well descaling",
        "Deployment: Skid & trailer-mounted heavy haulage",
      ],
    },
    {
      title: "ABEM Terrameter SAS 1000 Geophysical Logging System",
      depthRating: "Multi-Depth VES",
      category: "Hydrogeological Exploration",
      description:
        "World-standard geophysical resistivity apparatus for Schlumberger and Wenner Vertical Electrical Sounding (VES). Delineates subsurface aquifer strata, fracture zones, salinity boundaries, and optimal borehole coordinates.",
      specs: [
        "Measurement Modes: Resistivity, Induced Polarization (IP), SP",
        "Resolution: Microvolt sensitivity with automatic stacking",
        "Analysis: 1D/2D aquifer layer inversion modeling",
        "Field Application: Groundwater exploration & borehole siting",
      ],
    },
    {
      title: "Aquifer Pumping Test & Flow Metering Units",
      depthRating: "Variable Rate Discharge",
      category: "Testing & Validation",
      description:
        "High-head multistage submersible pumps with computerized VFD control, calibrated 90° V-notch weir tanks, digital pressure transducers, and water quality testing instrumentation for step-drawdown and 72-hour constant rate tests.",
      specs: [
        "Test Duration: Step-drawdown & 72-hour constant rate",
        "Monitoring: Real-time electronic drawdown dataloggers",
        "Water Quality: pH, EC, TDS, temperature, lab analysis",
        "Outcome: Transmissivity (T), storativity (S), and safe yield",
      ],
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0E7490]/10 text-[#0E7490] text-xs font-bold uppercase tracking-wider mb-4">
            <Wrench className="w-4 h-4 text-[#D97706]" />
            Grade One Fleet & Mechanical Assets
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0A1F38] font-heading tracking-tight mb-4">
            Drilling Equipment & Instrumentation
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Tikur Wuha Well Drilling PLC deploys premier mechanical drilling rigs, high-pressure
            compressors, and Swedish ABEM geophysical instruments engineered to tackle Ethiopia’s
            toughest lithological formations.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {fleet.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-[#E2E8F0] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-[#0E7490]/10 text-[#0E7490]">
                    {item.category}
                  </span>
                  <span className="text-sm font-mono font-bold text-[#D97706] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    {item.depthRating}
                  </span>
                </div>

                <h3 className="text-xl font-black text-[#0A1F38] font-heading mb-3">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200 space-y-2 mb-6">
                  <div className="text-[11px] font-mono font-bold uppercase text-slate-400">
                    Engineering Specifications:
                  </div>
                  {item.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 text-xs text-[#0A1F38]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0E7490] flex-shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Operational & Field Ready
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] hover:text-[#B45309]"
                >
                  <span>Book Equipment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Maintenance Banner */}
        <div className="bg-[#0A1F38] text-white p-8 sm:p-10 rounded-3xl border border-[#0E7490]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl font-bold font-heading text-white">
              Preventative Rig Maintenance & Rigorous Safety Protocols
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our mobile workshop trucks and senior mechanical technicians conduct daily pre-shift
              inspections on all hydraulic systems, drill stems, and blowout prevention lines to ensure
              zero site downtime.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-xs sm:text-sm flex-shrink-0 transition-all"
          >
            Request Fleet Inspection
          </Link>
        </div>
      </div>
    </div>
  );
}
