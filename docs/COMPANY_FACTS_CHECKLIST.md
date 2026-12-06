# TWWD Company Information Verification Register & Checklist

> **Purpose:** Authoritative verification register governing what company information is approved for the TWWD RAG knowledge base (`backend/knowledge_base/`).
> **Source of Truth Policy (User Decision, 2026-12-06):**
> 1. All information in [`src/lib/twwd-data.ts`](../src/lib/twwd-data.ts) is **User Approved for RAG KB** across all seven company domains (company name & license, contact details, services, equipment, projects, leadership, and client testimonials).
> 2. When repository files conflict, **`src/lib/twwd-data.ts` governs**. Conflicting values in `README.md`, `src/app/api/chat/route.ts`, or schematic labels are **excluded** unless separately approved.
> 3. **Verification Basis Note:** Approval for `src/lib/twwd-data.ts` comes from the **user's explicit confirmation**, **not** independent documentary verification (signed completion certificates, physical license inspection, or asset plates were not independently audited by the engineering team).
> 4. **Critical Depth Distinction:** `750 m` is strictly the PRD drilling rig's **rated capacity** (subject to geological and operational conditions); `500 m` is the **deepest completed borehole** claimed by TWWD (`Birhan Goah Real Estate Deep Production Borehole`).
> 5. **Strict Exclusion Rule:** Any additional claim that exists **only outside** `src/lib/twwd-data.ts` and is not explicitly covered by this approval remains **Pending** and **must not be ingested** into the RAG knowledge base unless separately approved.

---

## Status Legend

- **`User Approved for RAG KB`** — Confirmed by the user as accurate from `src/lib/twwd-data.ts`; cleared for Phase 3 knowledge-base ingestion (basis: user confirmation, not independent documentary audit).
- **`Superseded / Excluded`** — Conflicting value from `README.md`, legacy `src/app/api/chat/route.ts`, or UI schematics overridden by `src/lib/twwd-data.ts`; excluded from RAG KB.
- **`Pending Separate Confirmation`** — Appears only outside `src/lib/twwd-data.ts` (even if consistent across other UI files); excluded from RAG KB until explicitly approved.

---

## 1. Approved Source of Truth (`src/lib/twwd-data.ts`) — `User Approved for RAG KB`

### 1.1 Company Identity, License & Operations
| ID | Fact & Approved Value (`src/lib/twwd-data.ts`) | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-01** | **Company Legal Name:** `TIKUR WUHA Well Drilling and Related Work PLC` | `TWWD_COMPANY_INFO.name` (L919) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-02** | **Contractor License / Certificate No.:** `WWDC/1/260` (Grade One Water Well Drilling & Rehabilitation General Contractor — company name & license confirmed by user) | `TWWD_COMPANY_INFO.licenseNo` (L926) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-03** | **Maximum Rig Rated Depth Capacity:** `750m` (`Maximum Drilling Depth`) — **rated rig capacity, NOT deepest drilled borehole** | `TWWD_METRICS` (L848–852) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-04** | **Deepest Completed Borehole:** `500m` (`Deepest Completed Borehole` — `Birhan Goah Real Estate`) | `TWWD_METRICS` (L853–857), `TWWD_PROJECTS` (L178–192) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-05** | **Completed Projects Metric:** `25+` Completed Projects (`TWWD_PROJECTS` lists 26 entries) | `TWWD_METRICS` (L858–862), `TWWD_PROJECTS` (L176–530) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-06** | **Operational Coverage:** `24/7` Continuous Field Operations | `TWWD_METRICS` (L863–867) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

### 1.2 Contact Information (`TWWD_COMPANY_INFO`)
| ID | Fact & Approved Value (`src/lib/twwd-data.ts`) | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-07** | **Primary Telephone:** `+251 98 283 8353` | `TWWD_COMPANY_INFO.primaryPhone` (L920) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-08** | **Secondary Telephone:** `+251 92 027 1858` | `TWWD_COMPANY_INFO.secondaryPhone` (L921) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-09** | **Dedicated WhatsApp (Kept Separate from Main Phones):** `+251 912 221 993` (`https://wa.me/251912221993`) | `TWWD_COMPANY_INFO.whatsAppPhone` / `whatsAppLink` (L922–923) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-10** | **Official Email:** `esmaeloumer42@gmail.com` | `TWWD_COMPANY_INFO.email` (L924) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-11** | **Headquarters Address:** `Bole Sub-City, Woreda 06, Addis Ababa, Ethiopia` | `TWWD_COMPANY_INFO.address` (L925) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

### 1.3 Core Services (`TWWD_CORE_SERVICES`, L874–911)
| ID | Service (English & Amharic) & Description | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-12** | **01. Hydrogeological & Geophysical Investigations** (`የሃይድሮጂኦሎጂና ጂኦፊዚክስ ጥናት`) — Groundwater exploration and subsurface investigations using geophysical methods | `TWWD_CORE_SERVICES[0]` (L875–880) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-13** | **02. Deep & Shallow Borehole Drilling** (`ጥልቅና ጥልቀት አልባ የውሃ ጉድጓድ ቁፋሮ`) — DTH and mud rotary drilling for groundwater development | `TWWD_CORE_SERVICES[1]` (L881–886) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-14** | **03. Borehole Casing & Screen Installation** (`የጉድጓድ ኬሲንግና ስክሪን ዝርጋታ`) — Casing, screen installation and sanitary sealing | `TWWD_CORE_SERVICES[2]` (L887–892) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-15** | **04. Well Development & Pumping Tests** (`የጉድጓድ ማጎልበትና የውሃ መሳብ ሙከራ`) — Well development, discharge measurement and pumping tests | `TWWD_CORE_SERVICES[3]` (L893–898) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-16** | **05. Borehole Camera Inspection & Rehabilitation** (`የጉድጓድ ካሜራ ምርመራና እድሳት`) — Downhole camera inspection and borehole rehabilitation | `TWWD_CORE_SERVICES[4]` (L899–904) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-17** | **06. Solar & Submersible Pump Installation** (`የሶላርና ሰብመርሲብል ፓምፕ ዝርጋታ`) — Solar-powered and submersible groundwater pumping systems | `TWWD_CORE_SERVICES[5]` (L905–910) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

### 1.4 Equipment Fleet & Materials (`TWWD_EQUIPMENT`, L605–840)
| ID | Equipment / Material & Approved Specs (`src/lib/twwd-data.ts`) | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-18** | **PRD Truck-Mounted Drilling Rig** (plus active site/urban/operation entries): **rated drilling depth up to `750 m`**, borehole diameter `6–24 inches`, DTH & mud rotary, integrated compressor, mud pump, hydraulic mast | `TWWD_EQUIPMENT` (L606–660, L697–713, L769–785) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-19** | **PRD Rig Transport Lowbed:** Heavy-haul transport platform for mobilizing the PRD drilling rig | `TWWD_EQUIPMENT` (L625–641) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-20** | **Hydraulic Drill Mast Assembly:** Hydraulic mast, feed assembly, and high-torque rotary head | `TWWD_EQUIPMENT` (L661–677) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-21** | **Cummins Diesel Generator Set:** Cummins industrial diesel engine, **`240 kW`** capacity | `TWWD_EQUIPMENT` (L679–695) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-22** | **Mud Pump & Hydraulic Control System:** High-flow mud pump and centralized wellhead hydraulic controls | `TWWD_EQUIPMENT` (L715–731) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-23** | **Steel Casing & Slotted Screen:** Heavy-wall steel casing and slotted groundwater intake screens | `TWWD_EQUIPMENT` (L733–749) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-24** | **Graded Filter Gravel & Water Supply:** Washed and graded filter gravel and water storage resources for development | `TWWD_EQUIPMENT` (L751–767) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-25** | **Drill String & Rock Bits:** `Threaded Drill Rods` (alloy steel), `Heavy-Duty Drill Pipe Connections` (box threads), `Tungsten Carbide Rock Drill Bit` | `TWWD_EQUIPMENT` (L787–839) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

### 1.5 Completed Borehole Projects (`TWWD_PROJECTS`, 26 Entries, L176–530)
| ID | Project & Approved Specs (`src/lib/twwd-data.ts`) | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-26** | **Birhan Goah Real Estate Deep Production Borehole (`500 Meters`, Deepest Completed Well):** Addis Ababa Periphery / Highland Escarpment, `November 2026`, `100% Final Acceptance`, dense basaltic lava sheets / fractured ignimbrite / confined aquifer | `TWWD_PROJECTS[0]` (L177–192) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-27** | **Flagship Ultra-Deep & Commercial Wells:** `450m Tofik Mosque Filwuha` (`2025`, `100% Final Acceptance`), `420m Sheger City / Hamla-19` (`2025`, `100% Final Acceptance`), `360m Ethiopian Airlines Group HQ` (`2025`, `100% Final Acceptance`), twin `350m Burayu Municipal Industrial Wells #1 & #2`, `350m Sululta / Sampolo Food Complex` + `300m Sampolo Phase 2` | `TWWD_PROJECTS` (L193–282, L388–399) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-28** | **Remaining 18 Portfolio Wells (`140m`–`350m`):** `350m` Kebena & Lentebur Hulegeb; `330m` Pretoria, Tropical & Usman Mosque; `300m` Gihon Hotel, Aliye Mosque & Solomon Simachew; `255m` Al Imran Mosque; `250m` Elegant Real Estate & Rasa Guba; `220m` Huda Engineering; `210m` Bole Commercial Center; `200m` Akaki Logistics; `190m` Legetafo; `180m` Sebeta Agro; `150m` Furi Mosque; `140m` Gelan Warehouse | `TWWD_PROJECTS` (L283–387, L400–529) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

### 1.6 Leadership Team (`TWWD_LEADERSHIP`, L93–170)
| ID | Member & Approved Details (`src/lib/twwd-data.ts`) | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-29** | **1. Mr. Abedela Ahmed Adem** — General Manager (`20+ years` executive leadership, corporate governance, regulatory compliance, institutional strategy) | `TWWD_LEADERSHIP[0]` (L94–111) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-30** | **2. Mr. Esmael Oumer** — Deputy Manager (`15+ years` operational administration, procurement, financial coordination, logistics, two-shift support) | `TWWD_LEADERSHIP[1]` (L112–129) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-31** | **3. Mr. Mohammed Jemal** — Projects General Manager / Project Manager (`20+ years`, B.Sc. Applied Geology — Mekelle University, JICA Groundwater Management, ISS ArcGIS, English/Amharic/Afaan Oromo, led `27 deep-well projects` for the Ministry of Water and Energy across Chifra, Shinile, and AAWSA) | `TWWD_LEADERSHIP[2]` (L130–150) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-32** | **4. Mr. Eskezia Bitew Alemu** — Drilling Superintendent (`15+ years` Chief Driller & Superintendent, FDRE TVET Water Well Drilling & Construction Level II, Electromechanical & Master Welding, Grade 3 License, DRILLMEC Italy & JICA Japan training, background in major water-sector organizations) | `TWWD_LEADERSHIP[3]` (L151–169) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

### 1.7 Client Testimonials (`TWWD_TESTIMONIALS`, L576–599)
| ID | Client & Approved Appraisal (`src/lib/twwd-data.ts`) | Source Location | Verification Basis | Approval Status |
|---|---|---|---|---|
| **A-33** | **MIDROC Geo Exploration Service PLC** (Senior Hydrogeology & Exploration Directorate, Addis Ababa) — English `quote`, Amharic `quoteAm`, `projectHighlight: "Deep exploratory borehole logging & hydrogeological validation"` | `TWWD_TESTIMONIALS[0]` (L577–587) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |
| **A-34** | **ASER Construction PLC** (Project Infrastructure Management, Addis Ababa) — English `quote`, Amharic `quoteAm`, `projectHighlight: "Industrial site water supply & high-rate pumping tests"` | `TWWD_TESTIMONIALS[1]` (L588–598) | User explicit confirmation (not independent doc audit) | `User Approved for RAG KB` |

---

## 2. Conflicting Information Overridden by `src/lib/twwd-data.ts` — `Superseded / Excluded`

*(These conflicting values appear in `README.md`, `src/app/api/chat/route.ts`, or `ServiceVisual.tsx`. Per your explicit instruction, `src/lib/twwd-data.ts` governs and these conflicting values will **not** be ingested.)*

| ID | Topic | Conflicting Value (Excluded) | Superseded By (`twwd-data.ts`) | Approval Status |
|---|---|---|---|---|
| **X-01** | Primary Telephone | `+251 91 120 4016` (`README.md` L5) | `+251 98 283 8353` (`A-07`) | `Superseded / Excluded` |
| **X-02** | Secondary Telephone | `+251 91 168 8345` (`README.md` L5) | `+251 92 027 1858` (`A-08`) | `Superseded / Excluded` |
| **X-03** | Official Email | `info@tikurwuha.com` (`README.md` L6) | `esmaeloumer42@gmail.com` (`A-10`) | `Superseded / Excluded` |
| **X-04** | Headquarters Address | `Addis Ababa, Ethiopia` city-only (`README.md` L4, L114) | `Bole Sub-City, Woreda 06, Addis Ababa, Ethiopia` (`A-11`) | `Superseded / Excluded` |
| **X-05** | Completed Projects Count | `18+ Completed Production Wells` (`README.md` L16) | `25+` (`26` listed) (`A-05`) | `Superseded / Excluded` |
| **X-06** | Sululta / Sampolo Depth | Combined `300m-350m` (`route.ts` L293, L307) | Two separate wells: `350m` & `300m` (`A-27`) | `Superseded / Excluded` |
| **X-07** | Borehole Diameter Range | `8-inch up to 24-inch` (`route.ts` L43) | `6–24 inches` (`A-18`) | `Superseded / Excluded` |
| **X-08** | Casing Materials | `API 5L Grade B steel or high-collapse uPVC` (`route.ts` L54), `uPVC Casing` (`ServiceVisual.tsx` L111) | `Heavy-wall steel casing` & `Slotted groundwater intake screens` (`A-23`) | `Superseded / Excluded` |
| **X-09** | Leadership Extra Qualifiers | `27 x 500m+ ultra-deep wells` (`route.ts` L160), named past employers `World Vision Ethiopia, WWDE, and AWWE` (`route.ts` L162), Amharic titles (`route.ts` L143, L145) | `27 deep-well projects`, `major water-sector organizations`, English titles only (`A-29`–`A-32`) | `Superseded / Excluded` |

---

## 3. Claims Existing Only Outside `src/lib/twwd-data.ts` — `Pending Separate Confirmation`

*(Per your instruction, any additional claim that exists **only outside** `src/lib/twwd-data.ts` and is not explicitly covered by your `twwd-data.ts` approval **must remain pending** and will **not** be ingested into the RAG KB unless separately approved.)*

| ID | Domain | Claim Outside `src/lib/twwd-data.ts` | Source Files | Notes | Approval Status |
|---|---|---|---|---|---|
| **P-01** | Company Profile | Full Amharic company name: `ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ` | `README.md` L12, `route.ts` L40 (`layout.tsx` L24 has partial name) | Not in `twwd-data.ts`; needed if AI replies in Amharic using full Amharic legal name | `Pending Separate Confirmation` |
| **P-02** | Company Profile | `Grade One Water Well Drilling & Rehabilitation General Contractor` + issuing body `Ministry of Water and Energy` | `about/page.tsx` L164, `Footer.tsx` L96, `README.md` L12, `route.ts` L187 | `WWDC/1/260` is in `twwd-data.ts`; issuing Ministry name is outside `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-03** | Company Profile | `Established in July 2024` | `about/page.tsx` L237 | Single-source claim outside `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-04** | Company Profile | `Vision, Mission & 4 Core Values` (`Professionalism / ሙያዊነት`, `Integrity / ታማኝነት`, `Safety / ደህንነት`, `Collaboration / ትብብር`) | `about/page.tsx` L69–98, L258–305 | Single-source statements outside `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-05** | Company Profile | `"Zero Litigation Standing"` | `route.ts` L183 | Legacy `route.ts` legal claim only — recommend omitting unless documented | `Pending Separate Confirmation` |
| **P-06** | Contact / Operations | `Two 12-hour shifts` detail & Office Hours (`Monday – Saturday, 8:30 AM – 5:30 PM` / `EAT`) | `projects/page.tsx` L86, `contact/page.tsx` L374–375, `route.ts` L118, L352 | `24/7` is in `twwd-data.ts`; `12-hour` & office hours are outside `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-07** | Policy / Pricing | No arbitrary fixed per-meter pricing online; final pricing requires site-specific technical scoping / BOQ | `contact/page.tsx` L418–424, `route.ts` L49–61, `README.md` L19 | Core guardrail for Phase 4 chat refusal; outside `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-08** | Equipment | `Atlas Copco XRV 650` (`1,350 CFM · 450 PSI` vs. `31 Bar` vs. `25–30 bar` vs. `25 BAR AIR`) | `about/page.tsx` L115–116, `route.ts` L259, `README.md` L18, `ServiceVisual.tsx` L62 | Conflicting bar/PSI across non-`twwd-data.ts` files | `Pending Separate Confirmation` |
| **P-09** | Equipment | `ABEM Terrameter SAS 1000` geophysical resistivity/logging system (and `Schlumberger Array VES`) | `page.tsx` L59, `layout.tsx` L20, `ServiceVisual.tsx` L90–91, `README.md` L18, `route.ts` L260 | Absent from `TWWD_EQUIPMENT` in `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-10** | Equipment | `500m-rated` borehole camera inspection (`dual-view 360° color CCTV` in `route.ts`) | `about/page.tsx` L120–122, `page.tsx` L137, `route.ts` L261 | `twwd-data.ts` lists camera inspection service (`A-16`) without `500m` or CCTV specs | `Pending Separate Confirmation` |
| **P-11** | Equipment | `100,000-liter dedicated water tankers` (`4 x 25,000L` in `route.ts`), `Sino 15-ton crane truck`, `mobile machine shop` | `equipment/page.tsx` L350–351, `route.ts` L263 | Outside `twwd-data.ts` | `Pending Separate Confirmation` |
| **P-12** | Equipment | `PRD Indian Heavy Rig`, `800 kN (80 ton) pull-up mast`, `MAN diesel engine` | `route.ts` L108, L116, L258 | Legacy `route.ts` only | `Pending Separate Confirmation` |
| **P-13** | Equipment | `PRAKASH & ZL series` test pumps (`4 production units`, `120 m³/hr`, `100°C`) | `route.ts` L252, L262 | Legacy `route.ts` only | `Pending Separate Confirmation` |
| **P-14** | Services | `STPP chemical soak`, `MPPT solar inverters & automatic pressure stations`, general `72-hour constant rate tests` standard | `route.ts` L225, L227 | Legacy `route.ts` only (`72-hour pumping test` appears inside specific project descriptions in `twwd-data.ts`) | `Pending Separate Confirmation` |

---

## 4. Governance Summary for Phase 3 RAG Knowledge Base

1. **Ready for Phase 3 KB Authoring (Next Approved Step):** All facts `A-01` through `A-34` from `src/lib/twwd-data.ts`, preserving the strict distinction between **`750 m` rated rig capacity** and **`500 m` deepest completed borehole**.
2. **Excluded by Conflict (`X-01`–`X-09`):** Never ingest conflicting `README.md`, `route.ts`, or schematic strings.
3. **Excluded Pending Separate Approval (`P-01`–`P-14`):** Do not ingest unless you explicitly confirm them (in particular, confirm if you want `P-01`, `P-02`, `P-06`, `P-07`, `P-08`, `P-09`, `P-10` included or omitted).
4. **Future Audit Reminder:** Because `A-01`–`A-34` are recorded under **user confirmation** rather than independent documentary audit, any future compliance/tender audit should still verify physical certificates (`WWDC/1/260`), completion letters, and equipment plates.
