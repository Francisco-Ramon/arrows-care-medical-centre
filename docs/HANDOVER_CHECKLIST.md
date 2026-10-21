# Arrows Care Medical Centre (ACMC) — Discovery & Handover Checklist
**Prepared for:** 22 October 2026 Client Discovery & Tender Reconciliation Meeting  
**Prepared by:** Aveniq Integrated Solutions Limited  
**Hospital:** Arrows Care Medical Centre (ACMC)  

---

## 1. Tender & Scope Reconciliation

- [ ] **Contracted Scope Confirmation**
  - Clarify whether the tender covers:
    - [x] Public-facing responsive website
    - [ ] Online appointment booking / request form
    - [ ] Doctor and staff directory
    - [ ] CMS / Content management dashboard
    - [ ] Ongoing technical support & maintenance
    - [ ] Professional photography and copywriting
- [ ] **Technical Architecture Sign-off**
  - **Proposed Architecture:** Next.js (App Router, React 19) + Supabase (Postgres, Auth, Storage) hosted on Vercel.
  - **Hosting Accounts:** Hospital to confirm who will own the Vercel and Supabase accounts.
  - **Recurring Costs Disclosed:** Supabase Free Tier initially; optional upgrade to Pro (~$25/mo) if database usage or storage expands. Domain renewal (~KES 1,500/year for `.ke` or `$15/year` for `.com`).

---

## 2. Content & Identity Verification

- [ ] **Hospital Name & Logo**
  - Approved name: `ARROWS CARE MEDICAL CENTRE`
  - Approved tagline: `We care about lives`
  - Official logo: Emblem confirmed and loaded. Confirm high-resolution vector/SVG format if available.
- [ ] **Core Values Wording Confirmation**
  - Current supplied text: `"Ses: quality to the bower of E's(Ethics, Exellence.....)"`
  - Hospital authorised representative to confirm exact intended wording for `"Ses"` and `"bower"`.
- [ ] **Physical Location & Directions**
  - Confirm physical facility address (Town, Road/Street, Landmark).
  - Confirm Google Maps pin coordinates for embedding.
- [ ] **Operating Hours**
  - Confirm Outpatient hours (e.g. 24/7 or specific daily window).
  - Confirm Inpatient / Maternity visiting hours.
  - Confirm Laboratory and Ultrasound operational schedules.
- [ ] **Communication Channels**
  - Confirm `0713 998587` is officially approved for voice calls AND WhatsApp.
  - Confirm `arrowscaremedicalcenter@gmail.com` is actively monitored for incoming enquiries.

---

## 3. Administration & Handover

- [ ] **Administrator Accounts**
  - Appoint designated primary administrator from ACMC staff.
  - Record official administrative email address.
  - Document procedure for password recovery.
- [ ] **Access Mechanism**
  - Documented URL: `/admin/login` (noindex/nofollow).
  - Discreet interface shortcut: Triple-tap on the hospital logo in footer or header.
- [ ] **Content Management Scope**
  - Verify which fields hospital staff require ability to edit:
    - [ ] Operating hours
    - [ ] Service descriptions and guidance
    - [ ] Announcement banners
    - [ ] Doctor profiles and schedules
    - [ ] Contact numbers and email
- [ ] **Compliance & Privacy**
  - General enquiry form must NOT collect clinical data, patient medical history, or diagnosis details.
  - Hospital representative to review and formally approve the public privacy notice.
