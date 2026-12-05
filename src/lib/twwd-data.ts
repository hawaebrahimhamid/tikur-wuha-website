
/* ============================================================================
   TIKUR WUHA WELL DRILLING & RELATED WORK PLC
   Centralized Website Data
   ============================================================================ */

/* ============================================================================
   1. PROJECT TYPES
   ============================================================================ */


export type ProjectCategory =
  | "commercial"
  | "real-estate"
  | "religious"
  | "municipal"
  | "infrastructure"
  | "ultra-deep"
  | "other";

export interface ProjectItem {
  id: string;
  title: string;
  depth: string;
  depthValue: number;
  location: string;
  client: string;
  geology: string;
  description: string;
  badge: string;
  category: ProjectCategory;
  completionDate?: string;
  acceptanceRate?: string;
  highlight?: boolean;
  status?: "completed" | "upcoming";
}
/* ============================================================================
   2. TESTIMONIAL TYPES
   ============================================================================ */

export interface TestimonialItem {
  client: string;
  role: string;
  location: string;
  quote: string;
  quoteAm: string;
  projectHighlight: string;
  projectReference?: string;
}

export type EquipmentCategory =
  | "drilling-air"
  | "testing-pumps"
  | "geophysics-inspection"
  | "heavy-logistics";

export interface EquipmentItem {
  id: string;
  name: string;
  category: EquipmentCategory;
  categoryLabel: string;
  description: string;
  fieldApplication: string;
  specs: string[];
  image: string;
  tag: string;
  ratingBadge: string;
}

/* ============================================================================
   3. LEADERSHIP TYPES
   ============================================================================ */

export interface LeadershipMember {
  id: string;
  order: number;
  name: string;
  initials: string;
  title: string;
  titleAm?: string;
  category: string;
  badge: string;
  credentials: string[];
  bio: string;
  experience: string;
  languages?: string[];
}

/* ============================================================================
   4. LEADERSHIP TEAM
   ============================================================================ */

export const TWWD_LEADERSHIP: LeadershipMember[] = [
  {
    id: "abedela-ahmed-adem",
    order: 1,
    name: "Mr. Abedela Ahmed Adem",
    initials: "AA",
    title: "General Manager",
    titleAm: "",
    category: "Executive Leadership",
    badge: "Executive Leadership",
    credentials: [
      "Strategic Corporate Governance",
      "Regulatory Compliance",
      "Financial & Institutional Strategy",
    ],
    bio: "Leads corporate strategy, governance and institutional partnerships, guiding the company's business direction and engagement with public and private sector clients.",
    experience:
      "20+ years in executive leadership and business enterprise management.",
  },
  {
    id: "esmael-oumer",
    order: 2,
    name: "Mr. Esmael Oumer",
    initials: "EO",
    title: "Deputy Manager",
    titleAm: "",
    category: "Operations & Finance",
    badge: "Operations & Finance",
    credentials: [
      "Corporate Operations & Procurement",
      "Equipment Logistics & Fleet Coordination",
      "Commercial Contracts & Client Relations",
    ],
    bio: "Oversees administrative operations, procurement, financial coordination and equipment logistics, supporting the company's continuous two-shift field operations.",
    experience:
      "15+ years in operational administration and supply-chain logistics.",
  },
  {
    id: "mohammed-jemal",
    order: 3,
    name: "Mr. Mohammed Jemal",
    initials: "MJ",
    title: "Projects General Manager / Project Manager",
    titleAm: "",
    category: "Field Engineering",
    badge: "Applied Geology & Projects Lead",
    credentials: [
      "B.Sc. Applied Geology — Mekelle University",
      "JICA Groundwater Management Certified",
      "ISS ArcGIS & Hydrogeological Spatial Modeling Certified",
      "20+ Years in Applied Geology & Drilling Project Management",
      "Led 27 deep-well projects for the Ministry of Water and Energy across Chifra, Shinile and AAWSA",
    ],
    bio: "Hydrogeologist and project manager with over 20 years of experience in groundwater development, deep-well drilling and field engineering. Experienced in geophysical logging, lithological analysis and aquifer assessment.",
    languages: ["English", "Amharic", "Afaan Oromo"],
    experience:
      "20+ years of professional experience in hydrogeology and drilling project management.",
  },
  {
    id: "eskezia-bitew-alemu",
    order: 4,
    name: "Mr. Eskezia Bitew Alemu",
    initials: "EB",
    title: "Drilling Superintendent",
    titleAm: "",
    category: "Drilling Operations",
    badge: "Master Drilling Specialist",
    credentials: [
      "FDRE TVET Water Well Drilling & Construction — Level II",
      "Electromechanical Training & Master Welding",
      "Grade 3 Heavy Equipment Operator License",
      "DRILLMEC (Italy) & JICA (Japan) Rig Systems Training",
    ],
    bio: "Experienced drilling superintendent specializing in rig operations, electromechanical systems and field supervision, with a background in major water-sector organizations.",
    experience:
      "15+ years as Chief Driller and Drilling Superintendent.",
  },
];

/* ============================================================================
   5. COMPLETED DRILLING PROJECTS
   ============================================================================ */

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
      "A 500m production borehole drilled through deep basalt formations using mud rotary and DTH techniques.",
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
      "A 450m borehole engineered through complex geothermal formations to support community water needs.",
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
      "A 420m production borehole developed to strengthen municipal water supply in the Sheger City area.",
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
      "A 360m strategic borehole developed to support water security at Ethiopian Airlines headquarters.",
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
      "A 350m production well drilled to support industrial water supply in Burayu.",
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
      "A 350m production borehole developed to meet the water requirements of the Sampolo Food Complex.",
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
      "Community groundwater borehole integrated with elevated 50m storage reservoir and automated submersible pumping unit.",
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


/* ============================================================================
   PROJECT IMAGE MAPPING
   ============================================================================ */

export const TWWD_PROJECT_IMAGES: Record<string, string> = {
  // Featured projects — requested image assignments
  "birhan-goah-real-estate": "/images/SV13.jpg",
  "tofik-mosque-filwuha": "/images/SV15.jpg",
  "sheger-hamla-19": "/images/NW5.PNG",
  "ethiopian-airlines-hq": "/images/SV7.jpg",
  "burayu-wells-1": "/images/SV14.jpg",
  "sululta-sampolo": "/images/SV9.PNG",

  // Other projects
  "burayu-wells-2": "/images/NW1.PNG",
  "kebena-deep-well": "/images/NW2.PNG",
  "lentebur-hulegeb": "/images/SV4.jpg",
  "pretoria-real-estate": "/images/NW3.PNG",
  "tropical-real-estate": "/images/SV5.jpg",
  "usman-mosque": "/images/NW4.PNG",
  "gihon-hotel": "/images/SV6.jpg",
  "aliye-mosque": "/images/NW6.PNG",
  "solomon-simachew-apartment": "/images/SV8.jpg",
  "sampolo-phase-2": "/images/SV10.jpg",
  "elegant-real-estate": "/images/SV11.jpg",
  "al-imran-mosque-cmc": "/images/SV12.jpg",
  "rasa-guba-trading": "/images/NW1.PNG",
  "huda-engineering-real-estate": "/images/SV4.jpg",
  "bole-commercial-center": "/images/NW2.PNG",
  "akaki-logistics-well": "/images/SV5.jpg",
  "legetafo-residential-well": "/images/NW3.PNG",
  "sebeta-agro-well": "/images/SV6.jpg",
  "furi-mosque": "/images/NW4.PNG",
  "gelan-warehouse-borehole": "/images/SV8.jpg",
};




/* ============================================================================
   6. CLIENT TESTIMONIALS
   ============================================================================ */

export const TWWD_TESTIMONIALS: TestimonialItem[] = [
  {
    client: "MIDROC Geo Exploration Service PLC",
    role: "Senior Hydrogeology & Exploration Directorate",
    location: "Addis Ababa, Ethiopia",
    quote:
      "Tikur Wuha Well Drilling demonstrated exemplary technical rigor and field precision during our collaborative deep exploratory well operations. Their drilling crew handled intricate fractured basalt formations with high discipline, adhering strictly to stratigraphic logging standards and safety protocols.",
    quoteAm:
      "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ በጋራ በሰራናቸው ጥልቅ የፍለጋ ስራዎች ላይ ላቅ ያለ የሙያ ብቃትና ተግስጽ አሳይቷል። ሰራተኞቻቸው በተወሳሰቡ የመሬት ንጣፎች ውስጥ በከፍተኛ ጥንቃቄ እና ጥራት ሰርተው አስረክበውናል።",
    projectHighlight:
      "Deep exploratory borehole logging & hydrogeological validation",
  },
  {
    client: "ASER Construction PLC",
    role: "Project Infrastructure Management",
    location: "Addis Ababa, Ethiopia",
    quote:
      "As a major civil construction contractor, we rely on partners who respect deadlines and operational continuity. Tikur Wuha's Grade One fleet and continuous two-shift drilling enabled rapid completion of our industrial water wells ahead of schedule with verified pumping yield.",
    quoteAm:
      "በግንባታ ስራችን አስተማማኝ አጋር መሆናቸውን አስመስክረዋል። የደረጃ 1 ማሽኖቻቸው እና የሁለት ፈረቃ ተከታታይ ስራቸው የኢንዱስትሪ ውሃ ፍላጎታችንን ከተያዘለት ጊዜ ቀድመው እንዲያሟሉ አስችሏቸዋል።",
    projectHighlight:
      "Industrial site water supply & high-rate pumping tests",
  },
];


export const TWWD_EQUIPMENT: EquipmentItem[] = [
  {
    id: "prd-drilling-rig",
    name: "PRD DTH & Mud Rotary Drilling Rig",
    category: "drilling-air",
    categoryLabel: "Drilling & Air Systems",
    description:
      "Heavy-duty Indian PRD drilling rig equipped for mud rotary and down-the-hole air hammer drilling.",
    fieldApplication:
      "Deep borehole drilling through volcanic, basaltic and sedimentary formations.",
    specs: [
      "Maximum rated drilling depth: up to 750 m",
      "MAN engine",
      "30-inch rotary table",
      "Drilling diameter: 6–24 inches",
      "Rated pulling capacity: 800 kN",
    ],
    image: "/images/services/t5-rig.jpg",
    tag: "750 m Capacity",
    ratingBadge: "DTH + Mud Rotary",
  },
  {
    id: "atlas-copco-compressor",
    name: "Atlas Copco XRV 650 Air Compressor",
    category: "drilling-air",
    categoryLabel: "Drilling & Air Systems",
    description:
      "High-capacity compressed-air system supporting pneumatic drilling operations.",
    fieldApplication:
      "Supplies compressed air for DTH hammer drilling and borehole cleaning.",
    specs: [
      "Air delivery: 1,350 CFM",
      "Operating pressure: 450 PSI",
      "Atlas Copco XRV 650 model",
    ],
    image: "/images/services/t5-rig.jpg",
    tag: "450 PSI",
    ratingBadge: "High-Pressure Air",
  },
  {
    id: "mud-pump",
    name: "8 × 10 Mud Pump",
    category: "drilling-air",
    categoryLabel: "Drilling & Air Systems",
    description:
      "High-volume mud circulation pump used during rotary drilling operations.",
    fieldApplication:
      "Circulates drilling fluid to cool the drill bit, transport cuttings and support borehole stability.",
    specs: [
      "Pump size: 8 × 10",
      "Flow capacity: 2,500 L/min",
      "Maximum reported pressure: 60 bar",
    ],
    image: "/images/services/t5-rig.jpg",
    tag: "Mud Circulation",
    ratingBadge: "2,500 L/min",
  },
  {
    id: "drilling-support-tools",
    name: "Drilling Support & DTH Tooling",
    category: "drilling-air",
    categoryLabel: "Drilling & Air Systems",
    description:
      "Downhole drilling accessories and supporting tools used with the drilling rig.",
    fieldApplication:
      "Supports drilling operations and borehole advancement in different geological formations.",
    specs: [
      "DTH drilling support",
      "Rotary drilling compatibility",
      "Used with the main drilling rig",
    ],
    image: "/images/services/t5-rig.jpg",
    tag: "Downhole Tools",
    ratingBadge: "Drilling Support",
  },
  {
    id: "prakash-pump-1",
    name: "PRAKASH Submersible Test Pump 1",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    description:
      "Submersible pump used for borehole development and groundwater production testing.",
    fieldApplication:
      "Supports discharge measurement and pumping tests to evaluate borehole performance.",
    specs: [
      "Part of the company's submersible test-pump fleet",
      "Reported pump fleet capacity: 80–120 m³/hr",
      "Reported head: up to 150 m",
    ],
    image: "/images/services/tw3-solar-flow.jpg",
    tag: "Pumping Tests",
    ratingBadge: "PRAKASH",
  },
  {
    id: "prakash-pump-2",
    name: "PRAKASH Submersible Test Pump 2",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    description:
      "Second PRAKASH submersible pump in the reported testing-pump fleet.",
    fieldApplication:
      "Provides additional pumping capacity for groundwater testing and borehole development.",
    specs: [
      "PRAKASH submersible pump",
      "Part of the four-pump fleet",
      "Individual pump specifications to be confirmed",
    ],
    image: "/images/services/tw3-solar-flow.jpg",
    tag: "Pumping Tests",
    ratingBadge: "PRAKASH",
  },
  {
    id: "zl250-pump-1",
    name: "ZL250QJ180-150 Submersible Pump 1",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    description:
      "Submersible pump from the company's ZL250QJ180-150 equipment group.",
    fieldApplication:
      "Used for high-capacity groundwater abstraction and borehole pumping tests.",
    specs: [
      "Model: ZL250QJ180-150",
      "Reported fleet head: up to 150 m",
      "Reported pump fleet capacity: 80–120 m³/hr",
    ],
    image: "/images/services/tw3-solar-flow.jpg",
    tag: "High-Capacity Pump",
    ratingBadge: "ZL250QJ180-150",
  },
  {
    id: "zl250-pump-2",
    name: "ZL250QJ180-150 Submersible Pump 2",
    category: "testing-pumps",
    categoryLabel: "Testing & Submersible Pumps",
    description:
      "Second pump in the reported ZL250QJ180-150 submersible pump group.",
    fieldApplication:
      "Provides additional pumping capacity for groundwater testing operations.",
    specs: [
      "Model: ZL250QJ180-150",
      "Part of the four-pump fleet",
      "Individual pump specifications to be confirmed",
    ],
    image: "/images/services/tw3-solar-flow.jpg",
    tag: "High-Capacity Pump",
    ratingBadge: "ZL250QJ180-150",
  },
  {
    id: "abem-sas-1000",
    name: "ABEM SAS 1000 Geophysical Instrument",
    category: "geophysics-inspection",
    categoryLabel: "Geophysics & Inspection",
    description:
      "Geophysical instrument used for electrical resistivity and related subsurface investigations.",
    fieldApplication:
      "Supports groundwater exploration, geological interpretation and aquifer investigation.",
    specs: [
      "Model: SAS 1000",
      "Resistivity measurements",
      "SP and gamma logging capabilities as reported",
    ],
    image: "/images/services/d2-field-site.png",
    tag: "Geophysical Logging",
    ratingBadge: "SAS 1000",
  },
  {
    id: "borehole-camera",
    name: "500 m Borehole Inspection Camera",
    category: "geophysics-inspection",
    categoryLabel: "Geophysics & Inspection",
    description:
      "Downhole camera system for visual inspection of borehole conditions.",
    fieldApplication:
      "Helps inspect borehole walls, casing condition and visible obstructions.",
    specs: [
      "Reported inspection depth: up to 500 m",
      "Downhole visual inspection",
      "Supports borehole condition assessment",
    ],
    image: "/images/services/d2-field-site.png",
    tag: "500 m Inspection",
    ratingBadge: "Borehole Camera",
  },
  {
    id: "field-logging-system",
    name: "Hydrogeological Field Logging Equipment",
    category: "geophysics-inspection",
    categoryLabel: "Geophysics & Inspection",
    description:
      "Supporting equipment used for field observations and borehole investigation.",
    fieldApplication:
      "Supports geological logging, field measurements and groundwater investigation.",
    specs: [
      "Field hydrogeological support",
      "Geological observation and logging",
      "Used alongside drilling and testing operations",
    ],
    image: "/images/services/d2-field-site.png",
    tag: "Field Investigation",
    ratingBadge: "Hydrogeology",
  },
  {
    id: "cummins-generator",
    name: "Cummins 240 kW Generator",
    category: "heavy-logistics",
    categoryLabel: "Heavy Logistics",
    description:
      "Power-generation equipment supporting field drilling and related operations.",
    fieldApplication:
      "Provides electrical power for field equipment and operational support.",
    specs: [
      "Reported output: 240 kW",
      "Cummins generator",
      "Field power support",
    ],
    image: "/images/services/t5-rig.jpg",
    tag: "240 kW",
    ratingBadge: "Power Generation",
  },
  {
    id: "water-trucks",
    name: "Water Supply Truck Fleet",
    category: "heavy-logistics",
    categoryLabel: "Heavy Logistics",
    description:
      "Four reported water trucks supporting drilling operations and field water supply.",
    fieldApplication:
      "Transports water required for drilling-fluid preparation and field operations.",
    specs: [
      "Four reported water trucks",
      "Reported capacity: 25,000 L per truck",
      "Mobile field water supply",
    ],
    image: "/images/services/t5-rig.jpg",
    tag: "Water Logistics",
    ratingBadge: "25,000 L Each",
  },
];

/* ============================================================================
   CORE WEBSITE METRICS
   ============================================================================ */

export const TWWD_METRICS = [
  {
    value: "750m",
    label: "Maximum Drilling Depth",
    labelAm: "ከፍተኛ የቁፋሮ ጥልቀት",
  },
  {
    value: "500m",
    label: "Deepest Completed Borehole",
    labelAm: "የተጠናቀቀ ጥልቅ ጉድጓድ",
  },
  {
    value: "25+",
    label: "Completed Projects",
    labelAm: "የተጠናቀቁ ፕሮጀክቶች",
  },
  {
    value: "24/7",
    label: "Continuous Field Operations",
    labelAm: "ተከታታይ የመስክ ሥራ",
  },
];

/* ============================================================================
   CORE COMPANY SERVICES
   ============================================================================ */

export const TWWD_CORE_SERVICES = [
  {
    id: "hydrogeological-surveys",
    title: "Hydrogeological & Geophysical Investigations",
    titleAm: "የሃይድሮጂኦሎጂና ጂኦፊዚክስ ጥናት",
    description: "Groundwater exploration and subsurface investigations using geophysical methods.",
  },
  {
    id: "deep-shallow-drilling",
    title: "Deep & Shallow Borehole Drilling",
    titleAm: "ጥልቅና ጥልቀት አልባ የውሃ ጉድጓድ ቁፋሮ",
    description: "DTH and mud rotary drilling for groundwater development.",
  },
  {
    id: "casing-screening",
    title: "Borehole Casing & Screen Installation",
    titleAm: "የጉድጓድ ኬሲንግና ስክሪን ዝርጋታ",
    description: "Casing, screen installation and sanitary sealing.",
  },
  {
    id: "well-development-testing",
    title: "Well Development & Pumping Tests",
    titleAm: "የጉድጓድ ማጎልበትና የውሃ መሳብ ሙከራ",
    description: "Well development, discharge measurement and pumping tests.",
  },
  {
    id: "camera-inspection-rehabilitation",
    title: "Borehole Camera Inspection & Rehabilitation",
    titleAm: "የጉድጓድ ካሜራ ምርመራና እድሳት",
    description: "Downhole camera inspection and borehole rehabilitation.",
  },
  {
    id: "solar-pump-installation",
    title: "Solar & Submersible Pump Installation",
    titleAm: "የሶላርና ሰብመርሲብል ፓምፕ ዝርጋታ",
    description: "Solar-powered and submersible groundwater pumping systems.",
  },
];


/* ============================================================================
   7. COMPANY INFORMATION
   ============================================================================ */

export const TWWD_COMPANY_INFO = {
  name: "TIKUR WUHA Well Drilling and Related Work PLC",
  primaryPhone: "+251 98 283 8353",
  secondaryPhone: "+251 92 027 1858",
  whatsAppPhone: "+251 912 221 993",
  whatsAppLink: "https://wa.me/251912221993",
  email: "esmaeloumer42@gmail.com",
  address: "Bole Sub-City, Woreda 06, Addis Ababa, Ethiopia",
  licenseNo: "WWDC/1/260",
};

/* ============================================================================
   8. AI ASSISTANT QUICK PROMPTS
   ============================================================================ */

export const AI_QUICK_CHIPS = [
  {
    en: "Our Services",
    am: "ስለ አገልግሎቶቻችሁ",
  },
  {
    en: "Our Projects",
    am: "ስለ ፕሮጀክቶቻችሁ",
  },
  {
    en: "Drilling Equipment",
    am: "ስለ ቁፋሮ ማሽኖቻችሁ",
  },
  {
    en: "Contact Information",
    am: "የመገኛ አድራሻ",
  },
];
