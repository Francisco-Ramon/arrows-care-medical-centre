# Arrows Care Medical Centre (ACMC) — Content Register
**Document Reference:** CR-2026-10-21  
**Project:** Arrows Care Medical Centre Website  
**Client:** Arrows Care Medical Centre (ACMC)  
**Developer:** Aveniq Integrated Solutions Limited  
**Status:** Pre-Discovery Working Draft  

---

## 1. Principle of Content Integrity
Per the Product Requirements Document (PRD Draft 1.0 §6) and Master Development Prompt §3:
> Hospital-provided content must be retained exactly unless the authorised representative explicitly approves a change. Unclear wording should be flagged for confirmation, not silently corrected. Invented information must never be published as hospital fact.

---

## 2. Supplied Content Register

| Field | Supplied Value | Source | Implementation Status | Notes / Flags |
|---|---|---|---|---|
| **Hospital Name** | `ARROWS CARE MEDICAL CENTRE` | PRD §6.1 | ✅ Implemented verbatim | Featured in header, hero, footer, and metadata. |
| **Short Name** | `ACMC` | PRD §6.5 | ✅ Implemented verbatim | Used in badges and eyebrows. |
| **Tagline** | `We care about lives` | PRD §6.1 | ✅ Implemented verbatim | Featured in hero and footer quotes. |
| **Services Line** | `Out-Patient \| In-Patient \| MCH/ANC \| Family Planning \| Maternity \| Ultrasound \| Laboratory \| Antenatal` | PRD §6.2 | ✅ Implemented verbatim | Split into 8 distinct departmental routes. |
| **Mission** | `To provide accessible patient-centred healthcare with excellence in quality and service.` | PRD §6.3 | ✅ Implemented verbatim | Rendered in hero, About Us, and homepage mission card. |
| **Vision** | `To be the premier provider of affordable and quality healthcare through cutting edge technology.` | PRD §6.4 | ✅ Implemented verbatim | Rendered in About Us and homepage vision card. |
| **Core Values Intro** | `With 'Passion, Respect, Personal care, lifetime partnership' ACMC continuously explores and expands the depth and breadth of healthcare services.` | PRD §6.5 | ✅ Implemented verbatim | Rendered on homepage and About Us page. |
| **Core Value 1** | `Passion: passion for people that promotes customer relation` | PRD §6.5 | ✅ Implemented verbatim | Rendered in values card. |
| **Core Value 2** | `Respect: the workforce and clients are treated with utmost respect in all our undertakings.` | PRD §6.5 | ✅ Implemented verbatim | Rendered in values card. |
| **Core Value 3** | `Ses: quality to the bower of E's(Ethics, Exellence.....)` | PRD §6.5 | ⚠️ Implemented verbatim with Review Flag | **FLAGGED FOR CONFIRMATION**: Preserved exact wording ("Ses", "bower", "Exellence"). Marked for review during the 22 Oct hospital visit. |
| **Telephone** | `0713 998587` | PRD §6.6 | ✅ Implemented as click-to-call (`tel:+254713998587`) | Prominently displayed in header, hero, contact page, and footer. |
| **WhatsApp Action** | Derived from `0713 998587` (`+254713998587`) | PRD §6.6 | ⚠️ Implemented with WhatsApp link | Needs confirmation that this number is actively monitored for WhatsApp. |
| **Email** | `arrowscaremedicalcenter@gmail.com` | PRD §6.6 | ✅ Implemented as click-to-email (`mailto:...`) | Displayed across contact page, footer, and hero info list. |
| **Postal Address** | `P.O.BOX 40333-17 NYANDIWA` | PRD §6.6 | ✅ Implemented clearly as **postal only** | Not treated as a physical street address. |
| **Official Logo** | Emblem with Christian Cross, "CA" monogram, and wordmark | Client upload (21 Oct 2026) | ✅ Cropped and implemented | Cleanly cropped from dark background. Stored at `public/brand/acmc-logo-transparent.png`. |

---

## 3. Pending Information (Intentionally Hidden on Public Site)

Per prompt and PRD instructions, these fields are **not invented** and remain hidden until confirmed by the hospital:

| Field | Current Status | Required Action for Hospital Meeting (22 Oct 2026) |
|---|---|---|
| **Physical Street Address** | ⏳ Pending | Request specific building name, road, town/locality, and landmarks. |
| **Map Coordinates / Pin** | ⏳ Pending | Confirm Google Maps pin or exact coordinates before embedding map. |
| **Operating Hours** | ⏳ Pending | Request official daily hours for general outpatient, inpatient, maternity, and lab. |
| **Emergency Protocols** | ⏳ Pending | Ask if 24/7 emergency dispatch or specific after-hours guidance applies. |
| **Doctor Profiles** | ⏳ Pending | Confirm if doctors directory is in scope; if yes, collect verified credentials & photos. |
| **Department Descriptions** | ⏳ Pending | Obtain hospital-approved descriptions for all 8 departments. |
| **Hospital Background / History** | ⏳ Pending | Confirm founding year, community history, or institutional background if approved. |
| **Social Media Profiles** | ⏳ Pending | Collect verified URLs for official Facebook, Instagram, LinkedIn, or X channels. |
| **Privacy Notice Sign-off** | ⏳ Pending | Hospital administration to review and approve general enquiry privacy text. |
