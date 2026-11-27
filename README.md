# TIKUR WUHA WELL DRILLING AND RELATED WORK PLC
### Grade One Water Well Drilling & Rehabilitation General Contractor
**Certificate No.:** WWDC/1/260  
**Headquarters:** Addis Ababa, Ethiopia  
**Telephones:** +251 91 120 4016 / +251 91 168 8345  
**Email:** info@tikurwuha.com  

---

## 1. Project Overview

This is the enterprise web application for **TIKUR WUHA WELL DRILLING AND RELATED WORK PLC** (ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ), a certified **Grade One Water Well Drilling & Rehabilitation General Contractor** licensed by the Ministry of Water and Energy (WWDC/1/260) in Addis Ababa, Ethiopia.

The platform showcases Tikur Wuha's capabilities:
* **750m Maximum Drilling Depth** using heavy rotary mud circulation and high-pressure down-the-hole (DTH) air percussion hammer systems.
* **18+ Completed Production Wells** including high-profile institutional and municipal projects (450m Filwuha Towfik Mosque, 420m Sheger City Administration, 360m Ethiopian Airlines Group HQ).
* **24/7 Two-Shift Field Operations** for non-stop field drilling, borehole mud conditioning, and accelerated project delivery.
* **Hydrogeological Instrumentation** including ABEM Terrameter SAS 1000 geophysical resistivity logging, 72-hour constant-rate aquifer pumping tests, and high-pressure compressor well rehabilitation (25–30 bar).
* **Floating Bilingual Technical AI Assistant** (English & Amharic) grounded strictly in verified TWWD company hydrogeological records and contact endpoints, refusing arbitrary price inventions and directing clients to formal office BOQ procedures.

---

## 2. Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling & Design System:** Tailwind CSS v4
* **Color Palette:**
  * Deep Groundwater Navy: `#0A1F38`
  * Aquifer Cyan-Teal: `#0E7490` (`#06B6D4`)
  * Engineering Amber: `#D97706` (`#F59E0B`)
  * Crisp Slate: `#F8FAFC`
  * Card Surfaces: `#FFFFFF`
  * Borders: `#E2E8F0`
  * *Note: No plain pitch-black backgrounds are used.*
* **Icons:** Lucide React & inline SVG engineering schematics
* **Backend Chat Architecture:** Next.js API Route (`/api/chat`) with strict local semantic grounding and plug-and-play proxy support for a standalone FastAPI + pgvector microservice (`FASTAPI_PGVECTOR_URL`).

---

## 3. 5-Page Architecture & Route Map

| Route | Page Name | Description |
|---|---|---|
| `/` | **Home Page** | Multi-slide showcase: (1) Soundless hero video with Deep Navy-Teal gradient overlay, (2) Key metrics strip (750m depth, 18+ wells, 24/7 shifts, Grade 1), (3) Core services grid with imagery & schematics, (4) Flagship deep wells & clean contractor testimonial cards, (5) Quote invitation strip. |
| `/about` | **About Us** | Corporate background, Grade One credential (WWDC/1/260), Ministry compliance, two-shift operations philosophy, and safety standards. |
| `/equipment` | **Equipment Fleet** | Specifications of 750m rotary mud & DTH drilling rigs, 25-30 bar air compressors, ABEM SAS 1000 geophysical logging console, and aquifer pumping test setups. |
| `/projects` | **Flagship Projects** | Case studies of the 450m Filwuha Towfik Mosque well, 420m Sheger City well, 360m Ethiopian Airlines well, and reference appraisal summaries from MIDROC Geo Exploration Service PLC and ASER Construction PLC. |
| `/contact` | **Contact & Quotes** | Interactive site-specific drilling quote request form, strict price policy notice, Addis Ababa office address, direct telephone lines, and 24/7 emergency dispatch notice. |
| `/api/chat` | **Technical AI Route** | Grounded question-answering route supporting English & Amharic, with strict rules against inventing ungrounded per-meter drilling costs. |

---

## 4. Media Asset Paths

All static multimedia assets are housed under `public/`:

* **Company Logo:** `public/images/twwd-logo.png`  
  *(A dynamic fallback geometric hydrogeology rig & aquifer SVG is rendered automatically if this image is loading or missing).*
* **Hero Background Video:** `public/videos/drilling-hero.mp4`
* **Hero Video Poster / Rig Image:** `public/images/hero-rig.jpg`
* **Rehabilitation Compressor Asset:** `public/images/compressor-pump.jpg`
* **Geophysical Survey Asset:** `public/images/field-hydrogeology.jpg`
* **Borehole & Casing Design Asset:** `public/images/borehole-design.jpg`

---

## 5. Getting Started & Development

### Prerequisites
* **Node.js:** v18.17+ or v20+
* **npm:** v9+ or v10+

### Installation
Clone or navigate to the project directory:
```bash
cd tikur-wuha-website
npm install
```

### Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the website.

### Production Build
```bash
npm run build
npm run start
```

---

## 6. Optional: Connecting Standalone FastAPI + pgvector Backend

By default, `/api/chat` uses an embedded, strictly grounded hydrogeological rule engine with Amharic & English support. To route to a specialized vector database backend:

1. Create a `.env.local` file:
   ```env
   FASTAPI_PGVECTOR_URL="http://localhost:8000"
   ```
2. The route `/api/chat` will automatically forward user queries to `${FASTAPI_PGVECTOR_URL}/api/chat`. If the external service is unavailable, it gracefully falls back to the embedded TWWD verified knowledge base.

---

## 7. Company Credentials & Licensing

* **Company Name:** TIKUR WUHA WELL DRILLING AND RELATED WORK PLC
* **Amharic:** ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እና ተዛማጅ ስራዎች ኃ/የተ/የግ/ማ
* **Contractor Grade:** Grade One General Water Well Drilling & Rehabilitation Contractor
* **Ministry License:** Certificate No. WWDC/1/260
* **Headquarters:** Addis Ababa, Ethiopia
* **Field Availability:** 24/7 Two-Shift Field Rigs Nationwide
