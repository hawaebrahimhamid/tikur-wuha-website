# TWWD Company-Facts Verification Checklist (Phase 0)

> **Purpose:** Establish a verified, single source of truth before building the RAG knowledge base (`backend/knowledge_base/`).
> **Rule:** `src/lib/twwd-data.ts` is treated only as the **initial reference**, not automatically as the final approved source. **No disputed, unverified, or undocumented facts will be ingested into the RAG vector database until you sign off on them below.**

---

## 1. Confirmed Facts (Consistent Across Primary Codebase Sources)

These facts appear consistently across `src/lib/twwd-data.ts` and the frontend pages with no conflicting values found in the repository. *(Still review to confirm nothing has changed externally.)*

- [ ] **Company Legal Name:** `TIKUR WUHA WELL DRILLING AND RELATED WORK PLC` (`src/lib/twwd-data.ts`, `README.md`)
- [ ] **Amharic Name:** `ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ` (`README.md`, `src/app/api/chat/route.ts`)
- [ ] **Contractor Grade & Certificate No.:** Grade One Water Well Drilling & Rehabilitation General Contractor — Certificate No. `WWDC/1/260` (`twwd-data.ts`, `about/page.tsx`, `page.tsx`, `Footer.tsx`, `README.md`)
- [ ] **WhatsApp Number (Kept Separate from Main Office Phones):** `+251 912 221 993` / `https://wa.me/251912221993` (`twwd-data.ts` lines 922–923, `contact/page.tsx`, `layout.tsx`, `MotionPrimitives.tsx` — formatted with spaces as `+251 91 222 1993` in `layout.tsx`)
- [ ] **Rig Rated Capacity vs. Deepest Completed Borehole (Keep Strictly Distinct):**
  - **Rated Drilling Rig Capacity:** Up to **750 meters** (PRD truck-mounted DTH & mud rotary rig, subject to geological and operational conditions) (`twwd-data.ts` line 616, `about/page.tsx` lines 109 & 491, `page.tsx` line 651)
  - **Deepest Completed Borehole:** **500 meters** (`Birhan Goah Real Estate Deep Production Borehole`) (`twwd-data.ts` lines 178–192, `projects/page.tsx` line 63)
- [ ] **Operational Schedule:** Continuous **24/7** field operations organized around **two 12-hour shifts** (`twwd-data.ts` line 865, `projects/page.tsx` line 86, `contact/page.tsx` line 370)
- [ ] **Cummins Generator Rating:** `Cummins Diesel Generator Set`, **240 kW** (`twwd-data.ts` line 689, `equipment/page.tsx` line 350, `route.ts` line 263)
- [ ] **Core Services (6 Service Areas in `TWWD_CORE_SERVICES`):**
  1. Hydrogeological & Geophysical Investigations
  2. Deep & Shallow Borehole Drilling
  3. Borehole Casing & Screen Installation
  4. Well Development & Pumping Tests
  5. Borehole Camera Inspection & Rehabilitation
  6. Solar & Submersible Pump Installation
- [ ] **Pricing & BOQ Policy:** No arbitrary or fixed per-meter drilling prices are quoted online; quotations depend on geology/lithology, target depth, diameter/casing requirements, site location, and technical evaluation (`contact/page.tsx` lines 418–424, `route.ts` lines 49–61).
- [ ] **Client Testimonials:** Published quotes from `MIDROC Geo Exploration Service PLC` and `ASER Construction PLC` (`twwd-data.ts` lines 576–599).

---

## 2. Disputed Facts (Conflicting Values Found in Repository — Excluded from KB Until Resolved)

Do **not** ingest these items until you specify which value is official:

| Topic | Source A | Source B | Your Decision |
|---|---|---|---|
| **Primary Telephone** | `+251 98 283 8353` (`twwd-data.ts` L920, `page.tsx` L893) | `+251 91 120 4016` (`README.md` L5) | `[ ] Source A` / `[ ] Source B` / `[ ] Other:` |
| **Secondary Telephone** | `+251 92 027 1858` (`twwd-data.ts` L921) | `+251 91 168 8345` (`README.md` L5) | `[ ] Source A` / `[ ] Source B` / `[ ] Other:` |
| **Official Email** | `esmaeloumer42@gmail.com` (`twwd-data.ts` L924) | `info@tikurwuha.com` (`README.md` L6) | `[ ] Source A` / `[ ] Source B` / `[ ] Other:` |
| **Completed Projects Count** | `25+` in `TWWD_METRICS` (`twwd-data.ts` L859) and **26** entries in `TWWD_PROJECTS` | `18+ Completed Production Wells` (`README.md` L16) | `[ ] 25+` / `[ ] 18+` / `[ ] Exact count:` |
| **Headquarters Address** | `Bole Sub-City, Woreda 06, Addis Ababa, Ethiopia` (`twwd-data.ts` L925) | `Addis Ababa, Ethiopia` (`README.md` L4, L114) | `[ ] Full Bole address` / `[ ] City only` |
| **Borehole Diameter Range** | `6–24 inches` (`twwd-data.ts` L617, L653, L708, L780) | `8-inch up to 24-inch` (`route.ts` L43) | `[ ] 6–24"` / `[ ] 8–24"` |
| **Air Compressor Pressure** | `450 PSI` (`about/page.tsx` L116) / `450 PSI (31 Bar)` (`route.ts` L259) | `25–30 bar` (`README.md` L18) | `[ ] 450 PSI (31 bar)` / `[ ] 25–30 bar` / `[ ] Omit bar` |
| **Sululta / Sampolo Depth** | Two separate wells: `350m` (`sululta-sampolo`) & `300m` (`sampolo-phase-2`) (`twwd-data.ts`) | Combined as `300m-350m` (`route.ts` L307) | `[ ] Keep separate` / `[ ] Other:` |

---

## 3. Unverified Facts (Appear Only in Secondary/Legacy Code — Excluded from KB Until Confirmed)

These claims are **not** in `src/lib/twwd-data.ts` (and in most cases not on the main pages), appearing mainly in `src/app/api/chat/route.ts` or single page text blocks:

- [ ] **Company Establishment Date:** `"Established in July 2024"` (`src/app/about/page.tsx` L237 only)
- [ ] **Office Hours:** `"Monday – Saturday, 8:30 AM – 5:30 PM"` (`src/app/contact/page.tsx` L374–375, `route.ts` L352)
- [ ] **PRD Rig Details:** `"PRD Indian Heavy Rig"`, `"800 kN (80 ton) pull-up mast"`, `"MAN diesel engine"` (`route.ts` L108, L116, L258)
- [ ] **Test Pump Brands & Specs:** `"PRAKASH & ZL series"`, `"4 production units"`, `"120 m³/hr"`, `"100°C fluid rating"` (`route.ts` L252, L262)
- [ ] **Water Tanker & Crane Fleet:** `"4 x 25,000L water tankers (100,000L)"` (`equipment/page.tsx` L351 mentions `100,000-liter dedicated water tankers` without truck count; `route.ts` L263 adds `4 x 25,000L` and `"Sino 15-ton crane truck"`)
- [ ] **Well Development Chemical & Casing Materials:** `"STPP chemical soak"`, `"API 5L Grade B steel"`, `"high-collapse uPVC"` (`route.ts` L44, L54, L225; `twwd-data.ts` L742 only states `"Heavy-wall steel casing"`)
- [ ] **72-Hour Pumping Test Scope:** Mentioned in flagship project descriptions in `twwd-data.ts` (e.g., Birhan Goah, Sheger, Tropical Real Estate), while `route.ts` L225 describes `"72-hour constant rate tests"` as a general service standard.
- [ ] **Leadership Extra Details:**
  - Mr. Eskezia Bitew Alemu's named past employers (`World Vision Ethiopia, WWDE, and AWWE` in `route.ts` L162 vs. `"major water-sector organizations"` in `twwd-data.ts` L166).
  - Mr. Mohammed Jemal's 27 Ministry wells described specifically as `500m+` (`route.ts` L160 vs. `27 deep-well projects` in `twwd-data.ts` L144).
  - Amharic executive titles (`ዋና ሥራ አስኪያጅ` for Mr. Abedela Ahmed Adem, `ምክትል ሥራ አስኪያጅ` for Mr. Esmael Oumer in `route.ts` L143, L145).

---

## 4. Facts Requiring Official Company Documentation

Before the AI Assistant states legal, contractual, or audited technical claims publicly, verify these against official TWWD documents:

- [ ] **Ministry Certificate (`WWDC/1/260`):** Verify exact issuing body name (`Ministry of Water and Energy`), registration date, renewal/validity status, and licensed scope on the physical certificate.
- [ ] **Legal Standing Claim:** `"Zero Litigation Standing"` (`route.ts` L183 only) — verify against official legal/audit clearance or **omit** from the KB.
- [ ] **Project Completion & Acceptance Records:** Verify `"100% Final Acceptance"` and dates (`November 2026` for Birhan Goah; `2025` for Tofik Mosque Filwuha, Sheger City / Hamla-19, Ethiopian Airlines Group HQ) and all 26 entries in `TWWD_PROJECTS` against signed completion/handover certificates.
- [ ] **Equipment Asset Plates & Ownership:** Verify exact model numbers and ownership vs. rental status for `PRD Truck-Mounted Rig`, `Atlas Copco XRV 650`, `ABEM Terrameter SAS 1000`, `500m Borehole CCTV Camera`, `Cummins 240 kW Generator`, and any test pumps/tankers.
- [ ] **Leadership CVs & Licenses:** Verify degrees, certifications (`Mekelle University B.Sc.`, `JICA`, `ISS ArcGIS`, `FDRE TVET Level II`, `DRILLMEC`), and exact official titles for all 4 leadership members.
