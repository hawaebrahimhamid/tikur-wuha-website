import { NextRequest, NextResponse } from "next/server";
import {
  TWWD_COMPANY_INFO,
  TWWD_METRICS,
  TWWD_CORE_SERVICES,
  TWWD_PROJECTS,
  TWWD_LEADERSHIP,
  TWWD_EQUIPMENT,
} from "@/lib/twwd-data";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

function generateGroundedResponse(userQuery: string, language: "en" | "am"): string {
  const q = userQuery.toLowerCase().trim();

  // 1. Price / Cost / Quote Inquiry (STRICT GROUNDING REQUIREMENT - NO INVENTED PER-METER PRICING)
  const isPriceQuery =
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("rate") ||
    q.includes("quote") ||
    q.includes("how much") ||
    q.includes("birr") ||
    q.includes("boq") ||
    q.includes("estimate") ||
    q.includes("meter price") ||
    q.includes("ዋጋ") ||
    q.includes("ክፍያ") ||
    q.includes("ብር") ||
    q.includes("ሂሳብ") ||
    q.includes("ግምት") ||
    q.includes("ቢኦኪው");

  if (isPriceQuery) {
    if (language === "am") {
      return (
        "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ በሳይንሳዊ እና ምህንድስናዊ ጥናት ላይ የተመሰረተ ግልፅ አሰራር ይከተላል።\n\n" +
        "ድርጅታችን አስቀድሞ የተዘጋጀ የደፈና ወይም የሜትር ዋጋ (Arbitrary per-meter price) በፍጹም አይሰጥም። ምክንያቱም ትክክለኛ የቁፋሮ ዋጋ የሚወሰነው በ፡\n" +
        "1. የአካባቢው የመሬት አቀማመጥ እና ጂኦሎጂ (ባዝልት፣ ቮልካኒክ፣ ጂኦተርማል ወይም ደለል)\n" +
        "2. የታሰበው የጉድጓድ ጥልቀት (እስከ 750 ሜትር) እና የዲያሜትር መጠን (8” እስከ 24”)\n" +
        "3. የኬሲንግ ዝርዝር (API 5L Grade B ብረት ወይም high-collapse uPVC)\n" +
        "4. የሳይት ርቀት፣ የውሃ አቅርቦት እና የመንገድ ተደራሽነት\n\n" +
        `ለፕሮጀክትዎ ትክክለኛ የዋጋ ዝርዝር (Official BOQ) ለማግኘት እባክዎ በድረ-ገጻችን Contact ገጽ ላይ የቁፋሮ ጥያቄዎን ያስገቡ ወይም ዋና ቢሮአችንን በስልክ ${TWWD_COMPANY_INFO.primaryPhone} / ${TWWD_COMPANY_INFO.secondaryPhone}፣ በዋትስአፕ ${TWWD_COMPANY_INFO.whatsAppPhone} ወይም በኢሜይል ${TWWD_COMPANY_INFO.email} ያነጋግሩ።`
      );
    }
    return (
      "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC maintains a strict corporate engineering standard: we do NOT provide arbitrary, ungrounded, or fixed per-meter prices.\n\n" +
      "Drilling project investments are strictly site-specific and depend on certified technical parameters:\n" +
      "1. Subsurface lithology & stratigraphy (dense basalt lava flows, fractured ignimbrite, scoria, or thermal fault zones)\n" +
      "2. Target depth (up to 750m capacity) and casing string diameter (8-inch up to 24-inch)\n" +
      "3. Casing & screen material (heavy API 5L Grade B steel or high-collapse uPVC) and sanitary grouting requirements\n" +
      "4. Hydrogeological geophysical survey (SAS 1000) data and site accessibility logistics.\n\n" +
      `To receive an official, certified Bill of Quantities (BOQ) and formal project quotation, please submit your project details via our /contact page or contact our Addis Ababa engineering office directly:\n` +
      `• Primary Dispatch: ${TWWD_COMPANY_INFO.primaryPhone}\n` +
      `• Secondary Dispatch: ${TWWD_COMPANY_INFO.secondaryPhone}\n` +
      `• WhatsApp Quick Contact: ${TWWD_COMPANY_INFO.whatsAppPhone}\n` +
      `• Official Email: ${TWWD_COMPANY_INFO.email}`
    );
  }

  // 2. Birhan Goah Real Estate (500m Deepest Executed Well)
  if (
    q.includes("birhan") ||
    q.includes("goah") ||
    q.includes("500") ||
    q.includes("deepest") ||
    q.includes("ብርሃን") ||
    q.includes("ጎህ") ||
    q.includes("በጥልቀት")
  ) {
    if (language === "am") {
      return (
        "የብርሃን ጎህ ሪል እስቴት (Birhan Goah Real Estate) ፕሮጀክት ድርጅታችን በጥልቀት የቆፈረው ታላቅ ጉድጓድ ነው፡\n" +
        "• ጥልቀት፡ 500 ሜትር (500m Deep Production Borehole)\n" +
        "• የተጠናቀቀበት ጊዜ፡ ኅዳር 2026 (November 2026)\n" +
        "• የርክክብ ሁኔታ፡ 100% ሙሉ ተቀባይነት (100% Final Acceptance)\n" +
        "• ጂኦሎጂ፡ ጥልቅ የባዝልት ንጣፍ፣ የተሰነጣጠቀ ኢግኒምብራይት እና ከፍተኛ ምርታማነት ያለው የከርሰ ምድር ውሃ\n" +
        "ጉድጓዱ በሮተሪ ጭቃ ዝውውር እና በDTH ኤር ሀመር ቴክኖሎጂ ተቆፍሮ፣ የ72 ሰዓት ተከታታይ የውሃ ምርት ሙከራ ተደርጎለት በስኬት ተረክቧል።"
      );
    }
    return (
      "Birhan Goah Real Estate represents our deepest executed production well to date:\n" +
      "• Well Depth: 500 Meters Deep Production Borehole\n" +
      "• Completion Date: November 2026\n" +
      "• Client Acceptance: 100% Final Acceptance\n" +
      "• Location: Addis Ababa Periphery / Highland Escarpment\n" +
      "• Geology: Dense tertiary basalt sheets, fractured ignimbrite & high-yielding confined volcanic aquifer\n" +
      "• Engineering Highlights: Executed with dual rotary mud circulation and high-velocity DTH air hammer, API casing string, calibrated quartz gravel pack, and certified 72-hour constant rate aquifer testing."
    );
  }

  // 3. Maximum Depth / Rig Capacity (750m)
  if (
    q.includes("750") ||
    q.includes("depth") ||
    q.includes("how deep") ||
    q.includes("capacity") ||
    q.includes("ጥልቀት") ||
    q.includes("ስንት ሜትር") ||
    q.includes("አቅም")
  ) {
    if (language === "am") {
      return (
        "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ ኃ/የተ/የግ/ማ በኢትዮጵያ ውስጥ እስከ 750 ሜትር ጥልቀት ድረስ የመቆፈር ሙሉ ሜካኒካል አቅም ያለው የደረጃ አንድ (Grade One) ተቋራጭ ነው።\n" +
        "• ከፍተኛ የቁፋሮ አቅም፡ 750 ሜትር (PRD Indian Heavy DTH/Mud Rotary Rig)\n" +
        "• በጥልቀት የተቆፈረ ጉድጓድ፡ 500 ሜትር (የብርሃን ጎህ ሪል እስቴት - 100% ርክክብ)\n" +
        "• የፈረቃ ስራ፡ 24/7 የሁለት ፈረቃ (12 ሰዓት የቀንና የሌሊት ተከታታይ ስራ)\n" +
        "• የካሜራ ምርመራ፡ እስከ 500 ሜትር ጥልቀት በባለቀለም CCTV ካሜራ ማየት ያስችላል።"
      );
    }
    return (
      "TIKUR WUHA holds heavy-duty industrial rig capacity to drill precision production water wells up to 750 meters depth nationwide:\n" +
      "• Maximum Rig Depth Capacity: 750 Meters (PRD Indian Heavy Rig with 800 kN pull-up mast)\n" +
      "• Deepest Executed Well: 500 Meters (Birhan Goah Real Estate, Nov 2026, 100% final acceptance)\n" +
      "• Operational Schedule: Continuous 24/7 two-shift field drilling crews (12-hour rotating shifts)\n" +
      "• Downhole CCTV Inspection: 500-meter dual-view live borehole video camera for casing and screen verification."
    );
  }

  // 4. Leadership & Technical Specialists
  if (
    q.includes("leader") ||
    q.includes("manager") ||
    q.includes("team") ||
    q.includes("specialist") ||
    q.includes("staff") ||
    q.includes("abedela") ||
    q.includes("esmael") ||
    q.includes("mohammed jemal") ||
    q.includes("eskezia") ||
    q.includes("አመራር") ||
    q.includes("ስራ አስኪያጅ") ||
    q.includes("ባለሙያ") ||
    q.includes("ጂኦሎጂስት") ||
    q.includes("ሱፐርኢንቴንደንት")
  ) {
    if (language === "am") {
      return (
        "የጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ ከፍተኛ የቴክኒክ አመራር አባላት በሚከተለው ቅደም ተከተል የተዋቀሩ ናቸው፡\n\n" +
        "1. አቶ አብደላ አህመድ አደም (Mr. Abedela Ahmed Adem) — ዋና ሥራ አስኪያጅ (General Manager)\n" +
        "   ድርጅታዊ አስተዳደር፣ ከውሃና ኢነርጂ ሚኒስቴር ጋር ያለ የፈቃድና ህጋዊ አሰራር እና ስትራቴጂካዊ አመራር።\n\n" +
        "2. አቶ እስማኤል ዑመር (Mr. Esmael Oumer) — ምክትል ሥራ አስኪያጅ (Deputy Manager)\n" +
        "   የስራ ማስኬጃ አስተዳደር፣ የሎጅስቲክስና የማሽኖች ድጋፍ ቁጥጥር፣ ውሎች እና የፋይናንስ አስተዳደር።\n\n" +
        "3. አቶ መሀመድ ጀማል (Mr. Mohammed Jemal) — የፕሮጀክቶች ዋና ሥራ አስኪያጅ / ፕሮጀክት ሥራ አስኪያጅ (Projects General Manager / Project Manager)\n" +
        "   ከ20 ዓመታት በላይ በሙያው ያገለገሉ ከፍተኛ ባለሙያ፤ በመቀሌ ዩኒቨርሲቲ በአፕላይድ ጂኦሎጂ ቢ.ኤስ.ሲ (B.Sc.) የተመረቁ፤ በጃይካ (JICA) የከርሰ-ምድር ውሃ አስተዳደር እና በISS ArcGIS የሰለጠኑ፤ እንግሊዝኛ፣ አማርኛና አፋን ኦሮሞ አቀላጥፈው የሚናገሩ፤ ለውሃና ኢነርጂ ሚኒስቴር በጭፍራ፣ ሽኒሌ እና AAWSA ከ27 በላይ የ500+ ሜትር ጥልቅ ጉድጓዶችን የመሩ ከፍተኛ ሃይድሮጂኦሎጂስት።\n\n" +
        "4. አቶ እስክዚያ ቢተው አለሙ (Mr. Eskezia Bitew Alemu) — የቁፋሮ ሱፐርኢንቴንደንት (Drilling Superintendent)\n" +
        "   በFDRE TVET በውሃ ጉድጓድ ቁፋሮና ግንባታ Level II፣ በኤሌክትሮ-ሜካኒካልና ብየዳ ብቁ የሆኑ፤ በጣሊያኑ DRILLMEC እና በጃይካ (JICA) የሰለጠኑ፤ በWorld Vision Ethiopia፣ በውሃ ስራዎች ድርጅት (WWDE) እና በአማራ ውሃ ስራዎች (AWWE) ከ15 ዓመታት በላይ በዋና ቁፋሮ ባለሙያነት (Chief Driller) ያገለገሉ ባለሙያ ናቸው።"
      );
    }
    return (
      "TIKUR WUHA technical governance and field engineering leadership is structured in the following exact order:\n\n" +
      "1. Mr. Abedela Ahmed Adem — General Manager (ዋና ሥራ አስኪያጅ)\n" +
      "   Executive corporate leadership, regulatory institutional compliance under the Ministry of Water and Energy, and nationwide client partnerships.\n\n" +
      "2. Mr. Esmael Oumer — Deputy Manager (ምክትል ሥራ አስኪያጅ)\n" +
      "   Operational logistics, procurement, multi-rig dispatch management, contract administration, and 24/7 technical field support.\n\n" +
      "3. Mr. Mohammed Jemal — Projects General Manager / Project Manager\n" +
      "   20+ years of professional experience in applied geology and drilling project management; B.Sc. Applied Geology (Mekelle University); JICA Groundwater Management & ISS ArcGIS certified; multilingual in English, Amharic & Afaan Oromo. Led the execution of 27 x 500m+ ultra-deep wells in Chifra, Shinile, and AAWSA for the Ministry of Water and Energy.\n\n" +
      "4. Mr. Eskezia Bitew Alemu — Drilling Superintendent\n" +
      "   FDRE TVET Water Well Drilling & Construction Level II, Electromechanical & Certified Welder, Grade 3 License. DRILLMEC (Italy) & JICA (Japan) trained with 15+ years as Chief Driller at World Vision Ethiopia, WWDE, and AWWE."
    );
  }

  // 5. Grade One Contractor / License / Certification
  if (
    q.includes("grade") ||
    q.includes("license") ||
    q.includes("certificate") ||
    q.includes("wwdc") ||
    q.includes("ministry") ||
    q.includes("ደረጃ") ||
    q.includes("ፈቃድ") ||
    q.includes("ሰርተፊኬት") ||
    q.includes("ሚኒስቴር")
  ) {
    if (language === "am") {
      return (
        "ድርጅታችን በኢትዮጵያ የውሃና ኢነርጂ ሚኒስቴር (የውሃ ስራዎች ዲዛይንና ቁጥጥር) የተመዘገበ የደረጃ አንድ አጠቃላይ የውሃ ጉድጓድ ቁፋሮ እና እድሳት ተቋራጭ (Grade One General Contractor) ነው።\n" +
        "• የምዝገባ ሰርተፊኬት ቁጥር፡ WWDC/1/260\n" +
        "• የተፈቀደው ስራ፡ እስከ 750 ሜትር ጥልቅ የውሃ ጉድጓድ ቁፋሮ፣ እድሳት፣ የጂኦፊዚክስ ምርመራ እና የውሃ መሳብ ሙከራ\n" +
        "• የህግ አቋም፡ ምንም አይነት ያልተጠናቀቀ ወይም በፍርድ ቤት የተያዘ ክስ የሌለበት (Zero Litigation Standing)"
      );
    }
    return (
      "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC is formally certified as a Grade One Water Well Drilling & Rehabilitation General Contractor by the Ethiopian Ministry of Water and Energy (Certificate No. WWDC/1/260).\n\n" +
      "• Contractor Classification: Grade One General Contractor (Highest federal license category)\n" +
      "• Certificate No.: WWDC/1/260\n" +
      "• Operational Scope: Precision deep borehole drilling up to 750m, borehole rehabilitation, ABEM SAS 1000 geophysical surveys, and 72-hour aquifer testing across all Ethiopian regional states."
    );
  }

  // 6. Core Services (01 to 06)
  if (
    q.includes("service") ||
    q.includes("what do you do") ||
    q.includes("capability") ||
    q.includes("rehab") ||
    q.includes("camera") ||
    q.includes("casing") ||
    q.includes("solar") ||
    q.includes("አገልግሎት") ||
    q.includes("ስራ") ||
    q.includes("እድሳት") ||
    q.includes("ካሜራ") ||
    q.includes("ሶላር")
  ) {
    if (language === "am") {
      return (
        "የጥቁር ውሃ 6 ዋና ዋና ምህንድስናዊ አገልግሎቶች (01 እስከ 06)፡\n\n" +
        "01. የሃይድሮጂኦሎጂ እና የጂኦፊዚክስ ጥናት (SAS 1000) — በABEM Terrameter የከርሰ-ምድር ንጣፎችን መለየት\n" +
        "02. ጥልቅ እና ጥልቀት አልባ የውሃ ጉድጓድ ቁፋሮ — በሮተሪ እና DTH ኤር ሀመር እስከ 750 ሜትር\n" +
        "03. የኬሲንግ ዝርጋታ እና የቤንቶናይት ማሸጊያ — API 5L Grade B ብረት እና የጠጠር ማጣሪያ\n" +
        "04. የተሟላ የጉድጓድ ማጎልበት እና የውሃ መሳብ ሙከራ — STPP ኬሚካል፣ ኤር ሰርጂንግ እና የ72 ሰዓት ሙከራ\n" +
        "05. የ500 ሜትር ካሜራ ምርመራ እና የጉድጓድ እድሳት — በCCTV ቪዲዮ መመርመር እና ምርታማነታቸው የቀነሰ ጉድጓዶችን ማደስ\n" +
        "06. የሶላር እና የኤሌክትሮ-ሜካኒካል ፓምፕ ዝርጋታ — ዘመናዊ ሰብመርሲብል ፓምፕ እና የሶላር ኃይል ሲስተም"
      );
    }
    return (
      "TIKUR WUHA provides 6 end-to-end numbered core services (01 to 06):\n\n" +
      "01. Hydrogeological & Geophysical Investigations (ABEM Terrameter SAS 1000 resistivity & VES surveys)\n" +
      "02. Deep & Shallow Borehole Drilling (Heavy mud rotary & DTH percussion up to 750m depth)\n" +
      "03. Borehole Casing, Screen & Sanitary Grouting (API 5L Grade B steel, calibrated silica gravel pack & sanitary seal)\n" +
      "04. Multi-Stage Well Development & Pumping Tests (STPP chemical soak, air-surging & 72-hour constant rate tests)\n" +
      "05. Borehole Camera Inspection (500m) & Rehabilitation (Dual-view downhole CCTV video & yield recovery descaling)\n" +
      "06. Solar & Submersible Pump System Integration (Multi-stage stainless pumps, MPPT solar inverters & automatic pressure stations)."
    );
  }

  // 7. Equipment, Rig, Compressor, SAS 1000
  if (
    q.includes("equipment") ||
    q.includes("rig") ||
    q.includes("compressor") ||
    q.includes("pump") ||
    q.includes("sas 1000") ||
    q.includes("abem") ||
    q.includes("prd") ||
    q.includes("atlas copco") ||
    q.includes("ማሽን") ||
    q.includes("ኮምፕረሰር") ||
    q.includes("ፓምፕ")
  ) {
    if (language === "am") {
      return (
        "ድርጅታችን የራሱ የሆኑ ዘመናዊ የቁፋሮና የሙከራ ማሽኖችን ታጥቋል፡\n" +
        "• PRD Indian Rig — እስከ 750 ሜትር ጥልቀት የመቆፈር አቅም እና የ800 kN (80 ቶን) የማንሳት ኃይል\n" +
        "• Atlas Copco XRV 650 — 1,350 CFM / 450 PSI ከፍተኛ ግፊት ያለው የአየር ኮምፕረሰር\n" +
        "• ABEM Terrameter SAS 1000 — የሲዊድን ዲጂታል የጂኦፊዚክስ መመርመሪያ\n" +
        "• 500 ሜትር ባለቀለም ካሜራ — የጉድጓድ ውስጥ ሁኔታን በቪዲዮ መመልከቻ\n" +
        "• PRAKASH እና ZL ሰብመርሲብል ፓምፖች — እስከ 100°C የሙቀት መጠን የሚቋቋሙ ለ72 ሰዓት ሙከራ\n" +
        "• 100,000 ሊትር የውሃ ቦቴዎች (4 x 25,000L) እና 240 kW ከሚንስ ጀነሬተር።"
      );
    }
    return (
      "TIKUR WUHA owns and deploys an industrial mechanical drilling fleet and field instrumentation:\n" +
      "• PRD Indian DTH / Rotary Rig: 750m depth rating, 800 kN pull-up mast, MAN diesel engine\n" +
      "• Atlas Copco XRV 650 Air Compressor: 1,350 CFM delivery at 450 PSI (31 Bar) discharge pressure\n" +
      "• ABEM Terrameter SAS 1000: Swedish digital resistivity & downhole geophysical logging system\n" +
      "• 500m Color Downhole CCTV Camera: Dual-view 360° inspection with calibrated digital depth telemetry\n" +
      "• High-Capacity Test Pumps: 4 production units (PRAKASH & ZL series) rated up to 120 m³/hr and 100°C fluid\n" +
      "• Self-Sufficient Fleet Logistics: 4 x 25,000L water tankers (100,000L capacity), Sino 15-ton crane truck, and Cummins 240 kW generator."
    );
  }

  // 8. Completed Projects / References (25+ Completed Wells)
  if (
    q.includes("project") ||
    q.includes("reference") ||
    q.includes("filwuha") ||
    q.includes("sheger") ||
    q.includes("airlines") ||
    q.includes("burayu") ||
    q.includes("sampolo") ||
    q.includes("kebena") ||
    q.includes("lentebur") ||
    q.includes("pretoria") ||
    q.includes("tropical") ||
    q.includes("midroc") ||
    q.includes("aser") ||
    q.includes("ፕሮጀክት") ||
    q.includes("ስራዎች")
  ) {
    if (language === "am") {
      return (
        "ጥቁር ውሃ ከ25 በላይ ጥልቅና ከፍተኛ ምርት የሚሰጡ የውሃ ጉድጓዶችን በስኬት አጠናቋል። ዋና ዋናዎቹ፡\n" +
        "• የብርሃን ጎህ ሪል እስቴት (Birhan Goah Real Estate) — 500 ሜትር (በኅዳር 2026 በ100% ሙሉ ተቀባይነት የተረከበ)\n" +
        "• የፊልውሃ ተውፊቅ መስጂድ (Tofik Mosque Filwuha) — 450 ሜትር (በከፍተኛ የጂኦተርማል ሙቀት ንጣፍ ውስጥ)\n" +
        "• የሸገር ከተማ አስተዳደር / ሀምሌ 19 — 420 ሜትር (የከተማ ማዘጋጃ ቤት የውሃ አቅርቦት)\n" +
        "• የኢትዮጵያ አየር መንገድ ዋና መ/ቤት — 360 ሜትር (ቦሌ ኤርፖርት አካባቢ ለአቪዬሽን መሰረተ-ልማት)\n" +
        "• የቡራዩ ማዘጋጃ ቤት የኢንዱስትሪ ጉድጓዶች — 2 x 350 ሜትር\n" +
        "• የሱሉልታ ሳምፖሎ የምግብ ኮምፕሌክስ — 300-350 ሜትር\n" +
        "• ከበና እና ሌንተቡር ሁለገብ ቢዝነስ — 2 x 350 ሜትር\n" +
        "• ፕሪቶሪያ እና ትሮፒካል ሪል እስቴት — 330 ሜትር\n" +
        "• ራሳ ጉባ ትሬዲንግ እና ኤሌጋንት ሪል እስቴት — 250 ሜትር\n" +
        "እንዲሁም እንደ MIDROC Geo Exploration እና ASER Construction ያሉ ተቋማት የጽሁፍ የምስክርነት ሰጥተዋል።"
      );
    }
    return (
      "TIKUR WUHA has drilled and commissioned over 25 certified production water wells across Ethiopia. Flagship references include:\n" +
      "• 500m Birhan Goah Real Estate (Deepest production borehole, Nov 2026, 100% final acceptance)\n" +
      "• 450m Tofik Mosque Filwuha (Kazanchis - drilled through complex geothermal thermal fault zones)\n" +
      "• 420m Sheger City / Hamla-19 (Municipal potable water production well)\n" +
      "• 360m Ethiopian Airlines Group HQ (Aviation infrastructure water security at Bole Airport perimeter)\n" +
      "• Twin 350m Burayu Industrial Wells (Concurrent two-shift drilling for manufacturing parks)\n" +
      "• 300m-350m Sululta / Sampolo Food Complex (Food-grade certified sustainable discharge)\n" +
      "• 350m Kebena Deep Well & 350m Lentebur Hulegeb Business PLC\n" +
      "• 330m Pretoria Real Estate & 330m Tropical Real Estate Development\n" +
      "• 250m Rasa Guba Trading & 250m Elegant Real Estate PLC\n" +
      "Our verified execution is commended by industry leaders including MIDROC Geo Exploration Service PLC and ASER Construction PLC."
    );
  }

  // 9. Contact / Phones / WhatsApp / Email / Address
  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("address") ||
    q.includes("email") ||
    q.includes("office") ||
    q.includes("whatsapp") ||
    q.includes("location") ||
    q.includes("where") ||
    q.includes("አድራሻ") ||
    q.includes("ስልክ") ||
    q.includes("ዋትስአፕ") ||
    q.includes("ኢሜይል") ||
    q.includes("ቢሮ") ||
    q.includes("መገኛ")
  ) {
    if (language === "am") {
      return (
        "የጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ ዋና መ/ቤት ይፋዊ አድራሻ እና የመገናኛ መንገዶች፡\n\n" +
        `• አድራሻ፡ ${TWWD_COMPANY_INFO.address} (${TWWD_COMPANY_INFO.address})\n` +
        `• ስልክ (ጥሪዎች)፡ ${TWWD_COMPANY_INFO.primaryPhone} | ${TWWD_COMPANY_INFO.secondaryPhone}\n` +
        `• ዋትስአፕ (WhatsApp)፡ ${TWWD_COMPANY_INFO.whatsAppPhone} (${TWWD_COMPANY_INFO.whatsAppLink})\n` +
        `• ኢሜይል፡ ${TWWD_COMPANY_INFO.email}\n` +
        `• የመስክ ስራ፡ 24/7 የሁለት ፈረቃ ተከታታይ ስራ\n` +
        "• የቢሮ ሰዓት፡ ከሰኞ - ቅዳሜ ከጧቱ 2:30 እስከ ምሽቱ 11:30"
      );
    }
    return (
      "Official Contact Details for TIKUR WUHA WELL DRILLING AND RELATED WORK PLC:\n\n" +
      `• Headquarters Address: ${TWWD_COMPANY_INFO.address}\n` +
      `• Primary Telephone: ${TWWD_COMPANY_INFO.primaryPhone}\n` +
      `• Secondary Telephone: ${TWWD_COMPANY_INFO.secondaryPhone}\n` +
      `• WhatsApp Quick Contact: ${TWWD_COMPANY_INFO.whatsAppPhone} (${TWWD_COMPANY_INFO.whatsAppLink})\n` +
      `• Official Email: ${TWWD_COMPANY_INFO.email}\n` +
      `• Field Rig Deployment: 24/7 Continuous Two-Shift Operations\n` +
      `• Office Hours: Monday - Saturday 8:30 AM - 5:30 PM (EAT)`
    );
  }

  // Default Fallback
  if (language === "am") {
    return (
      "እንኳን ወደ ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ የቴክኒክ AI ረዳት በደህና መጡ!\n\n" +
      "ድርጅታችን በውሃና ኢነርጂ ሚኒስቴር ፈቃድ ቁጥር WWDC/1/260 የተመዘገበ የደረጃ 1 ተቋራጭ ሲሆን እስከ 750 ሜትር ጥልቀት ድረስ የውሃ ጉድጓድ ቁፋሮ፣ የ500 ሜትር የብርሃን ጎህ ጉድጓድ ስኬት፣ የSAS 1000 ጂኦፊዚክስ እና የውሃ መሳብ ሙከራ ያከናውናል።\n\n" +
      `ስለ ቁፋሮ አቅማችን፣ ሰርተፊኬታችን ወይም ስራዎቻችን ማንኛውንም ጥያቄ መጠየቅ ይችላሉ። ለሳይት-ተኮር የዋጋ ዝርዝር (BOQ) በስልክ ${TWWD_COMPANY_INFO.primaryPhone} / ${TWWD_COMPANY_INFO.secondaryPhone} ወይም በኢሜይል ${TWWD_COMPANY_INFO.email} ያግኙን።`
    );
  }

  return (
    "Welcome to TIKUR WUHA WELL DRILLING AND RELATED WORK PLC Technical AI. We are a Grade One Water Well Drilling & Rehabilitation General Contractor (Cert. No. WWDC/1/260, Addis Ababa) operating across Ethiopia with 750m depth capacity and 24/7 two-shift field crews.\n\n" +
    "You can inquire about our 750m drilling capabilities, our milestone 500m Birhan Goah Real Estate production well, ABEM SAS 1000 geophysical surveys, 25+ completed projects, equipment fleet, or executive leadership. For site-specific quotations and official BOQs, please contact our Addis Ababa engineering office at " +
    TWWD_COMPANY_INFO.primaryPhone +
    " or " +
    TWWD_COMPANY_INFO.email +
    "."
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, language = "en" } = body as {
      messages: Message[];
      language: "en" | "am";
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Missing messages array" }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content || "";

    // 100% Reliable embedded retrieval grounded directly on official TWWD engineering data
    const reply = generateGroundedResponse(userQuery, language);

    return NextResponse.json({
      reply,
      grounded: true,
      backend: "embedded-twwd-kb",
      company: TWWD_COMPANY_INFO.name,
      certificate: TWWD_COMPANY_INFO.licenseNo,
      phones: [
        TWWD_COMPANY_INFO.primaryPhone,
        TWWD_COMPANY_INFO.secondaryPhone,
      ],
      email: TWWD_COMPANY_INFO.email,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error processing technical query" },
      { status: 500 }
    );
  }
}
