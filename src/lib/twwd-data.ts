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
  location: string;
  client: string;
  geology: string;
  description: string;
  badge: string;
}

export interface TestimonialItem {
  client: string;
  role: string;
  location: string;
  quote: string;
  quoteAm: string;
  projectHighlight: string;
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
    subtext: "Industrial, institutional, municipal & agricultural wells",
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
    subtext: "Certificate No. WWDC/1/260 (Water Sector Registry)",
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

export const TWWD_PROJECTS: ProjectItem[] = [
  {
    id: "filwuha-mosque",
    title: "Filwuha Towfik Mosque Deep Borehole",
    depth: "450 Meters",
    location: "Filwuha / Kazanchis, Addis Ababa",
    client: "Towfik Mosque Community & Trustees",
    geology: "Thermal fault zone, fractured ignimbrite & basalt strata",
    description:
      "Complex hydrogeological drilling through high-temperature geothermal aquifers. Successfully cased and developed with stainless screens to deliver high-yield clean water for continuous daily ablution and community supply.",
    badge: "Geothermal Strata",
  },
  {
    id: "sheger-municipal",
    title: "Sheger City Administration Water Production Well",
    depth: "420 Meters",
    location: "Sheger City, Oromia / Addis Ababa Peripheral",
    client: "Sheger Municipal Water Supply Office",
    geology: "Deep volcanic basalt with interbedded paleosols",
    description:
      "Drilled to secure municipal drinking water for expanding urban zones. Achieved high sustained discharge capacity during a 72-hour continuous pumping test with minimal drawdown.",
    badge: "High Municipal Yield",
  },
  {
    id: "ethiopian-airlines-hq",
    title: "Ethiopian Airlines Group HQ Infrastructure Well",
    depth: "360 Meters",
    location: "Bole International Airport Area, Addis Ababa",
    client: "Ethiopian Airlines Group",
    geology: "Consolidated scoria, basaltic flows & volcanic tuff",
    description:
      "Critical infrastructure water security borehole drilled within high-security aviation operations zone. Delivered on schedule with zero disruption to airfield operations and pristine chemical water parameters.",
    badge: "Aviation Infrastructure",
  },
];

export const TWWD_TESTIMONIALS: TestimonialItem[] = [
  {
    client: "MIDROC Geo Exploration Service PLC",
    role: "Senior Hydrogeology & Exploration Directorate",
    location: "Addis Ababa, Ethiopia",
    quote:
      "Tikur Wuha Well Drilling demonstrated exemplary technical rigor and field precision during our collaborative deep exploratory well operations. Their drilling crew handled intricate fractured basalt formations with high discipline, adhering strictly to stratigraphic logging standards and safety protocols.",
    quoteAm:
      "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ በጋራ በሰራናቸው ጥልቅ የፍለጋ ስራዎች ላይ ላቅ ያለ የሙያ ብቃትና ተግሳጽ አሳይቷል። ሰራተኞቻቸው በተወሳሰቡ የመሬት ንጣፎች ውስጥ በከፍተኛ ጥንቃቄ እና ጥራት ሰርተው አስረክበውናል።",
    projectHighlight: "Deep exploratory borehole logging & hydrogeological validation",
  },
  {
    client: "ASER Construction PLC",
    role: "Project Infrastructure Management",
    location: "Addis Ababa, Ethiopia",
    quote:
      "As a major civil construction contractor, we rely on partners who respect deadlines and operational continuity. Tikur Wuha's Grade One fleet and continuous two-shift drilling enabled rapid completion of our industrial water wells ahead of schedule with verified pumping yield.",
    quoteAm:
      "በግንባታ ስራችን አስተማማኝ አጋር መሆናቸውን አስመስክረዋል። የደረጃ 1 ማሽኖቻቸው እና የሁለት ፈረቃ ተከታታይ ስራቸው የኢንዱስትሪ ውሃ ፍላጎታችንን ከተያዘለት ጊዜ ቀድመው እንዲያሟሉ አስችሏቸዋል።",
    projectHighlight: "Industrial site water supply & high-rate pumping tests",
  },
];

export const TWWD_COMPANY_INFO = {
  name: "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC",
  amharicName: "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ",
  shortName: "TIKUR WUHA",
  badge: "Grade One Contractor",
  licenseNo: "WWDC/1/260",
  ministry: "Ministry of Water and Energy - Water Works Design & Control",
  address: "Addis Ababa, Ethiopia",
  addressAm: "አዲስ አበባ፣ ኢትዮጵያ",
  phones: ["+251 91 120 4016", "+251 91 168 8345"],
  email: "info@tikurwuha.com",
  workingHours: "24/7 Two-Shift Field Operations | Office: Mon-Sat 8:30 AM - 5:30 PM",
  workingHoursAm: "የ24/7 የመስክ ቁፋሮ ስራ | ቢሮ፡ ከሰኞ - ቅዳሜ 2:30 - 11:30",
};

export const AI_QUICK_CHIPS = [
  { en: "What is your maximum drilling depth?", am: "ከፍተኛ የቁፋሮ ጥልቀታችሁ ስንት ነው?" },
  { en: "Tell me about Grade 1 certification", am: "ስለ ደረጃ አንድ ፈቃዳችሁ አብራራልኝ" },
  { en: "What are your core drilling services?", am: "ልዩ ልዩ አገልግሎቶቻችሁ ምንድናቸው?" },
  { en: "How do you conduct pumping tests?", am: "የውሃ መሳብ ሙከራ (Pumping test) እንዴት ይሰራል?" },
  { en: "Request official drilling quote", am: "የቁፋሮ ዋጋ ጥያቄ ማቅረብ እፈልጋለሁ" },
];
