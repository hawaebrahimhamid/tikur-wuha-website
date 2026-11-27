import { NextRequest, NextResponse } from "next/server";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

const TWWD_OFFICIAL_KB = `
TIKUR WUHA WELL DRILLING AND RELATED WORK PLC (ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ)
- Contractor Classification: Grade One Water Well Drilling & Rehabilitation General Contractor
- License / Certificate No.: WWDC/1/260 (Ministry of Water and Energy / Water Works Design & Control)
- Headquarters / Location: Addis Ababa, Ethiopia
- Operations: 24/7 Two-Shift Field Drilling Teams
- Maximum Drilling Depth: Up to 750 Meters
- Production Wells Completed: 18+ high-yield production boreholes across Ethiopia
- Core Services:
  1. Deep & Shallow Water Well Drilling (Heavy rotary mud circulation & DTH air hammer percussion up to 750m)
  2. Water Well Rehabilitation & Descaling (High-pressure compressor surging 25-30 bar, chemical screen descaling, yield restoration)
  3. Geophysical Logging & Pumping Tests (ABEM Terrameter SAS 1000 vertical electrical sounding VES, step-drawdown, 72-hour constant rate tests, laboratory water quality testing)
  4. Borehole Construction & Design (API steel/uPVC casing strings, calibrated silica gravel pack envelope, impermeable bentonite sanitary seal)
- Flagship Deep Wells:
  * 450m Filwuha Towfik Mosque Borehole (Kazanchis/Filwuha, Addis Ababa - high-temp geothermal fault zone, crystal clean potable yield)
  * 420m Sheger City Administration Production Well (Sheger City, municipal water supply security)
  * 360m Ethiopian Airlines Group HQ Well (Bole Airport area, critical aviation infrastructure)
- Testimonials & Client References:
  * MIDROC Geo Exploration Service PLC (Exploratory deep well logging and technical hydrogeological rigor)
  * ASER Construction PLC (Industrial water supply wells, rapid two-shift project completion)
- Contact Information:
  * Phone: +251 91 120 4016 / +251 91 168 8345
  * Email: info@tikurwuha.com
  * Office: Addis Ababa, Ethiopia
- PRICING & QUOTATION RULE:
  Strict policy: Under no circumstances provide invented, estimated, or fixed arbitrary prices (e.g., per meter or per well rates). Drilling quotations are strictly site-specific depending on geological lithology, required borehole diameter, casing material, site accessibility, and hydrogeological survey reports. Always direct the client to contact the Tikur Wuha engineering team at +251 91 120 4016 or info@tikurwuha.com for an official site-specific bill of quantities (BOQ) and quotation.
`;

function generateGroundedResponse(userQuery: string, language: "en" | "am"): string {
  const q = userQuery.toLowerCase();

  // Price / Cost Inquiry (STRICT GROUNDING REQUIREMENT)
  const isPriceQuery =
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("rate") ||
    q.includes("quote") ||
    q.includes("how much") ||
    q.includes("birr") ||
    q.includes("ዋጋ") ||
    q.includes("ክፍያ") ||
    q.includes("ብር") ||
    q.includes("ሂሳብ") ||
    q.includes("ግምት");

  if (isPriceQuery) {
    if (language === "am") {
      return (
        "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ በሳይንሳዊ እና ምህንድስናዊ ጥናት ላይ የተመሰረተ ግልፅ አሰራር ይከተላል። " +
        "የቁፋሮ ዋጋ እንደየአካባቢው የመሬት አቀማመጥ (Lithology - ባዝልት፣ ቮልካኒክ ወይም ደለል)፣ የታሰበው የጉድጓድ ጥልቀት (እስከ 750 ሜትር)፣ የኬሲንግ አይነት (ብረት ወይም uPVC) እና የቦታው ርቀት ይለያያል። " +
        "ስለዚህ አስቀድሞ የተዘጋጀ የደፈና ዋጋ አንሰጥም። ለፕሮጀክትዎ ትክክለኛ የዋጋ ዝርዝር (Official BOQ) ለማግኘት እባክዎ የአዲስ አበባ ዋና መ/ቤታችንን በስልክ +251 91 120 4016 / +251 91 168 8345 ወይም በኢሜይል info@tikurwuha.com ያነጋግሩ።"
      );
    }
    return (
      "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC adheres to strict engineering and regulatory standards. " +
      "We do not provide arbitrary or ungrounded per-meter pricing because drilling costs are strictly site-specific. Actual project estimates depend on: " +
      "\n1. Subsurface lithology (basalt, fractured ignimbrite, scoria, or sedimentary formation)" +
      "\n2. Target depth (up to 750m) and casing diameter (8-inch to 20-inch)" +
      "\n3. Casing & screen specifications (API certified steel or high-collapse uPVC)" +
      "\n4. Hydrogeological survey findings and site mobilization logistics." +
      "\n\nTo receive an official, tailored Bill of Quantities (BOQ) and quotation, please contact our engineering office in Addis Ababa directly at +251 91 120 4016 / +251 91 168 8345 or via email at info@tikurwuha.com."
    );
  }

  // Depth / Rig Capacity
  if (
    q.includes("depth") ||
    q.includes("how deep") ||
    q.includes("750") ||
    q.includes("meter") ||
    q.includes("ጥልቀት") ||
    q.includes("ስንት ሜትር") ||
    q.includes("አቅም")
  ) {
    if (language === "am") {
      return (
        "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ ኃ/የተ/የግ/ማ በኢትዮጵያ ውስጥ እስከ 750 ሜትር ጥልቀት ድረስ የመቆፈር አቅም ያለው የደረጃ አንድ (Grade One) ተቋራጭ ነው። " +
        "ቁፋሮው የሚከናወነው በከባድ ሮተሪ ጭቃ ዝውውር (Rotary Mud Circulation) እና በDTH ኤር ሀመር ቴክኖሎጂ ሲሆን፣ በ24/7 የሁለት ፈረቃ ስራ በፍጥነት ይጠናቀቃል።"
      );
    }
    return (
      "TIKUR WUHA possesses heavy-duty rig capacity to drill precision deep water wells up to 750 meters depth. " +
      "We deploy both rotary mud circulation drilling and high-pressure down-the-hole (DTH) air percussion hammer systems, operated 24/7 across two continuous shifts."
    );
  }

  // Grade One / Certification / License
  if (
    q.includes("grade") ||
    q.includes("license") ||
    q.includes("certificate") ||
    q.includes("wwdc") ||
    q.includes("ደረጃ") ||
    q.includes("ፈቃድ") ||
    q.includes("ሰርተፊኬት")
  ) {
    if (language === "am") {
      return (
        "ድርጅታችን በውሃና ኢነርጂ ሚኒስቴር የውሃ ስራዎች ዲዛይንና ቁጥጥር የተመዘገበ የደረጃ አንድ አጠቃላይ የውሃ ጉድጓድ ቁፋሮ እና እድሳት ስራ ተቋራጭ (Grade One General Contractor) ነው። " +
        "የምዝገባ ሰርተፊኬት ቁጥራችን WWDC/1/260 ነው።"
      );
    }
    return (
      "TIKUR WUHA is formally certified as a Grade One Water Well Drilling & Rehabilitation General Contractor by the Ministry of Water and Energy (Certificate No. WWDC/1/260). " +
      "This is the highest federal contractor classification, authorizing deep drilling up to 750m and complex hydrogeological well rehabilitation nationwide."
    );
  }

  // Services
  if (
    q.includes("service") ||
    q.includes("what do you do") ||
    q.includes("rehab") ||
    q.includes("pumping") ||
    q.includes("geophysic") ||
    q.includes("አገልግሎት") ||
    q.includes("ስራ") ||
    q.includes("እድሳት") ||
    q.includes("ምርመራ")
  ) {
    if (language === "am") {
      return (
        "ዋና ዋና አገልግሎቶቻችን የሚከተሉት ናቸው፡\n" +
        "1. ጥልቅ እና ጥልቀት አልባ የውሃ ጉድጓድ ቁፋሮ (እስከ 750 ሜትር)\n" +
        "2. የውሃ ጉድጓድ እድሳት እና ጽዳት (High-pressure compressor surging እና የኬሚካል ስክሪን ጽዳት)\n" +
        "3. የጂኦፊዚክስ ምርመራ (ABEM SAS 1000) እና የውሃ መሳብ ሙከራ (Pumping Test - 72 ሰዓት)\n" +
        "4. የጉድጓድ ግንባታ፣ የኬሲንግ ዝርጋታ እና የቤንቶናይት የብክለት መከላከያ ማሸጊያ (Sanitary Seal)።"
      );
    }
    return (
      "Our core specialized capabilities include:\n" +
      "1. Deep & Shallow Water Well Drilling: Precision drilling up to 750m depth with mud rotary & DTH percussion.\n" +
      "2. Water Well Rehabilitation: Air surging (25-30 bar), chemical descaling, and yield recovery for clogged wells.\n" +
      "3. Geophysical Logging & Pumping Tests: ABEM Terrameter SAS 1000 resistivity logging and 72-hour constant rate aquifer testing.\n" +
      "4. Borehole Construction & Casing Design: API steel & uPVC casing strings, graded silica gravel packing, and sanitary sealing."
    );
  }

  // Pumping test / SAS 1000
  if (
    q.includes("pumping test") ||
    q.includes("pump test") ||
    q.includes("sas 1000") ||
    q.includes("abem") ||
    q.includes("መሳብ") ||
    q.includes("ሙከራ")
  ) {
    if (language === "am") {
      return (
        "የውሃ መሳብ ሙከራ (Pumping Test) የጉድጓዱን ትክክለኛ የማመንጨት አቅም (Safe Yield) ለማረጋገጥ የሚከናወን ሳይንሳዊ ሂደት ነው። " +
        "የStep-drawdown ሙከራ እና እስከ 72 ሰዓታት የሚዘልቅ ተከታታይ የConstant Rate ሙከራ እናከናውናለን። እንዲሁም በABEM Terrameter SAS 1000 የከርሰ-ምድር ንጣፎችን እንለያለን።"
      );
    }
    return (
      "We conduct comprehensive aquifer testing according to international standards, including:\n" +
      "• Step-drawdown tests to determine well efficiency\n" +
      "• 72-hour continuous constant rate pumping tests to establish sustainable aquifer yield and transmissivity\n" +
      "• Recovery monitoring and complete physical/chemical laboratory water quality analysis\n" +
      "• Geophysical resistivity imaging with ABEM Terrameter SAS 1000."
    );
  }

  // Projects / Reference
  if (
    q.includes("project") ||
    q.includes("filwuha") ||
    q.includes("sheger") ||
    q.includes("airlines") ||
    q.includes("midroc") ||
    q.includes("aser") ||
    q.includes("ፕሮጀክት") ||
    q.includes("ስራዎች")
  ) {
    if (language === "am") {
      return (
        "ጥቁር ውሃ ከ18 በላይ ከፍተኛ ምርት የሚሰጡ ጥልቅ የውሃ ጉድጓዶችን አጠናቋል። ጥቂቶቹ፡\n" +
        "• የፊልውሃ ተውፊቅ መስጂድ ጥልቅ ጉድጓድ (450 ሜትር - በሞቃት ጂኦተርማል ንጣፍ ውስጥ)\n" +
        "• የሸገር ከተማ አስተዳደር የውሃ አቅርቦት ጉድጓድ (420 ሜትር)\n" +
        "• የኢትዮጵያ አየር መንገድ ዋና መ/ቤት ጉድጓድ (360 ሜትር)\n" +
        "እንዲሁም እንደ MIDROC Geo Exploration እና ASER Construction ያሉ ታላላቅ ተቋማት የምስክርነት ደብዳቤ ሰጥተዋል።"
      );
    }
    return (
      "We have drilled and commissioned over 18 major deep production wells. Notable references include:\n" +
      "• 450m Filwuha Towfik Mosque Borehole (Addis Ababa - drilled through complex geothermal thermal fault zone)\n" +
      "• 420m Sheger City Administration Municipal Well (High sustained municipal yield)\n" +
      "• 360m Ethiopian Airlines Group HQ Borehole (Aviation infrastructure water security)\n" +
      "Our work is commended by industry leaders including MIDROC Geo Exploration Service PLC and ASER Construction PLC."
    );
  }

  // Contact / Location / Phone
  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("address") ||
    q.includes("email") ||
    q.includes("office") ||
    q.includes("አድራሻ") ||
    q.includes("ስልክ") ||
    q.includes("ቢሮ") ||
    q.includes("መገኛ")
  ) {
    if (language === "am") {
      return (
        "የጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ ዋና መ/ቤት አድራሻ፡\n" +
        "• አድራሻ፡ አዲስ አበባ፣ ኢትዮጵያ\n" +
        "• ስልክ፡ +251 91 120 4016 / +251 91 168 8345\n" +
        "• ኢሜይል፡ info@tikurwuha.com\n" +
        "• የመስክ ስራ፡ 24/7 የሁለት ፈረቃ ዝግጁነት"
      );
    }
    return (
      "Head Office Contact Details for TIKUR WUHA WELL DRILLING AND RELATED WORK PLC:\n" +
      "• Address: Addis Ababa, Ethiopia\n" +
      "• Telephones: +251 91 120 4016 / +251 91 168 8345\n" +
      "• Email: info@tikurwuha.com\n" +
      "• Field Operations: 24/7 Two-Shift Continuous Deployment\n" +
      "• Office Hours: Monday - Saturday 8:30 AM - 5:30 PM (EAT)"
    );
  }

  // Default Fallback
  if (language === "am") {
    return (
      "እንኳን ወደ ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ በደህና መጡ! ድርጅታችን በውሃና ኢነርጂ ሚኒስቴር ፈቃድ ቁጥር WWDC/1/260 የተመዘገበ የደረጃ 1 ተቋራጭ ሲሆን እስከ 750 ሜትር ጥልቀት ድረስ የውሃ ጉድጓድ ቁፋሮ፣ እድሳት፣ የጂኦፊዚክስ (SAS 1000) እና የውሃ መሳብ ሙከራ ያከናውናል።\n" +
      "ስለ ቁፋሮ አቅማችን፣ ሰርተፊኬታችን ወይም ስራዎቻችን ማንኛውንም ጥያቄ መጠየቅ ይችላሉ። ለዋጋ እና ዝርዝር መረጃ በአካል ወይም በስልክ +251 91 120 4016 ያግኙን።"
    );
  }

  return (
    "Welcome to TIKUR WUHA WELL DRILLING AND RELATED WORK PLC technical intelligence. We are a Grade One Water Well Drilling & Rehabilitation General Contractor (License: WWDC/1/260) operating across Ethiopia with 750m depth capacity and 24/7 two-shift crews.\n" +
    "You can ask me about our 750m drilling capabilities, ABEM SAS 1000 geophysical logging, pumping tests, completed wells (Filwuha, Sheger, Ethiopian Airlines), or licensing. For official project BOQs and site-specific quotations, please contact our Addis Ababa engineering office at +251 91 120 4016."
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

    // If an external FastAPI + pgvector microservice is configured, forward query
    const fastApiUrl = process.env.FASTAPI_PGVECTOR_URL;
    if (fastApiUrl) {
      try {
        const response = await fetch(`${fastApiUrl}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages,
            language,
            system_prompt: TWWD_OFFICIAL_KB,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          return NextResponse.json({
            reply: data.reply || data.response,
            grounded: true,
            backend: "fastapi-pgvector",
          });
        }
      } catch (err) {
        console.warn("External FastAPI backend failed, falling back to embedded TWWD engine:", err);
      }
    }

    // High-precision grounded response from TWWD validated knowledge base
    const reply = generateGroundedResponse(userQuery, language);

    return NextResponse.json({
      reply,
      grounded: true,
      backend: "embedded-twwd-kb",
      company: "TIKUR WUHA WELL DRILLING AND RELATED WORK PLC",
      certificate: "WWDC/1/260",
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error processing technical query" },
      { status: 500 }
    );
  }
}
