export interface ServiceItem {
  id: string;
  title: string;
  titleAm: string;
  shortDesc: string;
  shortDescAm: string;
  image: string;
  tag: string;
  features: string[];
}

export interface MetricItem {
  value: string;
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
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: "rigs" | "pumps-compressors" | "geophysics" | "fleet-support";
  categoryLabel: string;
  image: string;
  tag: string;
  specs: string[];
  description: string;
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

export const TWWD_METRICS: MetricItem[] = [
  {
    value: "750m",
    label: "Max Drilling Depth",
    labelAm: "ከፍተኛ የቁፋሮ ጥልቀት",
    subtext: "Heavy-duty rotary mud & air hammer DTH capability",
  },
  {
    value: "18+",
    label: "Completed Production Wells",
    labelAm: "የተጠናቀቁ ከፍተኛ ምርት ጉድጓዶች",
    subtext: "Industrial, aviation, residential & community deep wells",
  },
  {
    value: "24/7",
    label: "Two-Shift Operations",
    labelAm: "የ24/7 የሁለት ፈረቃ ስራ",
    subtext: "Non-stop field drilling teams & rapid deployment rigs",
  },
  {
    value: "Grade 1",
    label: "Certified Contractor",
    labelAm: "ደረጃ አንድ ፈቃድ ያለው",
    subtext: "Certificate No. WWDC/1/260 (Ministry of Water and Energy)",
  },
];

export const TWWD_SERVICES: ServiceItem[] = [
  {
    id: "deep-drilling",
    title: "Deep & Shallow Water Well Drilling",
    titleAm: "ጥልቅ እና ጥልቀት አልባ የውሃ ጉድጓድ ቁፋሮ",
    shortDesc:
      "Engineered rotary and down-the-hole (DTH) air percussion drilling up to 750 meters in complex volcanic, basalt, and sedimentary formations.",
    shortDescAm:
      "በተወሳሰቡ የእሳተ ገሞራ፣ የባዝልት እና የአፈር ገፅታዎች እስከ 750 ሜትር ጥልቀት የሚደርስ ምህንድስናዊ የውሃ ጉድጓድ ቁፋሮ።",
    image: "/images/hero-rig.jpg",
    tag: "Up to 750m",
    features: [
      "Heavy rotary mud circulation & DTH air percussion",
      "Large diameter industrial casing (up to 16” / 20”)",
      "Stratigraphic cutting log & real-time penetration rate monitoring",
      "Two-shift 24-hour non-stop drilling operations",
    ],
  },
  {
    id: "well-rehabilitation",
    title: "Water Well Rehabilitation & Descaling",
    titleAm: "የውሃ ጉድጓድ እድሳት እና ጽዳት",
    shortDesc:
      "Restoration of declining, clogged, or collapsed boreholes using high-capacity compressor air-surging, chemical screen descaling, and pump overhaul.",
    shortDescAm:
      "የምርታማነታቸው የቀነሰ ወይም የተደፈኑ የውሃ ጉድጓዶችን በከፍተኛ አየር ግፊት፣ በኬሚካል ጽዳት እና በስክሪን እድሳት ወደ ቀደመ አቅማቸው መመለስ።",
    image: "/images/compressor-pump.jpg",
    tag: "Yield Recovery",
    features: [
      "High-pressure compressor air-jetting & sediment flushing",
      "Mineral incrustation & bio-fouling removal",
      "Damaged casing & screen inspection and relining",
      "Pump extraction, inspection, and discharge restoration",
    ],
  },
  {
    id: "geophysical-logging",
    title: "Geophysical Logging (SAS 1000) & Pumping Tests",
    titleAm: "የጂኦፊዚክስ ምርመራ (SAS 1000) እና የውሃ መሳብ ሙከራ",
    shortDesc:
      "Scientific aquifer delineation using ABEM Terrameter SAS 1000 resistivity systems, followed by step-drawdown and 72-hour constant rate aquifer tests.",
    shortDescAm:
      "በABEM Terrameter SAS 1000 ቴክኖሎጂ ትክክለኛ የከርሰ-ምድር ውሃ ማመንጫ ንጣፎችን መለየት እና የ72 ሰዓት ተከታታይ የውሃ ምርት ሙከራ ማከናወን።",
    image: "/images/field-hydrogeology.jpg",
    tag: "ABEM SAS 1000",
    features: [
      "Vertical Electrical Sounding (VES) resistivity logging",
      "Aquifer transmissivity, storativity & safe yield calculation",
      "Step-drawdown, constant rate & recovery aquifer test",
      "Complete physical, chemical & bacteriological lab reporting",
    ],
  },
  {
    id: "borehole-construction",
    title: "Borehole Construction & Casing Design",
    titleAm: "የጉድጓድ ግንባታ እና የኬሲንግ ዲዛይን",
    shortDesc:
      "Precision engineering of steel/uPVC casing strings, calibrated gravel-pack placement, bentonite sanitary seals, and surface sanitary wellhead protection.",
    shortDescAm:
      "የብረትና የuPVC ኬሲንግ ዝርጋታ፣ የተጣራ የጠጠር ማጣሪያ ድልድል እና የውሃ ብክለትን የሚከላከል የቤንቶናይት/ኮንክሪት ማሸጊያ ግንባታ።",
    image: "/images/borehole-design.jpg",
    tag: "Structural Integrity",
    features: [
      "Custom slot-size screen design matched to aquifer grain size",
      "Graded silica gravel envelope placement",
      "Impermeable sanitary bentonite-cement annular grout",
      "Heavy reinforced concrete pad & tamper-proof wellhead lock",
    ],
  },
];

export const TWWD_EQUIPMENT: EquipmentItem[] = [
  {
    id: "eq-1",
    name: "PRD Indian DTH / Mud Rotary Rig",
    category: "rigs",
    categoryLabel: "Drilling Rig & Mud System",
    image: "/images/hero-rig.jpg",
    tag: "750m Depth / 800 kN Pull-up",
    specs: [
      "Depth Capacity: Up to 750 meters",
      "Diameter Range: 6” through 24”",
      "Engine: Heavy-Duty MAN Diesel Engine",
      "Pull-up Capacity: 800 kN (80 Tonnes)",
      "Manufacture Year: 2024 Model",
    ],
    description:
      "Flagship Indian PRD multi-method rig capable of rapid conversion between high-volume direct rotary mud circulation and deep DTH air percussion drilling across basalt and ignimbrite aquifers.",
  },
  {
    id: "eq-2",
    name: "8x10 High-Capacity Mud Pump",
    category: "rigs",
    categoryLabel: "Drilling Rig & Mud System",
    image: "/images/hero-rig.jpg",
    tag: "2,500 L/min @ 60 Bar",
    specs: [
      "Flow Output: Up to 2,500 Liters / Minute",
      "Maximum Pressure: 60 Bar working pressure",
      "Type: Double-acting duplex piston pump",
      "Application: Heavy cuttings lifting & borehole stability",
    ],
    description:
      "Heavy industrial mud circulation pump providing continuous high-volume laminar fluid flow for hole cleaning, bentonite wall cake building, and cuttings removal in deep large-diameter bores.",
  },
  {
    id: "eq-3",
    name: "Atlas Copco XRV 650 Air Compressor",
    category: "pumps-compressors",
    categoryLabel: "Air Compressors & Pumps",
    image: "/images/compressor-pump.jpg",
    tag: "1,350 CFM / 450 PSI",
    specs: [
      "Air Delivery: 1,350 CFM (38.2 m³/min)",
      "Discharge Pressure: 450 PSI (31 Bar)",
      "Type: Two-stage oil-injected rotary screw",
      "Application: Deep DTH hammer & high-velocity air-lift",
    ],
    description:
      "High-pressure Atlas Copco screw compressor delivering massive air velocity required for deep DTH percussion hammers, well development surging, and rapid borehole flushing.",
  },
  {
    id: "eq-4",
    name: "PRAKASH Submersible Test Pumps (2 Units)",
    category: "pumps-compressors",
    categoryLabel: "Air Compressors & Pumps",
    image: "/images/compressor-pump.jpg",
    tag: "120 m³/hr @ 150m Head",
    specs: [
      "Quantity: 2 Identical Production Units",
      "Discharge Rate: Up to 120 m³/hr",
      "Pumping Head: 150 meters",
      "Motor Power: 80 kW (107 HP)",
      "Thermal Rating: Up to 100°C Geothermal Fluid",
    ],
    description:
      "Heavy-duty stainless multistage test pumps equipped to handle corrosive and high-temperature geothermal aquifers during 72-hour continuous pumping test protocols.",
  },
  {
    id: "eq-5",
    name: "ZL250QJ180-150 Submersible Test Pumps (2 Units)",
    category: "pumps-compressors",
    categoryLabel: "Air Compressors & Pumps",
    image: "/images/compressor-pump.jpg",
    tag: "80 m³/hr @ 150m Head",
    specs: [
      "Quantity: 2 Identical Production Units",
      "Discharge Rate: 80 m³/hr",
      "Pumping Head: 150 meters",
      "Motor Power: 65 kW (87 HP)",
      "Thermal Rating: Up to 100°C High Temperature",
    ],
    description:
      "Deep-well submersible pumping assemblies dedicated to step-drawdown, constant-rate, and recovery aquifer testing in municipal and industrial production boreholes.",
  },
  {
    id: "eq-6",
    name: "Cummins NTAA855-G7 Diesel Generator",
    category: "fleet-support",
    categoryLabel: "Fleet & Support",
    image: "/images/hero-rig.jpg",
    tag: "240 kW Prime Power",
    specs: [
      "Prime Output: 240 kW / 300 kVA",
      "Engine: Cummins Turbocharged NTAA855-G7",
      "Voltage: 380V / 400V 3-Phase 50Hz",
      "Continuous Duty: 24/7 field power for pumps and rig lighting",
    ],
    description:
      "Rugged skid-mounted prime power station supplying dependable 3-phase electricity for round-the-clock two-shift drilling operations, night floodlighting, and heavy pump testing.",
  },
  {
    id: "eq-7",
    name: "SAS 1000 Well Geophysical Logging System",
    category: "geophysics",
    categoryLabel: "Geophysics & Inspection",
    image: "/images/field-hydrogeology.jpg",
    tag: "Resistivity, SP & Natural Gamma",
    specs: [
      "System: ABEM Terrameter SAS 1000 Digital",
      "Modes: Apparent Resistivity, SP, Natural Gamma",
      "Resolution: Multi-channel microvolt precision",
      "Capabilities: Lithological boundary & aquifer delineation",
    ],
    description:
      "Swedish-engineered digital geophysical logging system used for pre-drilling VES surveys and downhole electric/gamma logging to precisely position casing screens opposite water-bearing zones.",
  },
  {
    id: "eq-8",
    name: "Color Borehole Video Camera",
    category: "geophysics",
    categoryLabel: "Geophysics & Inspection",
    image: "/images/borehole-design.jpg",
    tag: "500m Depth / Live Dual-View",
    specs: [
      "Depth Rating: 500 Meters Calibrated Cable",
      "Optics: High-Definition 360° Dual-View (Down & Side)",
      "Lighting: High-intensity LED ring",
      "Telemetry: Live on-screen depth meter & video recording",
    ],
    description:
      "Deep borehole visual inspection camera for post-drilling casing integrity verification, screen slot checking, lithology wall viewing, and well rehabilitation diagnostics.",
  },
  {
    id: "eq-9",
    name: "Mud Engineering, pH/EC & 450m Deep Meter Kits",
    category: "geophysics",
    categoryLabel: "Geophysics & Inspection",
    image: "/images/field-hydrogeology.jpg",
    tag: "Real-Time Mud & Water Quality",
    specs: [
      "Water Level Indicator: 450m Sounder with audio-visual signal",
      "Mud Control: Marsh Funnel Viscometer & Mud Balance",
      "Water Parameters: Digital EC, pH, TDS, temperature meters",
      "Standard: API RP 13B drilling fluid testing guidelines",
    ],
    description:
      "Comprehensive field chemical and physical testing instrument suite for continuous monitoring of drilling mud viscosity/density and aquifer water quality parameters.",
  },
  {
    id: "eq-10",
    name: "Steel V-Notch Weir & 400m Sample Boxes",
    category: "pumps-compressors",
    categoryLabel: "Air Compressors & Pumps",
    image: "/images/borehole-design.jpg",
    tag: ">150 L/s Weir / Lithology Boxes",
    specs: [
      "Flow Capacity: Calibrated 90° V-notch weir >150 L/s",
      "Baffle System: Internal wave suppression baffles",
      "Sample Storage: Compartmentalized 400m lithological boxes",
      "Protocol: 2-meter interval cutting preservation",
    ],
    description:
      "Precision flow measurement weir tank for accurate step and constant-rate discharge testing, paired with standardized drill cuttings archive trays for geological logging.",
  },
  {
    id: "eq-11",
    name: "Drilling Bits (22”–8”) & Drill Collars",
    category: "rigs",
    categoryLabel: "Drilling Rig & Mud System",
    image: "/images/hero-rig.jpg",
    tag: "15 Bit Units / 8” & 6” Collars",
    specs: [
      "Bit Inventory: 15 Units ranging 8” to 22” diameter",
      "Bit Types: Tungsten carbide insert (TCI) tricone & DTH button bits",
      "Drill Collars: Heavyweight 8” and 6” API connections",
      "Application: Weight-on-bit stabilization & vertical plumbness",
    ],
    description:
      "Complete inventory of high-grade rock roller tricone bits and DTH percussion bits designed for hard volcanic basalt, paired with heavy drill collars for straight borehole trajectory.",
  },
  {
    id: "eq-12",
    name: "Sino Crane Truck (15 Ton) & Support Truck (16 m³)",
    category: "fleet-support",
    categoryLabel: "Fleet & Support",
    image: "/images/hero-rig.jpg",
    tag: "15 Ton Boom / 16 m³ Cargo",
    specs: [
      "Crane Capacity: 15-Ton hydraulic telescoping boom",
      "Support Bed: 16 m³ heavy cargo flatbed",
      "Chassis: Heavy-duty 6x4 off-road carrier",
      "Function: Casing pipe handling, pump deployment, tool transport",
    ],
    description:
      "Heavy logistical support truck equipped with an integrated 15-ton telescoping hydraulic crane for safely handling heavy API casing strings, drill pipes, and test pump installations.",
  },
  {
    id: "eq-13",
    name: "Water Trucks (4 x 25,000 L) & 4WD Field Pickup",
    category: "fleet-support",
    categoryLabel: "Fleet & Support",
    image: "/images/hero-rig.jpg",
    tag: "100,000 L Total Water Logistics",
    specs: [
      "Water Tankers: 4 Units x 25,000 Liters (100,000 L fleet capacity)",
      "Pumping: High-volume self-priming auxiliary transfer pumps",
      "Field Vehicle: 4WD Toyota Land Cruiser / Hilux support pickup",
      "Deployment: Continuous drilling mud preparation and site supply",
    ],
    description:
      "Dedicated high-capacity water hauling fleet ensuring uninterrupted supply for continuous mud rotary drilling, bentonite hydration, and rapid crew transit across remote Ethiopian terrains.",
  },
];

export const TWWD_PROJECTS: ProjectItem[] = [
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
  },
  {
    id: "burayu-wells",
    title: "Burayu Municipal Industrial Wells (2 x 350m)",
    depth: "350 Meters (2 Units)",
    depthValue: 350,
    location: "Burayu Industrial Zone, Oromia",
    client: "Burayu Water Works & Industrial Board",
    category: "ultra-deep",
    geology: "Stratified fractured basalt and vesicular scoria aquifers",
    description:
      "Dual deep production wells drilled concurrently using 24/7 two-shift operations to deliver high-capacity industrial discharge for major manufacturing parks.",
    badge: "Twin 350m Industrial Wells",
    highlight: true,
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
    highlight: true,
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
    id: "elegant-real-estate",
    title: "Elegant Real Estate PLC Residential Well",
    depth: "300 Meters",
    depthValue: 300,
    location: "CMC Corridor, Addis Ababa",
    client: "Elegant Real Estate PLC",
    category: "real-estate",
    geology: "Fractured ignimbrite and porous scoriaceous horizons",
    description:
      "Modern residential estate borehole engineered with precision slot screens and sanitary cement grouting to protect groundwater against urban contamination.",
    badge: "300m Real Estate",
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
  address: "Addis Ababa, Bole Sub-City, Woreda 06, Ethiopia",
  addressAm: "አዲስ አበባ፣ ቦሌ ክፍለ ከተማ፣ ወረዳ 06፣ ኢትዮጵያ",
  established: "July 2024",
  generalManager: "Mr. Abedela Ahmed Adem",
  deputyManager: "Mr. Esmael Oumer",
  projectsGeneralManager: "Mr. Mohammed Jemal",
  staff: "30 Staff (14 Technical Specialists & Drilling Engineers)",
  completionRate: "100% On-Time Completion Rate",
  litigationStatus: "Zero Contract Non-Performance or Pending Litigation",
  phones: ["+251 91 120 4016", "+251 91 168 8345"],
  primaryPhone: "+251 91 120 4016",
  email: "info@tikurwuha.com",
  workingHours: "24/7 Two-Shift Field Operations | Office: Mon-Sat 8:30 AM - 5:30 PM",
  workingHoursAm: "የ24/7 የመስክ ቁፋሮ ስራ | ቢሮ፡ ከሰኞ - ቅዳሜ 2:30 - 11:30",
};

export const TWWD_LEADERSHIP = [
  {
    name: "Mr. Abedela Ahmed Adem",
    title: "General Manager",
    titleAm: "ዋና ስራ አስኪያጅ",
    roleDesc:
      "Executive strategic leadership, institutional regulatory compliance with the Ministry of Water and Energy, client partnerships, and corporate governance.",
  },
  {
    name: "Mr. Esmael Oumer",
    title: "Deputy Manager",
    titleAm: "ምክትል ስራ አስኪያጅ",
    roleDesc:
      "Operational administration, financial planning, contract execution oversight, logistical support coordination, and organizational resource management.",
  },
  {
    name: "Mr. Mohammed Jemal",
    title: "Projects General Manager",
    titleAm: "የፕሮጀክቶች ዋና ስራ አስኪያጅ",
    roleDesc:
      "Field operations command, deep rotary/DTH rig mobilization, 24/7 two-shift drilling management, site safety protocols, and quality assurance.",
  },
];

export const AI_QUICK_CHIPS = [
  { en: "What is your maximum drilling depth?", am: "ከፍተኛ የቁፋሮ ጥልቀታችሁ ስንት ነው?" },
  { en: "Tell me about Grade 1 certification", am: "ስለ ደረጃ አንድ ፈቃዳችሁ አብራራልኝ" },
  { en: "What are your core drilling services?", am: "ልዩ ልዩ አገልግሎቶቻችሁ ምንድናቸው?" },
  { en: "How do you conduct pumping tests?", am: "የውሃ መሳብ ሙከራ (Pumping test) እንዴት ይሰራል?" },
  { en: "Request official drilling quote", am: "የቁፋሮ ዋጋ ጥያቄ ማቅረብ እፈልጋለሁ" },
];
