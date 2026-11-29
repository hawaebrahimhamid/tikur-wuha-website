export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  titleAm: string;
  shortDesc: string;
  shortDescAm: string;
  image: string;
  tag: string;
  features: string[];
  process: string;
  clientOutcome: string;
}

export interface MetricItem {
  value: string;
  numericTarget: number;
  suffix?: string;
  prefix?: string;
  label: string;
  labelAm: string;
  subtext: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  depth: string;
  depthValue: number;
  location: string;
  client: string;
  category: "ultra-deep" | "commercial" | "real-estate" | "religious";
  geology: string;
  description: string;
  badge: string;
  highlight?: boolean;
  completionDate?: string;
  acceptanceRate?: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: "drilling-air" | "testing-pumps" | "geophysics-inspection" | "heavy-logistics";
  categoryLabel: string;
  image: string;
  tag: string;
  ratingBadge: string;
  specs: string[];
  description: string;
  fieldApplication: string;
}

export interface PillarItem {
  id: string;
  title: string;
  titleAm: string;
  subtitle: string;
  desc: string;
  tag: string;
  metric: string;
  bullets: string[];
}

export interface VisionMissionValues {
  vision: {
    title: string;
    titleAm: string;
    statement: string;
    statementAm: string;
    points: string[];
  };
  mission: {
    title: string;
    titleAm: string;
    statement: string;
    statementAm: string;
    points: string[];
  };
  values: {
    title: string;
    titleAm: string;
    desc: string;
    iconKey: string;
  }[];
}

export interface TestimonialItem {
  client: string;
  role: string;
  location: string;
  quote: string;
  quoteAm: string;
  projectHighlight: string;
  projectReference: string;
}

export interface LeadershipMember {
  id: string;
  order: number;
  name: string;
  initials: string;
  title: string;
  titleAm: string;
  category: "Executive Leadership" | "Operations & Finance" | "Field Engineering" | "Drilling Operations";
  badge: string;
  credentials: string[];
  bio: string;
  languages?: string[];
  experience: string;
}

export interface ClientPartner {
  id: string;
  name: string;
  sector: string;
  tag: string;
  verifiedScope: string;
}

export const TWWD_METRICS: MetricItem[] = [
  {
    value: "750m",
    numericTarget: 750,
    suffix: "m",
    label: "Max Rig Capacity",
    labelAm: "ከፍተኛ የቁፋሮ አቅም",
    subtext: "Heavy-duty mud rotary & DTH air percussion capability",
  },
  {
    value: "500m",
    numericTarget: 500,
    suffix: "m",
    label: "Deepest Executed Well",
    labelAm: "በጥልቀት የተቆፈረ ጉድጓድ",
    subtext: "Birhan Goah Real Estate production well with 100% acceptance",
  },
  {
    value: "25+",
    numericTarget: 25,
    suffix: "+",
    label: "Completed Production Wells",
    labelAm: "የተጠናቀቁ ከፍተኛ ምርት ጉድጓዶች",
    subtext: "Aviation, industrial, real estate & municipal deep boreholes",
  },
  {
    value: "24/7",
    numericTarget: 24,
    prefix: "",
    suffix: "/7",
    label: "Two-Shift Operations",
    labelAm: "የ24/7 የሁለት ፈረቃ ስራ",
    subtext: "Non-stop field drilling teams & rapid deployment rigs",
  },
  {
    value: "Grade 1",
    numericTarget: 1,
    prefix: "Grade ",
    label: "Certified Contractor",
    labelAm: "ደረጃ አንድ ፈቃድ ያለው",
    subtext: "Certificate No. WWDC/1/260 (Ministry of Water and Energy)",
  },
];

export const TWWD_CORE_SERVICES: ServiceItem[] = [
  {
    id: "geophysical-investigation",
    number: "01",
    title: "Hydrogeological & Geophysical Investigations",
    titleAm: "የሃይድሮጂኦሎጂ እና የጂኦፊዚክስ ጥናት (SAS 1000)",
    shortDesc:
      "Scientific subsurface aquifer delineation using Swedish ABEM Terrameter SAS 1000 resistivity systems, Schlumberger VES arrays, and stratigraphical lithology modeling.",
    shortDescAm:
      "በABEM Terrameter SAS 1000 ቴክኖሎጂ ትክክለኛ የከርሰ-ምድር ውሃ ማመንጫ ንጣፎችን መለየት እና ሳይንሳዊ የጂኦሎጂ ካርታ ማዘጋጀት።",
    image: "/images/field-hydrogeology.jpg",
    tag: "ABEM SAS 1000 VES",
    features: [
      "Vertical Electrical Sounding (VES) resistivity logging",
      "Aquifer thickness & depth-to-water horizon calculation",
      "Structural faulting, dyke & fracture identification",
      "Comprehensive pre-drilling hydrogeological report",
    ],
    process: "4-point electrode arrays measuring apparent resistivity curves down to 500m depth.",
    clientOutcome: "Zero dry-hole risk, optimal wellsite selection, and precision drilling depth targets.",
  },
  {
    id: "deep-borehole-drilling",
    number: "02",
    title: "Deep & Shallow Borehole Drilling",
    titleAm: "ጥልቅ እና ጥልቀት አልባ የውሃ ጉድጓድ ቁፋሮ (ሮተሪ እና DTH)",
    shortDesc:
      "Engineered heavy mud rotary and down-the-hole (DTH) air percussion drilling up to 750 meters across intricate Ethiopian basalt, ignimbrite, and volcanic ash horizons.",
    shortDescAm:
      "በተወሳሰቡ የእሳተ ገሞራ፣ የባዝልት እና የአፈር ገፅታዎች እስከ 750 ሜትር ጥልቀት የሚደርስ ምህንድስናዊ የውሃ ጉድጓድ ቁፋሮ።",
    image: "/images/hero-rig.jpg",
    tag: "750m Depth / 800 kN Pull-up",
    features: [
      "Dual-capability PRD heavy drilling rig (Mud Rotary & Air DTH)",
      "Large-diameter bores from 8” up to 24” surface conductor",
      "Real-time penetration rate monitoring & 2m lithological sampling",
      "24/7 continuous two-shift day/night rig operations",
    ],
    process: "Heavyweight drill collars and tungsten carbide bits driven by 80-tonne mast pull-up.",
    clientOutcome: "Rapid, plumb, vertical borehole execution delivered safely ahead of project schedule.",
  },
  {
    id: "casing-screen-grouting",
    number: "03",
    title: "Borehole Casing, Screen & Sanitary Grouting",
    titleAm: "የኬሲንግ ዝርጋታ፣ ስክሪን እና የቤንቶናይት ማሸጊያ ግንባታ",
    shortDesc:
      "Precision casing string engineering using heavy-gauge API 5L Grade B steel or high-collapse uPVC, calibrated quartz gravel envelopes, and impermeable sanitary cement seals.",
    shortDescAm:
      "የብረትና የuPVC ኬሲንግ ዝርጋታ፣ የተጣራ የጠጠር ማጣሪያ ድልድል እና የውሃ ብክለትን የሚከላከል የቤንቶናይት/ኮንክሪት ማሸጊያ ግንባታ።",
    image: "/images/borehole-design.jpg",
    tag: "API 5L Grade B / Sanitary Seal",
    features: [
      "Custom machine-slotted continuous screens matched to aquifer grain size",
      "Uniform round silica gravel pack envelope tremie-piped in annulus",
      "Impermeable bentonite-cement grout sealing upper 30m–50m aquifer protection",
      "Elevated C25 reinforced concrete wellhead pad with lockable sanitary cap",
    ],
    process: "Stratigraphy-driven casing schedule isolating brackish horizons and tapping sweet aquifers.",
    clientOutcome: "Zero sediment ingress, 30+ year structural lifespan, and absolute surface contamination protection.",
  },
  {
    id: "well-development-pumping-test",
    number: "04",
    title: "Multi-Stage Well Development & Pumping Tests",
    titleAm: "የተሟላ የጉድጓድ ማጎልበት እና የውሃ መሳብ ሙከራ (72 ሰዓት)",
    shortDesc:
      "Rigorous 5-step well development combining STPP chemical dispersing, high-velocity air jetting, followed by step-drawdown and 72-hour constant rate certified pumping tests.",
    shortDescAm:
      "የኬሚካልና የአየር ግፊት ማጎልበት ስራ፣ እንዲሁም ትክክለኛ የጉድጓድ የማመንጨት አቅምን (Safe Yield) የሚያረጋግጥ የ72 ሰዓት ተከታታይ የውሃ ምርት ሙከራ።",
    image: "/images/compressor-pump.jpg",
    tag: "1,350 CFM Air / 72-Hr Constant Rate",
    features: [
      "High-pressure 450 PSI compressor air surging & reverse circulation flushing",
      "Sodium Tri-polyphosphate (STPP) clay cake chemical dispersal soak",
      "Multi-step discharge test establishing well efficiency & specific capacity",
      "72-hour uninterrupted constant rate test with full recovery tracking",
    ],
    process: "Discharge measured via calibrated 90° V-notch weir with digital transducer level logging.",
    clientOutcome: "Certified sustainable yield (L/s), proven aquifer transmissivity, and crystal-clear turbidity.",
  },
  {
    id: "camera-inspection-rehabilitation",
    number: "05",
    title: "Borehole Camera Inspection (500m) & Rehabilitation",
    titleAm: "የ500 ሜትር ካሜራ ምርመራ እና የጉድጓድ እድሳት",
    shortDesc:
      "Deep dual-view downhole CCTV video logging to verify casing integrity and screen conditions, paired with high-capacity descaling, re-perforation, and yield recovery.",
    shortDescAm:
      "በ500 ሜትር ባለቀለም ካሜራ የጉድጓድ ውስጥ ሁኔታን በቪዲዮ መመልከት እና የተደፈኑ ወይም ምርታማነታቸው የቀነሰ ጉድጓዶችን ወደ ቀደመ አቅማቸው መመለስ።",
    image: "/images/borehole-design.jpg",
    tag: "500m Color CCTV / Yield Recovery",
    features: [
      "360° dual-angle downhole camera with calibrated digital depth telemetry",
      "Screen encrustation, bio-fouling, and damaged slot diagnostics",
      "High-pressure air jet surging (25–30 bar) and sediment dredging",
      "Submersible pump extraction, mechanical overhaul, and re-installation",
    ],
    process: "Live color inspection recording followed by targeted mechanical and chemical descaling.",
    clientOutcome: "Restoration of up to 90% lost borehole discharge without the cost of redrilling.",
  },
  {
    id: "solar-submersible-integration",
    number: "06",
    title: "Solar & Submersible Pump System Integration",
    titleAm: "የሶላር እና የኤሌክትሮ-ሜካኒካል ፓምፕ ሲስተም ዝርጋታ",
    shortDesc:
      "Complete electromechanical integration: multi-stage stainless steel submersible pumps, heavy-duty solar PV arrays with MPPT inverters, and automatic pressure booster stations.",
    shortDescAm:
      "ዘመናዊ የውሃ መሳቢያ ፓምፖች፣ የሶላር ሀይል ማመንጫ እና አውቶማቲክ የቁጥጥር ስርዓት ዝርጋታ።",
    image: "/images/compressor-pump.jpg",
    tag: "Renewable Solar & High-Head Pumps",
    features: [
      "Corrosion-resistant stainless steel multi-stage borehole pumps",
      "Solar PV array sizing with MPPT variable speed frequency drives (VFD)",
      "Dual power automatic changeover (Solar / Grid / Diesel Generator)",
      "Overload, dry-run protection, surge arrestors, and automated tank sensors",
    ],
    process: "Total dynamic head (TDH) hydraulic sizing matched to daily water volume demands.",
    clientOutcome: "Zero grid dependency, low operating expenditure, and continuous uninterrupted water delivery.",
  },
];

export const TWWD_SERVICES = TWWD_CORE_SERVICES;

export const TWWD_EQUIPMENT: EquipmentItem[] = [
  {
    id: "eq-1",
    name: "PRD Indian DTH / Mud Rotary Rig",
    category: "drilling-air",
    categoryLabel: "Drilling & Air",
    image: "/images/hero-rig.jpg",
    tag: "750m Depth / 800 kN Pull-up",
    ratingBadge: "MAN Engine • 2024 Model",
    specs: [
      "Depth Capacity: Up to 750 meters",
      "Diameter Range: 6” through 24”",
      "Engine: Heavy-Duty MAN Diesel Engine",
      "Pull-up Capacity: 800 kN (80 Tonnes)",
      "Manufacture Year: 2024 Model",
    ],
    description:
      "Flagship Indian PRD multi-method rig capable of rapid conversion between high-volume direct rotary mud circulation and deep DTH air percussion drilling across basalt and ignimbrite aquifers.",
    fieldApplication:
      "Primary ultra-deep production borehole excavation across fractured basalt, volcanic ignimbrite, and interbedded paleosols.",
  },
  {
    id: "eq-2",
    name: "8x10 High-Capacity Mud Pump",
    category: "drilling-air",
    categoryLabel: "Drilling & Air",
    image: "/images/hero-rig.jpg",
    tag: "2,500 L/min @ 60 Bar",
    ratingBadge: "Duplex/Triplex Heavy Duty",
    specs: [
      "Flow Output: Up to 2,500 Liters / Minute",
      "Maximum Pressure: 60 Bar working pressure",
      "Type: Double-acting duplex/triplex piston pump",
      "Application: Heavy cuttings lifting & borehole stability",
    ],
    description:
      "Heavy industrial mud circulation pump providing continuous high-volume laminar fluid flow for hole cleaning, bentonite wall cake building, and cuttings removal in deep large-diameter bores.",
    fieldApplication:
      "Circulates bentonite mud downhole to cool bits, stabilize uncased borehole walls against collapsing, and lift heavy rock cuttings.",
  },
  {
    id: "eq-3",
    name: "Atlas Copco XRV 650 Air Compressor",
    category: "drilling-air",
    categoryLabel: "Drilling & Air",
    image: "/images/compressor-pump.jpg",
    tag: "1,350 CFM / 450 PSI",
    ratingBadge: "Two-Stage Oil-Injected Screw",
    specs: [
      "Air Delivery: 1,350 CFM (38.2 m³/min)",
      "Discharge Pressure: 450 PSI (31 Bar)",
      "Type: Two-stage oil-injected rotary screw",
      "Application: Deep DTH hammer & high-velocity air-lift",
    ],
    description:
      "High-pressure Atlas Copco screw compressor delivering massive air velocity required for deep DTH percussion hammers, well development surging, and rapid borehole flushing.",
    fieldApplication:
      "Drives deep pneumatic hammers in hard igneous basalt and powers continuous air-surging during stepped well development.",
  },
  {
    id: "eq-4",
    name: "PRAKASH Submersible Test Pumps (2 Units)",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    image: "/images/compressor-pump.jpg",
    tag: "120 m³/hr @ 150m Head",
    ratingBadge: "80 kW (107 HP) • Stainless",
    specs: [
      "Quantity: 2 Identical Production Units",
      "Discharge Rate: Up to 120 m³/hr",
      "Pumping Head: 150 meters",
      "Motor Power: 80 kW (107 HP)",
      "Thermal Rating: Up to 100°C Geothermal Fluid",
    ],
    description:
      "Heavy-duty stainless multistage test pumps equipped to handle corrosive and high-temperature geothermal aquifers during 72-hour continuous pumping test protocols.",
    fieldApplication:
      "Step-drawdown and 72-hour constant rate aquifer tests in high-yield industrial, municipal, and thermal groundwater reservoirs.",
  },
  {
    id: "eq-5",
    name: "ZL250QJ180-150 Submersible Test Pumps (2 Units)",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    image: "/images/compressor-pump.jpg",
    tag: "80 m³/hr @ 150m Head",
    ratingBadge: "65 kW (87 HP) • High-Temp",
    specs: [
      "Quantity: 2 Identical Production Units",
      "Discharge Rate: 80 m³/hr",
      "Pumping Head: 150 meters",
      "Motor Power: 65 kW (87 HP)",
      "Thermal Rating: Up to 100°C High Temperature",
    ],
    description:
      "Deep-well submersible pumping assemblies dedicated to step-drawdown, constant-rate, and recovery aquifer testing in municipal and industrial production boreholes.",
    fieldApplication:
      "Precise hydraulic drawdown testing and safe sustainable yield determination across residential and commercial boreholes.",
  },
  {
    id: "eq-6",
    name: "Cummins NTAA855-G7 Diesel Generator",
    category: "heavy-logistics",
    categoryLabel: "Heavy Logistics",
    image: "/images/hero-rig.jpg",
    tag: "240 kW Prime Power",
    ratingBadge: "380V/400V 3-Phase • 300 kVA",
    specs: [
      "Prime Output: 240 kW / 300 kVA",
      "Engine: Cummins Turbocharged NTAA855-G7",
      "Voltage: 380V / 400V 3-Phase 50Hz",
      "Continuous Duty: 24/7 field power for pumps and rig lighting",
    ],
    description:
      "Rugged skid-mounted prime power station supplying dependable 3-phase electricity for round-the-clock two-shift drilling operations, night floodlighting, and heavy pump testing.",
    fieldApplication:
      "Provides independent, continuous electricity for high-power submersible test pumps and 24/7 rotating night shift site operations.",
  },
  {
    id: "eq-7",
    name: "SAS 1000 Well Geophysical Logging System",
    category: "geophysics-inspection",
    categoryLabel: "Geophysics & Inspection",
    image: "/images/field-hydrogeology.jpg",
    tag: "Resistivity, SP & Natural Gamma",
    ratingBadge: "ABEM Swedish Digital Precision",
    specs: [
      "System: ABEM Terrameter SAS 1000 Digital",
      "Modes: Apparent Resistivity, SP, Natural Gamma",
      "Resolution: Multi-channel microvolt precision",
      "Capabilities: Lithological boundary & aquifer delineation",
    ],
    description:
      "Swedish-engineered digital geophysical logging system used for pre-drilling VES surveys and downhole electric/gamma logging to precisely position casing screens opposite water-bearing zones.",
    fieldApplication:
      "Pinpoints exact freshwater fracture horizons, differentiates porous scoria from impermeable clay, and validates screen slot schedules.",
  },
  {
    id: "eq-8",
    name: "Color Borehole Video Camera",
    category: "geophysics-inspection",
    categoryLabel: "Geophysics & Inspection",
    image: "/images/borehole-design.jpg",
    tag: "500m Depth / Live Dual-View",
    ratingBadge: "HD 360° Optical Dual-View",
    specs: [
      "Depth Rating: 500 Meters Calibrated Cable",
      "Optics: High-Definition 360° Dual-View (Down & Side)",
      "Lighting: High-intensity LED ring",
      "Telemetry: Live on-screen depth meter & video recording",
    ],
    description:
      "Deep borehole visual inspection camera for post-drilling casing integrity verification, screen slot checking, lithology wall viewing, and well rehabilitation diagnostics.",
    fieldApplication:
      "Verifies slotted screen position, inspects casing verticality and welds, and diagnoses mineral encrustation inside old boreholes.",
  },
  {
    id: "eq-9",
    name: "Mud Engineering, pH/EC & 450m Deep Meter Kits",
    category: "geophysics-inspection",
    categoryLabel: "Geophysics & Inspection",
    image: "/images/field-hydrogeology.jpg",
    tag: "Real-Time Mud & Water Quality",
    ratingBadge: "API RP 13B Standard Compliant",
    specs: [
      "Water Level Indicator: 450m Sounder with audio-visual signal",
      "Mud Control: Marsh Funnel Viscometer & Mud Balance",
      "Water Parameters: Digital EC, pH, TDS, temperature meters",
      "Standard: API RP 13B drilling fluid testing guidelines",
    ],
    description:
      "Comprehensive field chemical and physical testing instrument suite for continuous monitoring of drilling mud viscosity/density and aquifer water quality parameters.",
    fieldApplication:
      "Real-time monitoring of bentonite drilling fluid weight/viscosity to prevent borehole collapse, plus static and pumping water level telemetry.",
  },
  {
    id: "eq-10",
    name: "Steel V-Notch Weir & 400m Sample Boxes",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    image: "/images/borehole-design.jpg",
    tag: ">150 L/s Weir / Lithology Boxes",
    ratingBadge: "ISO Flow Calibrated 90°",
    specs: [
      "Flow Capacity: Calibrated 90° V-notch weir >150 L/s",
      "Baffle System: Internal wave suppression baffles",
      "Sample Storage: Compartmentalized 400m lithological boxes",
      "Protocol: 2-meter interval cutting preservation",
    ],
    description:
      "Precision flow measurement weir tank for accurate step and constant-rate discharge testing, paired with standardized drill cuttings archive trays for geological logging.",
    fieldApplication:
      "Accurate continuous hydraulic discharge logging (L/s) during pumping tests, and physical 2m stratigraphic sample archiving.",
  },
  {
    id: "eq-11",
    name: "Drilling Bits (22”–8”) & Drill Collars",
    category: "drilling-air",
    categoryLabel: "Drilling & Air",
    image: "/images/hero-rig.jpg",
    tag: "15 Bit Units / 8” & 6” Collars",
    ratingBadge: "Tungsten Carbide TCI & DTH",
    specs: [
      "Bit Inventory: 15 Units ranging 8” to 22” diameter",
      "Bit Types: Tungsten carbide insert (TCI) tricone & DTH button bits",
      "Drill Collars: Heavyweight 8” and 6” API connections",
      "Application: Weight-on-bit stabilization & vertical plumbness",
    ],
    description:
      "Complete inventory of high-grade rock roller tricone bits and DTH percussion bits designed for hard volcanic basalt, paired with heavy drill collars for straight borehole trajectory.",
    fieldApplication:
      "Provides continuous penetration across tough igneous basalt sheets while heavy collars maintain rigorous vertical borehole alignment.",
  },
  {
    id: "eq-12",
    name: "Sino Crane Truck (15 Ton) & Support Truck (16 m³)",
    category: "heavy-logistics",
    categoryLabel: "Heavy Logistics",
    image: "/images/hero-rig.jpg",
    tag: "15 Ton Boom / 16 m³ Cargo",
    ratingBadge: "6x4 Heavy-Duty Carrier",
    specs: [
      "Crane Capacity: 15-Ton hydraulic telescoping boom",
      "Support Bed: 16 m³ heavy cargo flatbed",
      "Chassis: Heavy-duty 6x4 off-road carrier",
      "Function: Casing pipe handling, pump deployment, tool transport",
    ],
    description:
      "Heavy logistical support truck equipped with an integrated 15-ton telescoping hydraulic crane for safely handling heavy API casing strings, drill pipes, and test pump installations.",
    fieldApplication:
      "Safe mechanical hoisting and lowering of 16-inch API steel casing strings, high-capacity test pump assemblies, and heavy drill stems.",
  },
  {
    id: "eq-13",
    name: "Water Trucks (4 x 25,000 L) & 4WD Field Pickup",
    category: "heavy-logistics",
    categoryLabel: "Heavy Logistics",
    image: "/images/hero-rig.jpg",
    tag: "100,000 L Total Water Logistics",
    ratingBadge: "Fleet of 4 Heavy Tankers",
    specs: [
      "Water Tankers: 4 Units x 25,000 Liters (100,000 L fleet capacity)",
      "Pumping: High-volume self-priming auxiliary transfer pumps",
      "Field Vehicle: 4WD Toyota Land Cruiser / Hilux support pickup",
      "Deployment: Continuous drilling mud preparation and site supply",
    ],
    description:
      "Dedicated high-capacity water hauling fleet ensuring uninterrupted supply for continuous mud rotary drilling, bentonite hydration, and rapid crew transit across remote Ethiopian terrains.",
    fieldApplication:
      "Maintains uninterrupted water circulation for rotary mud drilling and bentonite hydration even in arid, remote highland terrain.",
  },
];

export const TWWD_PROJECTS: ProjectItem[] = [
  {
    id: "birhan-goah-real-estate",
    title: "Birhan Goah Real Estate Deep Production Borehole",
    depth: "500 Meters",
    depthValue: 500,
    location: "Addis Ababa Periphery / Highland Escarpment",
    client: "Birhan Goah Real Estate",
    category: "ultra-deep",
    geology: "Dense basaltic lava sheets, fractured ignimbrite & deep confined aquifer",
    description:
      "Our deepest executed production well to date. Engineered through massive tertiary basalt layers using mud rotary and DTH percussion to 500m depth. Completed with high-grade API casing, calibrated gravel packing, and a continuous 72-hour pumping test achieving 100% final client acceptance.",
    badge: "500m Deepest Executed Well",
    highlight: true,
    completionDate: "November 2026",
    acceptanceRate: "100% Final Acceptance",
  },
  {
    id: "tofik-mosque-filwuha",
    title: "Tofik Mosque Filwuha Deep Geothermal Well",
    depth: "450 Meters",
    depthValue: 450,
    location: "Filwuha / Kazanchis, Addis Ababa",
    client: "Tofik Mosque Trustees & Community",
    category: "ultra-deep",
    geology: "Thermal fault zone, fractured ignimbrite & hot basalt strata",
    description:
      "Ultra-deep hydrogeological engineering through complex geothermal aquifers. Successfully designed and constructed using heavy API casing and temperature-rated stainless screens for continuous community ablution.",
    badge: "450m Geothermal / Ultra-Deep",
    highlight: true,
    completionDate: "2025",
    acceptanceRate: "100% Final Acceptance",
  },
  {
    id: "sheger-hamla-19",
    title: "Sheger City / Hamla-19 Production Borehole",
    depth: "420 Meters",
    depthValue: 420,
    location: "Sheger City / Hamla-19, Addis Ababa Periphery",
    client: "Sheger Municipal Water Supply Office",
    category: "ultra-deep",
    geology: "Deep volcanic basalt with interbedded paleosol formations",
    description:
      "Drilled to provide municipal water security for expanding urban sectors. Conducted 72-hour continuous pumping tests demonstrating exceptional sustainable yield with rapid aquifer recovery.",
    badge: "420m Municipal Production",
    highlight: true,
    completionDate: "2025",
    acceptanceRate: "100% Final Acceptance",
  },
  {
    id: "ethiopian-airlines-hq",
    title: "Ethiopian Airlines Group HQ Infrastructure Well",
    depth: "360 Meters",
    depthValue: 360,
    location: "Bole International Airport Area, Addis Ababa",
    client: "Ethiopian Airlines Group",
    category: "commercial",
    geology: "Consolidated scoria, basaltic lava flows & volcanic tuff",
    description:
      "Strategic water security borehole drilled inside a high-security aviation headquarters perimeter. Completed with zero airfield interference and pristine chemical water parameters.",
    badge: "360m Aviation Security",
    highlight: true,
    completionDate: "2025",
    acceptanceRate: "100% Final Acceptance",
  },
  {
    id: "burayu-wells-1",
    title: "Burayu Municipal Industrial Well #1",
    depth: "350 Meters",
    depthValue: 350,
    location: "Burayu Industrial Zone, Oromia",
    client: "Burayu Water Works & Industrial Board",
    category: "ultra-deep",
    geology: "Stratified fractured basalt and vesicular scoria aquifers",
    description:
      "First of twin deep production wells drilled concurrently using 24/7 two-shift operations to deliver high-capacity industrial discharge for major manufacturing parks.",
    badge: "350m Industrial Well",
    highlight: false,
  },
  {
    id: "burayu-wells-2",
    title: "Burayu Municipal Industrial Well #2",
    depth: "350 Meters",
    depthValue: 350,
    location: "Burayu Industrial Zone, Oromia",
    client: "Burayu Water Works & Industrial Board",
    category: "ultra-deep",
    geology: "Deep fractured basalt, vesicular scoria and volcanic breccia",
    description:
      "Second industrial production well drilled in parallel to secure high-volume continuous water for food processing and light assembly plants.",
    badge: "350m Industrial Well",
    highlight: false,
  },
  {
    id: "sululta-sampolo",
    title: "Sululta / Sampolo Food Complex Industrial Well",
    depth: "350 Meters",
    depthValue: 350,
    location: "Sululta, Oromia Highlands",
    client: "Sampolo Food & Agro-Industry Complex",
    category: "commercial",
    geology: "Highland basalt flows, pyroclastic tuff & fractured aquifers",
    description:
      "High-yield food-grade production borehole meeting rigorous microbiological and mineral standards for food processing and bottling operations.",
    badge: "350m Agro-Industrial",
    highlight: false,
  },
  {
    id: "kebena-deep-well",
    title: "Kebena Deep Production Well",
    depth: "350 Meters",
    depthValue: 350,
    location: "Kebena River Basin, Addis Ababa",
    client: "ASER Construction / Municipal Water Board",
    category: "ultra-deep",
    geology: "Riverine volcanic alluvium underlain by dense columnar basalt",
    description:
      "Deep urban well developed with advanced gravel packing and multi-tier screen assemblies to isolate high-transmissivity freshwater zones.",
    badge: "350m River Basin",
  },
  {
    id: "lentebur-hulegeb",
    title: "Lentebur Hulegeb Business PLC Deep Well",
    depth: "350 Meters",
    depthValue: 350,
    location: "Addis Ababa Industrial Corridor",
    client: "Lentebur Hulegeb Business PLC",
    category: "commercial",
    geology: "Weathered ignimbrite, basalt & fractured volcanic rock",
    description:
      "Commercial deep borehole providing reliable autonomous water security for extensive manufacturing and logistics facilities.",
    badge: "350m Commercial",
  },
  {
    id: "pretoria-real-estate",
    title: "Pretoria Real Estate Residential Well",
    depth: "330 Meters",
    depthValue: 330,
    location: "Bole Sub-City, Addis Ababa",
    client: "Pretoria Real Estate PLC",
    category: "real-estate",
    geology: "Dense basaltic bedrock with high-yield joint fractures",
    description:
      "Dedicated deep borehole engineered for a luxury multi-family gated community, featuring automatic pump control and C25 sanitary concrete wellhead protection.",
    badge: "330m Real Estate",
  },
  {
    id: "tropical-real-estate",
    title: "Tropical Real Estate Development Well",
    depth: "330 Meters",
    depthValue: 330,
    location: "Yeka Sub-City, Addis Ababa",
    client: "Tropical Real Estate Development",
    category: "real-estate",
    geology: "Fractured tuff and vesicular basalt aquifer formations",
    description:
      "High-volume groundwater system supplying over 400 residential apartment units, completed with a 72-hour certified yield test.",
    badge: "330m Residential",
  },
  {
    id: "usman-mosque",
    title: "Usman Mosque Community Deep Borehole",
    depth: "330 Meters",
    depthValue: 330,
    location: "Kolfe Keranio Sub-City, Addis Ababa",
    client: "Usman Mosque Committee",
    category: "religious",
    geology: "Intercalated volcanic tuff, scoria & fractured basalt",
    description:
      "Deep religious institution borehole developed with high-velocity air-jetting to ensure sediment-free water for community prayer facilities.",
    badge: "330m Religious",
  },
  {
    id: "gihon-hotel",
    title: "Gihon Hotel Heritage Campus Water Well",
    depth: "300 Meters",
    depthValue: 300,
    location: "Kirkos / Central Addis Ababa",
    client: "Gihon Hotel Enterprise",
    category: "commercial",
    geology: "Central Addis volcanic formation, basalt & ignimbrite",
    description:
      "Historic hospitality infrastructure well drilled with low-vibration DTH techniques to safeguard surrounding heritage structures while securing 24/7 hotel operations.",
    badge: "300m Hospitality",
  },
  {
    id: "aliye-mosque",
    title: "Aliye Mosque Deep Community Well",
    depth: "300 Meters",
    depthValue: 300,
    location: "Nifas Silk Lafto, Addis Ababa",
    client: "Aliye Mosque Trustees",
    category: "religious",
    geology: "Volcanic ash beds, fractured basalt & gravel aquifers",
    description:
      "High-yield clean water well drilled to support extensive ablution facilities and surrounding public neighborhood water stations.",
    badge: "300m Community",
  },
  {
    id: "solomon-simachew-apartment",
    title: "Solomon Simachew Luxury Apartment Well",
    depth: "300 Meters",
    depthValue: 300,
    location: "Bole Sub-City, Addis Ababa",
    client: "Solomon Simachew Investments",
    category: "real-estate",
    geology: "Dense basalt with localized fracture zone water strikes",
    description:
      "Deep borehole integrated into high-rise residential booster pump systems, eliminating municipal water shortages for multi-story residential towers.",
    badge: "300m Apartment",
  },
  {
    id: "sampolo-phase-2",
    title: "Sampolo Agro-Industrial Auxiliary Well",
    depth: "300 Meters",
    depthValue: 300,
    location: "Sululta, Oromia",
    client: "Sampolo Food Complex",
    category: "commercial",
    geology: "Highland pyroclastics and volcanic fractured aquifers",
    description:
      "Secondary continuous production well drilled to provide 100% operational redundancy for food and beverage packaging lines.",
    badge: "300m Agro-Industrial",
  },
  {
    id: "elegant-real-estate",
    title: "Elegant Real Estate PLC Residential Well",
    depth: "250 Meters",
    depthValue: 250,
    location: "CMC Corridor, Addis Ababa",
    client: "Elegant Real Estate PLC",
    category: "real-estate",
    geology: "Fractured ignimbrite and porous scoriaceous horizons",
    description:
      "Modern residential estate borehole engineered with precision slot screens and sanitary cement grouting to protect groundwater against urban contamination.",
    badge: "250m Real Estate",
  },
  {
    id: "al-imran-mosque-cmc",
    title: "Al Imran Mosque CMC Deep Water Well",
    depth: "255 Meters",
    depthValue: 255,
    location: "CMC Residential Zone, Addis Ababa",
    client: "Al Imran Mosque Committee",
    category: "religious",
    geology: "Volcanic strata with alternating basalt and pyroclastic beds",
    description:
      "Precision borehole drilled and developed in a dense urban neighborhood with zero noise disruption during night shifts, yielding clear, high-potability water.",
    badge: "255m Religious",
  },
  {
    id: "rasa-guba-trading",
    title: "Rasa Guba Trading PLC Commercial Facility",
    depth: "250 Meters",
    depthValue: 250,
    location: "Akaki Kality Industrial Zone",
    client: "Rasa Guba Trading PLC",
    category: "commercial",
    geology: "Weathered basaltic rock and layered alluvium",
    description:
      "Industrial water borehole designed for large-scale logistics operations, washing bays, and commercial facilities.",
    badge: "250m Commercial",
  },
  {
    id: "huda-engineering-real-estate",
    title: "Huda Engineering Real Estate Project Well",
    depth: "220 Meters",
    depthValue: 220,
    location: "Ayat Zone, Addis Ababa",
    client: "Huda Engineering & Real Estate PLC",
    category: "real-estate",
    geology: "Fractured tertiary basalt with good permeability",
    description:
      "Construction and residential water supply well commissioned ahead of schedule to expedite structural concrete construction and tenant handover.",
    badge: "220m Real Estate",
  },
  {
    id: "bole-commercial-center",
    title: "Bole Commercial Center Deep Well",
    depth: "210 Meters",
    depthValue: 210,
    location: "Bole Atlas, Addis Ababa",
    client: "Private Commercial Development",
    category: "commercial",
    geology: "Upper basalt sheet underlain by volcanic tuff",
    description:
      "Autonomous commercial borehole ensuring steady HVAC cooling and sanitary water supply for high-traffic office complexes.",
    badge: "210m Commercial",
  },
  {
    id: "akaki-logistics-well",
    title: "Akaki Kality Logistics Center Well",
    depth: "200 Meters",
    depthValue: 200,
    location: "Kality Industrial Area, Addis Ababa",
    client: "Freight & Logistics Enterprise",
    category: "commercial",
    geology: "Alluvial gravels over dense basalt bedrock",
    description:
      "High-discharge well supplying washing bays, fleet sanitization, and administrative staff facilities.",
    badge: "200m Logistics",
  },
  {
    id: "legetafo-residential-well",
    title: "Legetafo Villa Community Well",
    depth: "190 Meters",
    depthValue: 190,
    location: "Legetafo Oromia Special Zone",
    client: "Community Homeowners Association",
    category: "real-estate",
    geology: "Layered volcanic ash, scoria and fractured ignimbrite",
    description:
      "Community groundwater borehole integrated with elevated 50m³ storage reservoir and automated submersible pumping unit.",
    badge: "190m Community",
  },
  {
    id: "sebeta-agro-well",
    title: "Sebeta Agro-Processing Borehole",
    depth: "180 Meters",
    depthValue: 180,
    location: "Sebeta Industrial Strip, Oromia",
    client: "Agricultural Export Enterprise",
    category: "commercial",
    geology: "Porous scoriaceous volcanic horizon",
    description:
      "Potable water supply engineered for fresh produce processing and cold storage washing protocols.",
    badge: "180m Agro-Processing",
  },
  {
    id: "furi-mosque",
    title: "Furi Mosque Community Water Well",
    depth: "150 Meters",
    depthValue: 150,
    location: "Furi Foothills, Oromia / Addis Boundary",
    client: "Furi Community Elders & Mosque Council",
    category: "religious",
    geology: "Foothill basalt flows with shallow alluvial gravels",
    description:
      "Targeted shallow-to-medium depth production borehole delivering rapid, cost-effective potable groundwater for community ablution and nearby schools.",
    badge: "150m Community",
  },
  {
    id: "gelan-warehouse-borehole",
    title: "Gelan Industrial Warehouse Well",
    depth: "140 Meters",
    depthValue: 140,
    location: "Gelan Town, Oromia",
    client: "Industrial Park Logistics Facility",
    category: "commercial",
    geology: "Basalt flows with jointed groundwater bearing fractures",
    description:
      "Emergency fire hydrant supply and commercial facility borehole commissioned with complete sanitary wellhead apron.",
    badge: "140m Commercial",
  },
];

export const TWWD_CLIENT_PARTNERS: ClientPartner[] = [
  {
    id: "ethiopian-airlines",
    name: "Ethiopian Airlines Group",
    sector: "National Aviation Flag Carrier",
    tag: "Aviation Infrastructure",
    verifiedScope: "360m High-Security Borehole at Airline HQ Perimeter",
  },
  {
    id: "midroc",
    name: "MIDROC Geo Exploration Service PLC",
    sector: "Mining, Exploration & Geosciences",
    tag: "Exploratory Drilling",
    verifiedScope: "450m Filwuha Geothermal Well Stratigraphic Validation",
  },
  {
    id: "aser-construction",
    name: "ASER Construction PLC",
    sector: "Grade 1 Civil Engineering & Infrastructure",
    tag: "Civil Construction",
    verifiedScope: "Kebena & Upstream Sheger River Basin Production Wells",
  },
  {
    id: "mowe-aawsa",
    name: "Ministry of Water & Energy / AAWSA",
    sector: "Federal Ministry & Municipal Water Authority",
    tag: "Public Water Infrastructure",
    verifiedScope: "Multiple Municipal & Regional 500m+ Borehole Projects",
  },
  {
    id: "birhan-goah",
    name: "Birhan Goah Real Estate",
    sector: "Luxury Real Estate Development",
    tag: "500m Deep Production",
    verifiedScope: "500m Deep Production Borehole (Nov 2026, 100% Acceptance)",
  },
  {
    id: "sampolo-food",
    name: "Sampolo Food Complex",
    sector: "Agro-Processing & Food Manufacturing",
    tag: "Agro-Industrial",
    verifiedScope: "Twin 300m-350m Food-Grade High-Yield Production Boreholes",
  },
  {
    id: "gihon-hotel",
    name: "Gihon Hotel Enterprise",
    sector: "Historic Hospitality & Tourism",
    tag: "Hospitality Infrastructure",
    verifiedScope: "300m Low-Vibration Deep Borehole in Central Heritage Campus",
  },
  {
    id: "huda-engineering",
    name: "Huda Engineering & Real Estate",
    sector: "Urban Real Estate Development",
    tag: "Real Estate Development",
    verifiedScope: "220m Residential Water Security & Site Construction Borehole",
  },
];

export const TWWD_TESTIMONIALS: TestimonialItem[] = [
  {
    client: "MIDROC Geo Exploration Service PLC",
    role: "Senior Hydrogeology & Exploration Directorate",
    location: "Addis Ababa, Ethiopia",
    projectReference: "450m Filwuha Towfik Mosque Deep Well Project",
    quote:
      "Tikur Wuha Well Drilling demonstrated exemplary technical rigor and field precision during the 450-meter deep exploratory well at Filwuha Towfik Mosque. Their drilling crew handled intricate geothermal fractured basalt formations with high discipline, adhering strictly to stratigraphic logging standards, temperature monitoring, and safety protocols.",
    quoteAm:
      "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ በፊልውሃ ተውፊቅ መስጂድ 450 ሜትር ጥልቅ ጉድጓድ ላይ ላቅ ያለ የሙያ ብቃትና ተግሳጽ አሳይቷል። ሰራተኞቻቸው በተወሳሰቡ የሙቀት አማቂ የመሬት ንጣፎች ውስጥ በከፍተኛ ጥንቃቄ እና ጥራት ሰርተው አስረክበውናል።",
    projectHighlight: "450m Geothermal exploratory drilling & hydrogeological validation",
  },
  {
    client: "ASER Construction PLC",
    role: "Project Infrastructure Management",
    location: "Addis Ababa, Ethiopia",
    projectReference: "Kebena River & Upstream Sheger River Deep Well Projects",
    quote:
      "As a major civil construction contractor, we rely on partners who respect deadlines and operational continuity. Tikur Wuha's Grade One fleet and continuous 24/7 two-shift drilling enabled rapid completion of our Kebena and Upstream Sheger River deep production wells ahead of schedule with verified pumping yields.",
    quoteAm:
      "በከበና እና በሸገር ወንዝ ጥልቅ ጉድጓዶች ግንባታ ስራችን አስተማማኝ አጋር መሆናቸውን አስመስክረዋል። የደረጃ 1 ማሽኖቻቸው እና የሁለት ፈረቃ ተከታታይ ስራቸው የውሃ ፍላጎታችንን ከተያዘለት ጊዜ ቀድመው እንዲያሟሉ አስችሏቸዋል።",
    projectHighlight: "River basin deep production wells & certified 72-hour aquifer yield tests",
  },
];

export const TWWD_COMPANY_INFO = {
  name: "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC",
  amharicName: "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ",
  shortName: "TIKUR WUHA",
  badge: "Grade One Contractor",
  licenseNo: "WWDC/1/260",
  ministry: "Ministry of Water and Energy - Water Works Design & Control",
  address: "Addis Ababa, Bole Sub-City, Woreda 06, House No. New, Ethiopia",
  addressAm: "አዲስ አበባ፣ ቦሌ ክፍለ ከተማ፣ ወረዳ 06፣ የቤት ቁጥር አዲስ፣ ኢትዮጵያ",
  established: "July 2024",
  generalManager: "Mr. Abedela Ahmed Adem",
  deputyManager: "Mr. Esmael Oumer",
  projectsGeneralManager: "Mr. Mohammed Jemal",
  drillingSuperintendent: "Mr. Eskezia Bitew Alemu",
  staff: "30 Staff (14 Technical Specialists & Drilling Engineers)",
  completionRate: "100% On-Time Completion Rate",
  litigationStatus: "Zero Contract Non-Performance or Pending Litigation",
  maxRigCapacity: "750 Meters",
  deepestExecutedWell: "500 Meters (Birhan Goah Real Estate)",
  completedProductionWells: "25+ Completed Production Wells",
  phones: ["+251 98 283 8353", "+251 92 027 1858"],
  primaryPhone: "+251 98 283 8353",
  secondaryPhone: "+251 92 027 1858",
  whatsAppPhone: "+251 91 222 1993",
  whatsAppLink: "https://wa.me/251912221993",
  email: "esmaeloumer42@gmail.com",
  workingHours: "24/7 Two-Shift Field Operations | Office: Mon-Sat 8:30 AM - 5:30 PM",
  workingHoursAm: "የ24/7 የመስክ ቁፋሮ ስራ | ቢሮ፡ ከሰኞ - ቅዳሜ 2:30 - 11:30",
};

export const TWWD_VISION_MISSION_VALUES: VisionMissionValues = {
  vision: {
    title: "Corporate Vision",
    titleAm: "የድርጅቱ ራዕይ",
    statement:
      "To be East Africa's most technically disciplined and trusted Grade One groundwater engineering contractor, pioneering sustainable ultra-deep aquifer exploration, hydrogeological precision, and long-term water sovereignty.",
    statementAm:
      "በምስራቅ አፍሪካ ቀዳሚ፣ አስተማማኝ እና በሳይንሳዊ ምህንድስና የላቀ የደረጃ አንድ የከርሰ-ምድር ውሃ ቁፋሮ እና መሰረተ-ልማት ተቋራጭ መሆን።",
    points: [
      "Benchmark standard for 750m ultra-deep drilling in volcanic rock",
      "Pioneering digital SAS 1000 logging and zero dry-hole engineering",
      "Catalyzing water security for national infrastructure, industries & communities",
    ],
  },
  mission: {
    title: "Corporate Mission",
    titleAm: "የድርጅቱ ተልዕኮ",
    statement:
      "To engineer and construct world-class production water boreholes utilizing heavy-duty drilling technology, stringent international casing standards, and continuous 24/7 operational rigor, while safeguarding environmental aquifers for future generations.",
    statementAm:
      "ዘመናዊ የቁፋሮ ቴክኖሎጂን፣ ጥብቅ ዓለም አቀፍ የምህንድስና መመሪያዎችን እና የ24/7 ተከታታይ የስራ ትጋትን በማስተባበር ጥራት ያላቸው ጥልቅ የውሃ ጉድጓዶችን መገንባት።",
    points: [
      "Deliver 100% on-time project completion with certified pumping yields",
      "Deploy self-sufficient two-shift field camps across all Ethiopian terrains",
      "Ensure API/AWWA certified casing strings and sanitary annular grouting",
    ],
  },
  values: [
    {
      title: "Hydrogeological Rigor",
      titleAm: "ሳይንሳዊ ምህንድስናዊ ቁጥጥር",
      desc: "Every well is engineered based on empirical SAS 1000 resistivity, 2-meter lithology logging, and certified step-drawdown pumping test curves.",
      iconKey: "Compass",
    },
    {
      title: "24/7 Operational Continuity",
      titleAm: "የ24/7 ተከታታይ የስራ ትጋት",
      desc: "Rotating 12-hour day and night technical shifts ensure non-stop borehole advancement, mud conditioning, and accelerated project commissioning.",
      iconKey: "Clock",
    },
    {
      title: "Integrity & Contractual Trust",
      titleAm: "ታማኝነት እና ግልፅነት",
      desc: "Zero litigation record, transparent site-specific BOQs, and certified final handover with complete geophysical and chemical documentation.",
      iconKey: "ShieldCheck",
    },
    {
      title: "Aquifer Stewardship & HSE",
      titleAm: "የአካባቢ ጥበቃ እና ደህንነት",
      desc: "Strict zero-incident HSE protocols, impermeable bentonite-cement sanitary grouting to protect surface water, and food-grade development chemistries.",
      iconKey: "Droplets",
    },
  ],
};

export const TWWD_PILLARS: PillarItem[] = [
  {
    id: "two-shift-execution",
    title: "24/7 Two-Shift Execution",
    titleAm: "የ24/7 የሁለት ፈረቃ ስራ",
    subtitle: "Continuous Non-Stop Day & Night Advancement",
    desc: "Rotational 12-hour certified technical crews maintain uninterrupted drilling mud circulation, steady penetration, and borehole stability, cutting project timelines by up to 45%.",
    tag: "Time Efficiency",
    metric: "24/7 Active Rig Crews",
    bullets: [
      "12-hour rotating technical shifts with on-site accommodation camps",
      "Continuous mud conditioning to prevent borehole wall swelling",
      "Accelerated drilling progress safely delivered ahead of schedule",
    ],
  },
  {
    id: "modern-owned-fleet",
    title: "Modern 750m Owned Fleet",
    titleAm: "ዘመናዊ የ750 ሜትር የራስ ማሽኖች",
    subtitle: "Heavy-Duty Indian PRD Rig & Support Fleet",
    desc: "100% company-owned mechanical assets: Indian PRD multi-method rig (750m capacity, 800 kN mast pull-up), 1,350 CFM compressor, 100,000L water tankers, and 240 kW prime power.",
    tag: "Asset Independence",
    metric: "750m Rig Depth Rating",
    bullets: [
      "Heavy-duty MAN diesel engine with 80-tonne mast pull-up power",
      "Dedicated 100,000-liter water tanker fleet ensuring continuous mud supply",
      "Skid-mounted 240 kW Cummins generator for autonomous field power",
    ],
  },
  {
    id: "hydrogeological-rigor",
    title: "API / ISO / AWWA Rigor",
    titleAm: "ዓለም አቀፍ የምህንድስና ደረጃዎች",
    subtitle: "Swedish ABEM Geophysics & Stratigraphic Precision",
    desc: "Scientific wellsite delineation with ABEM Terrameter SAS 1000, 2-meter physical cutting preservation, API 5L Grade B steel casing, and 72-hour constant rate aquifer tests.",
    tag: "Engineering Standard",
    metric: "100% Specification Adherence",
    bullets: [
      "Schlumberger VES resistivity logging and fracture zone mapping",
      "API 5L Grade B steel casing and continuous slot machine screens",
      "72-hour uninterrupted constant rate pumping test protocols",
    ],
  },
  {
    id: "hse-sanitary-protection",
    title: "Zero-Incident HSE & Sanitary Protection",
    titleAm: "የአካባቢ ደህንነት እና የንፅህና ማሸጊያ",
    subtitle: "Impermeable Annular Grouting & Wellhead C25 Aprons",
    desc: "Zero lost-time injuries, strict personal protective equipment (PPE), bentonite-cement sanitary seals preventing urban surface water contamination, and lockable tamper-proof wellheads.",
    tag: "Environmental Safety",
    metric: "Zero Litigation / Zero Non-Performance",
    bullets: [
      "Impermeable bentonite-cement grout pumped in upper 30m–50m annular space",
      "Elevated C25 reinforced concrete wellhead pad with master padlock cap",
      "Zero environmental contamination and strict zero-harm safety record",
    ],
  },
];

export const TWWD_LEADERSHIP: LeadershipMember[] = [
  {
    id: "abedela-ahmed-adem",
    order: 1,
    name: "Mr. Abedela Ahmed Adem",
    initials: "AA",
    title: "General Manager",
    titleAm: "ዋና ሥራ አስኪያጅ",
    category: "Executive Leadership",
    badge: "Executive Leadership",
    credentials: [
      "Executive Strategic Governance",
      "Federal Regulatory Compliance (Ministry of Water and Energy)",
      "Corporate Financial & Institutional Strategy",
    ],
    bio: "Executive General Manager directing corporate governance, strategic capital mobilization, and high-level client partnerships with government directorates, international development funds, and premier private developers across Ethiopia.",
    experience: "Strategic executive leadership and business enterprise direction.",
  },
  {
    id: "esmael-oumer",
    order: 2,
    name: "Mr. Esmael Oumer",
    initials: "EO",
    title: "Deputy Manager",
    titleAm: "ምክትል ሥራ አስኪያጅ",
    category: "Operations & Finance",
    badge: "Operations & Finance",
    credentials: [
      "Corporate Operations & Procurement Command",
      "24/7 Multi-Rig Logistics & Fleet Deployment",
      "Commercial Contract & Customer Relations Administration",
    ],
    bio: "Operational executive overseeing day-to-day administrative governance, technical equipment logistics, financial contracts, spare part pipelines, and seamless 24/7 two-shift field support nationwide.",
    experience: "10+ years in operational administration and supply-chain logistics.",
  },
  {
    id: "mohammed-jemal",
    order: 3,
    name: "Mr. Mohammed Jemal",
    initials: "MJ",
    title: "Projects General Manager / Project Manager",
    titleAm: "የፕሮጀክቶች ዋና ሥራ አስኪያጅ / ፕሮጀክት ሥራ አስኪያጅ",
    category: "Field Engineering",
    badge: "Applied Geology & Projects Lead",
    credentials: [
      "20+ Years Professional Applied Geology & Drilling Project Management Experience",
      "B.Sc. Applied Geology — Mekelle University",
      "JICA Groundwater Management Certified",
      "ISS ArcGIS & Hydrogeological Spatial Modeling Certified",
      "Multilingual: Fluent in English, Amharic & Afaan Oromo",
      "Led 27 x 500m+ Deep Wells in Chifra, Shinile & AAWSA for Ministry of Water and Energy",
    ],
    bio: "Accomplished hydrogeologist and project manager with over two decades of technical field leadership. Led the execution of 27 ultra-deep wells exceeding 500m depth across Chifra, Shinile, and AAWSA for the Ethiopian Ministry of Water and Energy. Specializes in advanced downhole geophysics, SAS 1000 logging, stratigraphic cutting analysis, and 72-hour aquifer yield protocols.",
    languages: ["English", "Amharic", "Afaan Oromo"],
    experience: "20+ years of professional experience leading 500m+ ultra-deep borehole programs across Ethiopia.",
  },
  {
    id: "eskezia-bitew-alemu",
    order: 4,
    name: "Mr. Eskezia Bitew Alemu",
    initials: "EB",
    title: "Drilling Superintendent",
    titleAm: "የቁፋሮ ሱፐርኢንቴንደንት",
    category: "Drilling Operations",
    badge: "Master Drilling Specialist",
    credentials: [
      "FDRE TVET Water Well Drilling & Construction Level II",
      "Electromechanical & Certified Master Welder",
      "Grade 3 Professional Heavy Equipment License",
      "DRILLMEC (Italy) & JICA (Japan) Rig Systems Trained",
      "15+ Years as Chief Driller at World Vision Ethiopia, WWDE & AWWE",
    ],
    bio: "Veteran drilling superintendent with comprehensive electromechanical and rig operation mastery. Trained on DRILLMEC and JICA drilling assemblies, with over 15 years as Chief Driller at prestigious organizations including World Vision Ethiopia, Water Works Design & Supervision Enterprise (WWDE), and Amhara Water Works Enterprise (AWWE).",
    experience: "15+ years as Chief Driller & Superintendent across complex volcanic geology.",
  },
];

export const AI_QUICK_CHIPS = [
  { en: "What is your maximum drilling depth?", am: "ከፍተኛ የቁፋሮ ጥልቀታችሁ ስንት ነው?" },
  { en: "Tell me about Birhan Goah 500m well", am: "ስለ ብርሃን ጎህ 500 ሜትር ጉድጓድ ንገረኝ" },
  { en: "Tell me about Grade 1 certification", am: "ስለ ደረጃ አንድ ፈቃዳችሁ አብራራልኝ" },
  { en: "Who are your technical leadership specialists?", am: "የቴክኒክ አመራር ቡድናችሁ እነማን ናቸው?" },
  { en: "What are your core drilling services?", am: "ልዩ ልዩ አገልግሎቶቻችሁ ምንድናቸው?" },
  { en: "Request official drilling quote", am: "የቁፋሮ ዋጋ ጥያቄ ማቅረብ እፈልጋለሁ" },
];
