# TWWD Company Profile & Operational Metrics

> **Source & Provenance:** Derived strictly from `src/lib/twwd-data.ts` (`TWWD_COMPANY_INFO`, `TWWD_METRICS`, `TWWD_PROJECTS`). Approved by the user for the TWWD RAG knowledge base (basis: user confirmation).

## Company Identity & Licensing

- **Company Name:** TIKUR WUHA Well Drilling and Related Work PLC
- **License / Certificate Number:** `WWDC/1/260`
- **Headquarters Address:** Bole Sub-City, Woreda 06, Addis Ababa, Ethiopia

*(Note: The contractor grade classification, issuing authority name, company establishment year, and full Amharic legal company name are not explicitly defined inside `src/lib/twwd-data.ts` and are therefore omitted from this document.)*

## Key Operational Metrics

### Maximum Drilling Rig Capacity (`750m` — Rated Equipment Capacity)
- **Metric Value:** `750m`
- **English Label:** Maximum Drilling Depth
- **Amharic Label:** ከፍተኛ የቁፋሮ ጥልቀት
- **Engineering Distinction:** `750m` (`up to 750 m`) is the **rated drilling depth capacity** of the PRD Truck-Mounted Drilling Rig (`TWWD_EQUIPMENT`), not the deepest borehole completed to date.

### Deepest Completed Borehole (`500m` — Actual Completed Well)
- **Metric Value:** `500m`
- **English Label:** Deepest Completed Borehole
- **Amharic Label:** የተጠናቀቀ ጥልቅ ጉድጓድ
- **Reference Project:** Birhan Goah Real Estate Deep Production Borehole (`500 Meters`, completed `November 2026`, `100% Final Acceptance`).

### Completed Projects Count
- **Metric Value:** `25+`
- **English Label:** Completed Projects
- **Amharic Label:** የተጠናቀቁ ፕሮጀክቶች
- **Portfolio Scope:** `TWWD_PROJECTS` lists 26 completed borehole records ranging from `140 Meters` to `500 Meters` across the locations listed in TWWD_PROJECTS.

### Continuous Field Operations
- **Metric Value:** `24/7`
- **English Label:** Continuous Field Operations
- **Amharic Label:** ተከታታይ የመስክ ሥራ
- **Operations Note:** `TWWD_LEADERSHIP` (Deputy Manager bio) also states that operations support `"continuous two-shift field operations"`.
