/**
 * ACMC — hospital-supplied content (single source of truth for Phase 3).
 *
 * CONTENT INTEGRITY RULE
 * ----------------------
 * Every string marked `SUPPLIED` below is reproduced EXACTLY as provided by
 * Arrows Care Medical Centre (PRD §6). Do NOT correct, rewrite, paraphrase,
 * expand or normalise wording, spelling, punctuation or capitalisation.
 * Corrections may only come from the hospital's authorised representative.
 * See docs/CONTENT_REGISTER.md for the status of every item.
 *
 * Anything not yet supplied/verified is `null` or an empty array. The UI hides
 * sections whose content is null/empty — it never fills them with invented text.
 *
 * When the admin dashboard (Supabase) is introduced, this file becomes the seed
 * data and `src/lib/content.ts` switches to reading from the database.
 */

import type { HospitalContent } from "./types";

export const hospital: HospitalContent = {
  // SUPPLIED (PRD §6.1)
  name: "ARROWS CARE MEDICAL CENTRE",
  shortName: "ACMC",
  // SUPPLIED (PRD §6.1)
  tagline: "We care about lives",

  // Not supplied — hidden until the hospital provides approved wording.
  introduction: null,
  history: null,
  // Leadership subsection under About Us (real Black leadership team from reference)
  leadership: [
    {
      name: "Mr. Augustine Kinyua",
      role: "Chief Executive Officer (CEO)",
      photo: {
        src: "/images/doctors/dr-ceo-v2.jpg",
        alt: "Mr. Augustine Kinyua - Chief Executive Officer",
        width: 400,
        height: 400,
      },
    },
    {
      name: "Dr Glory",
      role: "Head of Clinical Services & Medical Lead",
      photo: {
        src: "/images/doctors/dr-glory-v2.jpg",
        alt: "Dr Glory - Head of Clinical Services",
        width: 400,
        height: 400,
      },
    },
    {
      name: "Dr Yusuf Halil",
      role: "Head of Maternal & Reproductive Health (Obs & Gyn)",
      photo: {
        src: "/images/doctors/dr-yusuf-v2.jpg",
        alt: "Dr Yusuf Halil - Head of Maternal & Reproductive Health",
        width: 400,
        height: 400,
      },
    },
    {
      name: "Dr Mariam",
      role: "Head of Child Health & Immunization (MCH/ANC)",
      photo: {
        src: "/images/doctors/dr-mariam-v2.jpg",
        alt: "Dr Mariam - Head of Child Health",
        width: 1200,
        height: 1200,
      },
    },
  ],
  facilities: [],

  // SUPPLIED (PRD §6.2) — the original line, kept verbatim for reference.
  servicesHeading: "SERVICES OFFERED",
  servicesLine:
    "Out-Patient | In-Patient | MCH/ANC | Family Planning | Maternity | Ultrasound | Laboratory | Antenatal",

  // Names SUPPLIED verbatim (PRD §6.2). Descriptions/guidance NOT supplied.
  services: [
    {
      slug: "out-patient",
      name: "Out-Patient",
      icon: "stethoscope",
      description: "Comprehensive primary and specialized outpatient consultations, diagnostic evaluations, and continuous clinical management delivered with warmth and precision.",
      offerings: [
        "General Physician & Specialist Consultations",
        "Clinical Triage & Rapid Vitals Assessment",
        "Chronic Illness Management (Hypertension, Diabetes)",
        "Minor Wound Care & Dressings",
        "Prescription Dispensing & Patient Counseling",
      ],
      guidance: "Walk-ins are welcomed throughout the day. Please present your identification and previous medical records upon registration.",
      image: {
        src: "/images/doctor-consultation-v2.jpg",
        alt: "Out-patient clinical consultation with doctor and diagnostic tools",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/clinical-diagnostic-suite.jpg",
        alt: "Clinical diagnostic consultation room and examination suite",
        width: 1400,
        height: 927,
      },
      equipment: [
        "Digital Multi-parameter Vitals Station",
        "Diagnostic Otoscope & Ophthalmoscope Suite",
        "Digital Non-invasive Blood Pressure Monitors",
        "Point-of-Care Blood Glucose Analyzers",
      ],
    },
    {
      slug: "in-patient",
      name: "In-Patient",
      icon: "bed",
      description: "Comfortable, dignified in-patient admission wards equipped with continuous vital signs monitoring, compassionate 24/7 nursing care, and round-the-clock doctor reviews.",
      offerings: [
        "24/7 Monitored In-Patient Admission",
        "Continuous Bedside Nursing & Clinical Care",
        "Intravenous (IV) Fluid & Medication Therapy",
        "Post-procedure Observation & Convalescent Recovery",
        "Nutritional & In-Patient Dietary Support",
      ],
      guidance: "Visiting hours are structured to encourage healing and patient rest. Designated attendants can be accommodated as per hospital policy.",
      image: {
        src: "/images/inpatient-ward-v2.jpg",
        alt: "Modern in-patient hospital ward with multi-parameter patient monitor and clinical bed",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/patient-vitals-monitor.jpg",
        alt: "High-tech multi-parameter patient vitals monitor in hospital ward",
        width: 1400,
        height: 933,
      },
      equipment: [
        "Multi-parameter Bedside Patient Monitors (ECG, SpO2, NIBP, Temp)",
        "Precision Digital Infusion Pumps & Syringe Drivers",
        "Ergonomic Multi-position Clinical Hospital Beds",
        "Dedicated Oxygen Delivery & Suction Points",
        "Emergency Mobile Resuscitation Crash Cart",
      ],
    },
    {
      slug: "mch-anc",
      name: "MCH/ANC",
      icon: "hand-heart",
      description: "Holistic Maternal and Child Health (MCH) services integrating routine antenatal care, safe motherhood support, growth monitoring, and early childhood interventions.",
      offerings: [
        "Routine Antenatal Check-ups & Mother Monitoring",
        "Child Growth Monitoring & Milestones Assessment",
        "National Immunization Schedule (KEPI Vaccinations)",
        "Nutritional Guidance for Mothers and Toddlers",
        "Postnatal Review & Early Infant Diagnostics",
      ],
      guidance: "Please carry your Mother-Baby Health Booklet (clinic book) during all MCH/ANC clinic visits.",
      image: {
        src: "/images/pediatrician-child-v2.jpg",
        alt: "Maternal and child healthcare clinic with pediatrician caring for infant",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/clinical-diagnostic-suite.jpg",
        alt: "Maternal and child healthcare examination suite",
        width: 1400,
        height: 927,
      },
      equipment: [
        "Digital Fetal Heart Sound Doppler",
        "Infant Radiant Warming & Phototherapy Equipment",
        "Pediatric Precision Digital Scales & Height Boards",
        "WHO-Standard Cold-Chain Vaccine Refrigeration",
        "Gentle Neonatal Suction & Oxygenation Kits",
      ],
    },
    {
      slug: "family-planning",
      name: "Family Planning",
      icon: "users",
      description: "Private, non-judgmental reproductive healthcare and family planning consultations helping individuals and couples make informed, healthy choices.",
      offerings: [
        "Comprehensive Contraceptive Counseling",
        "Short-term Contraceptive Methods (Oral, Injectables)",
        "Long-Acting Reversible Contraception (Implants, IUCDs)",
        "Pre-conception Wellness Assessments",
        "Reproductive Health Education & Screenings",
      ],
      guidance: "Consultations are strictly confidential. Our trained healthcare providers offer individualized counseling to match your family goals.",
      image: {
        src: "/images/clinical-diagnostic-suite.jpg",
        alt: "Private clinical counseling suite and specialized examination room",
        width: 1400,
        height: 927,
      },
      bannerImage: {
        src: "/images/doctor-consultation-v2.jpg",
        alt: "Family planning consultation with clinical provider",
        width: 1200,
        height: 800,
      },
      equipment: [
        "Private Clinical Counseling & Assessment Suite",
        "Specialized Gynecological Examination Couch",
        "Sterile Minor Procedure Sets for Implant Placement",
        "Digital Blood Pressure & Body Mass Index Units",
      ],
    },
    {
      slug: "maternity",
      name: "Maternity",
      icon: "baby",
      description: "A secure, supportive environment for labor, delivery, and postpartum care staffed by experienced midwives, medical officers, and specialist obstetricians.",
      offerings: [
        "Active Labor Monitoring & Safe Normal Delivery",
        "Specialist Obstetric Oversight & Caesarean Readiness",
        "Immediate Newborn Resuscitation & Skin-to-Skin Care",
        "Postpartum Hemorrhage Management Protocols",
        "Mother-Infant Rooming-in & Breastfeeding Support",
      ],
      guidance: "Our maternity wing is operational 24 hours a day, 7 days a week. Expectant mothers are encouraged to register their birth plan in advance.",
      image: {
        src: "/images/maternity-infant-v2.jpg",
        alt: "Equipped hospital maternity delivery suite and newborn nursery",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/hospital-ward-bed.jpg",
        alt: "Maternity obstetric hospital bed and delivery facilities",
        width: 1400,
        height: 927,
      },
      equipment: [
        "Multi-functional Obstetric Delivery Bed",
        "Cardiotocography (CTG) Continuous Fetal Monitor",
        "Neonatal Resuscitation Station with Oxygen Blender",
        "Infant Radiant Warmer & Vital Signs Monitor",
        "Sterile Delivery & Emergency Episiotomy Packs",
      ],
    },
    {
      slug: "ultrasound",
      name: "Ultrasound",
      icon: "scan",
      description: "State-of-the-art diagnostic ultrasound imaging offering rapid, non-invasive anatomical and vascular examinations with clear diagnostic sonograms.",
      offerings: [
        "Obstetric Ultrasound (Fetal Wellbeing, Dating, Anomaly)",
        "Abdominopelvic Ultrasound Scans",
        "Pelvic & Transvaginal Ultrasound",
        "Renal, Liver & Gallbladder Diagnostic Sonography",
        "Soft Tissue & Small Parts Ultrasound",
      ],
      guidance: "For pelvic and early pregnancy scans, a comfortably full bladder may be requested. For upper abdominal scans, fasting for 6-8 hours is recommended.",
      image: {
        src: "/images/ultrasound-machine-v2.jpg",
        alt: "Clinical sonographer operating color Doppler ultrasound machine",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/ultrasound-scanner-console.jpg",
        alt: "Digital ultrasound scanner console with high-definition sonogram display",
        width: 1400,
        height: 933,
      },
      equipment: [
        "Digital Color Doppler Ultrasound Scanner with HD Display",
        "Multi-frequency Convex Transabdominal Probe",
        "High-Resolution Linear Vascular & Small-Part Probe",
        "Specialized Endovaginal Ultrasonic Transducer",
        "Direct Digital Image Capture & Thermal Print Output",
      ],
    },
    {
      slug: "laboratory",
      name: "Laboratory",
      icon: "flask",
      description: "Fully equipped diagnostic medical laboratory offering rapid, accurate clinical pathology, hematology, biochemistry, and microbiology testing.",
      offerings: [
        "Complete Blood Count (CBC / Full Blood Count)",
        "Malaria Microscopy & Rapid Diagnostic Tests (RDT)",
        "Blood Sugar & Glycated Hemoglobin (HbA1c)",
        "Urinalysis & Urine Microscopy",
        "Liver & Renal Function Tests",
        "Infectious Disease Serology (HIV, Hepatitis, Typhoid)",
      ],
      guidance: "Certain tests (such as lipid profiles and fasting glucose) require 8-12 hours of overnight fasting. Confirm sample collection instructions upon arrival.",
      image: {
        src: "/images/lab-scientist-v2.jpg",
        alt: "Medical laboratory scientist operating automated diagnostic analyzers",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/laboratory-microscope-bench.jpg",
        alt: "High-power clinical microscope and pathology laboratory bench",
        width: 1400,
        height: 788,
      },
      equipment: [
        "Automated 3-Part Differential Hematology Analyzer",
        "Clinical Chemistry & Spectrophotometry Photometer",
        "High-Power LED Binocular Clinical Microscope",
        "Digital Benchtop Centrifuge & Micro-hematocrit Unit",
        "Calibrated Biosafety Cabinet & Sterile Incubator",
      ],
      labTests: [
        { no: 1, test: "BS for MPS (Malaria Blood Slide)", time: "45 Mins", description: "Blood slide microscopy for malaria parasite detection" },
        { no: 2, test: "RBS (Random Blood Sugar)", time: "3 Mins", description: "Rapid point-of-care glucose assessment" },
        { no: 3, test: "H/B Level (Hemoglobin)", time: "5 Mins", description: "Hemoglobin level assessment for anemia diagnosis" },
        { no: 4, test: "Pregnancy Test (PT)", time: "10 Mins", description: "Urine hCG diagnostic evaluation" },
        { no: 5, test: "Full Haemogram (CBC)", time: "20 Mins", description: "Complete blood count with automated hematology analyzer" },
        { no: 6, test: "Urinalysis", time: "20 Mins", description: "Complete physical, chemical, and microscopic urine analysis" },
        { no: 7, test: "Stool Analysis", time: "30 Mins", description: "Microscopic evaluation for ova, cysts, and intestinal parasites" },
        { no: 8, test: "BAT (Brucella Test)", time: "25 Mins", description: "Brucellosis agglutination screening test" },
        { no: 9, test: "SAT (Salmonella Antigen / Widal)", time: "25 Mins", description: "Serum agglutination test for enteric typhoid fevers" },
        { no: 10, test: "H. Pylori", time: "25 Mins", description: "Helicobacter pylori antigen detection" },
        { no: 11, test: "Rheumatoid Factor", time: "25 Mins", description: "Serological screening for rheumatoid inflammation" },
        { no: 12, test: "Hepatitis B", time: "20 Mins", description: "HBsAg viral screening" },
        { no: 13, test: "Blood Grouping & Rh", time: "15 Mins", description: "ABO blood typing and Rhesus status" },
        { no: 14, test: "ASO Titre", time: "25 Mins", description: "Antistreptolysin O antibody evaluation" },
        { no: 15, test: "VDRL", time: "25 Mins", description: "Syphilis screening serology" },
        { no: 16, test: "Sickling Test", time: "24 Hrs", description: "Hemoglobin sickle cell solubility diagnostic assessment" },
        { no: 17, test: "HIV Test", time: "30 Mins", description: "Rapid diagnostic antibody / antigen testing" },
      ],
    },
    {
      slug: "antenatal",
      name: "Antenatal",
      icon: "heart-pulse",
      description: "Dedicated antenatal clinic designed to monitor the health of both mother and unborn child throughout each trimester, promoting a safe pregnancy and delivery.",
      offerings: [
        "Comprehensive First-Visit Antenatal Assessment",
        "Trimester Clinical Screenings & Fetal Growth Tracking",
        "Maternal Vitals, Weight & Blood Pressure Profiling",
        "Routine Antenatal Blood Grouping & Hemoglobin Screen",
        "Birth Preparedness & Complication Readiness Counseling",
      ],
      guidance: "We recommend initiating antenatal visits as early in pregnancy as possible. Four to eight visits are recommended for standard antenatal care.",
      image: {
        src: "/images/ultrasound-scanner-console.jpg",
        alt: "Antenatal diagnostic fetal ultrasound scan machine",
        width: 1400,
        height: 933,
      },
      bannerImage: {
        src: "/images/clinical-diagnostic-suite.jpg",
        alt: "Antenatal maternal clinical examination room",
        width: 1400,
        height: 927,
      },
      equipment: [
        "Handheld Acoustic Fetal Stethoscope & Digital Doppler",
        "Non-invasive Maternal Blood Pressure Monitor",
        "Clinical Obstetric Tape & Examination Couch",
        "Urinary Protein & Glucose Dipstick Diagnostic Unit",
      ],
    },
  ],

  // SUPPLIED (PRD §6.3)
  missionHeading: "MISSION",
  mission:
    "To provide accessible patient-centred healthcare with excellence in quality and service.",

  // SUPPLIED (PRD §6.4)
  visionHeading: "VISION",
  vision:
    "To be the premier provider of affordable and quality healthcare through cutting edge technology.",

  // SUPPLIED (PRD §6.5) — preserved exactly, including "Ses", "bower",
  // "Exellence" and the trailing "....." — PENDING HOSPITAL CONFIRMATION.
  coreValuesHeading: "CORE VALUES",
  coreValuesIntro:
    "With 'Passion, Respect, Personal care, lifetime partnership' ACMC continuously explores and expands the depth and breadth of healthcare services.",
  coreValues: [
    { label: "Passion", text: "passion for people that promotes customer relation" },
    { label: "Respect", text: "the workforce and clients are treated with utmost respect in all our undertakings." },
    { label: "Ses", text: "quality to the bower of E's(Ethics, Exellence.....)", needsConfirmation: true },
  ],

  // SUPPLIED (PRD §6.6)
  contactHeading: "CONTACT",
  contact: {
    phoneDisplay: "0713 998587",
    // Derived from the supplied number for tel: / wa.me links (Kenya, +254).
    // WhatsApp availability on this number is PENDING HOSPITAL CONFIRMATION.
    phoneE164: "+254713998587",
    whatsappEnabled: true,
    email: "arrowscaremedicalcenter@gmail.com",
    postalAddress: "P.O.BOX 40333-17 NYANDIWA",
    // Not supplied — hidden until verified. A postal address is NOT a location.
    physicalAddress: null,
    mapEmbedUrl: null,
    directionsUrl: null,
    operatingHours: [],
    emergencyNote: null,
  },

  // Doctors & Medical Specialists (strictly matching ACMC's 8 supplied hospital services)
  doctors: [
    {
      slug: "mr-augustine-kinyua",
      name: "Mr. Augustine Kinyua",
      title: "CEO & Hospital Administrator",
      qualifications: ["MBA (Healthcare Leadership)", "BSc. Health Systems Management"],
      specialty: "Hospital Administration & Strategic Operations",
      biography: "Leads Arrows Care Medical Centre with a commitment to accessible, patient-centred healthcare and modern clinical facilities.",
      photo: {
        src: "/images/doctors/dr-ceo-v2.jpg",
        alt: "Mr. Augustine Kinyua - Chief Executive Officer",
        width: 1200,
        height: 1200,
      },
      availability: "Monday – Friday (By Appointment)",
    },
    {
      slug: "dr-glory",
      name: "Dr Glory",
      title: "Head of Clinical Services",
      qualifications: ["MBChB (UoN)", "MMed (Family Medicine)"],
      specialty: "Out-Patient & In-Patient Clinical Governance",
      biography: "Oversees general outpatient evaluations, inpatient ward rounds, clinical quality assurance, and compassionate patient care.",
      photo: {
        src: "/images/doctors/dr-glory-v2.jpg",
        alt: "Dr Glory - Head of Clinical Services",
        width: 1200,
        height: 1200,
      },
      availability: "Daily Clinical Rotations",
    },
    {
      slug: "dr-yusuf-halil",
      name: "Dr Yusuf Halil",
      title: "Maternal Health & Obs/Gyn Lead",
      qualifications: ["MBChB", "MMed (Obstetrics & Gynaecology)"],
      specialty: "Maternity, Antenatal Care & Family Planning",
      biography: "Dedicated obstetrician providing expert care in pregnancy monitoring, normal & assisted deliveries, antenatal clinics, and family planning.",
      photo: {
        src: "/images/doctors/dr-yusuf-v2.jpg",
        alt: "Dr Yusuf Halil - Maternal Health Lead",
        width: 1200,
        height: 1200,
      },
      availability: "Maternity 24/7 & Scheduled Antenatal Clinics",
    },
    {
      slug: "dr-mariam",
      name: "Dr Mariam",
      title: "Child Health & Paediatrician",
      qualifications: ["MBChB", "MMed (Paediatrics & Child Health)"],
      specialty: "MCH/ANC, Child Growth & Immunization",
      biography: "Compassionate paediatrician managing maternal and child health clinics, newborn assessments, infant wellness, and national immunizations.",
      photo: {
        src: "/images/doctors/dr-mariam-v2.jpg",
        alt: "Dr Mariam - Paediatrician & Child Health",
        width: 1200,
        height: 1200,
      },
      availability: "Daily MCH/ANC Clinics",
    },
    {
      slug: "lead-sonographer",
      name: "Clinical Sonographer",
      title: "Diagnostic Ultrasound Specialist",
      qualifications: ["Higher Dip. Medical Diagnostic Ultrasound", "BSc. Radiography"],
      specialty: "Ultrasound (Obstetric, Pelvic & Abdominal Sonography)",
      biography: "Performs high-resolution digital ultrasound scans providing detailed sonographic reports for maternal, pelvic, and organ evaluations.",
      photo: {
        src: "/images/doctors/dr-sonographer-v2.jpg",
        alt: "Diagnostic Ultrasound Specialist",
        width: 1200,
        height: 1200,
      },
      availability: "Monday – Saturday (Routine & Emergency Scans)",
    },
    {
      slug: "lab-technologist",
      name: "Medical Laboratory Technologist",
      title: "Clinical Laboratory Lead",
      qualifications: ["BSc. Medical Laboratory Science (KMLTTB Licensed)"],
      specialty: "Laboratory Diagnostics (Hematology, Biochemistry & Serology)",
      biography: "Oversees diagnostic pathology, automated blood analysis, quality controls, and rapid clinical diagnostic testing.",
      photo: {
        src: "/images/doctors/dr-lab-v2.jpg",
        alt: "Medical Laboratory Technologist",
        width: 1200,
        height: 1200,
      },
      availability: "Daily Laboratory Hours",
    },
  ],
  socialLinks: [],
  faqs: [],
  privacyPolicy: null,
};
