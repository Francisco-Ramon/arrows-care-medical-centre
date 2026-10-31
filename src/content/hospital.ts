/**
 * ACMC — hospital-supplied content (single source of truth for Phase 3).
 *
 * CONTENT INTEGRITY RULE
 * ----------------------
 * Content in this file directly reproduces the official ACMC Hospital Profile
 * (authored by Jack Guya, 10/11/2023) and PRD specifications.
 *
 * Location: Nyandiwa Town, Suba-South subcounty, Homa-bay county
 * NHIF Accreditation: NHIF accredited to provide inpatient and outpatient services
 * Core Values: Passion, Respect, 5es: quality to the power of E's
 *   (Ethics, excellence, empowerment, empathy, energy)
 */

import type { HospitalContent } from "./types";

export const hospital: HospitalContent = {
  // OFFICIAL (Hospital Profile p. 1-4)
  name: "ARROWS CARE MEDICAL CENTRE",
  shortName: "ACMC",
  tagline: "We care about lives",

  // OFFICIAL (Hospital Profile p. 4)
  introduction:
    "Arrows Care Medical Centre (ACMC) is a registered healthcare service provider offering its services in Homa-bay county, Suba-South subcounty, Nyandiwa Town. ACMC offers services that include but not limited to; internal medicine, obstetrics, gynecology, rheumatology, dietetics, physiotherapy, dental care and ophthalmology. At ACMC, we believe that attending to our patients’ medical needs enables them to better their lives and hence our customer value proposition statement ‘accessible patient-centered healthcare with excellence in quality and service’.",

  // OFFICIAL (Hospital Profile p. 5 - "Our Story")
  history:
    "Arrows care medical center came to life at a time that affordable quality healthcare that is key in healthcare provision was much in need. The great need and zeal for quality healthcare sired the great idea of putting in place a facility that would provide quality affordable healthcare through cutting edge technology. The maiden idea became actualized in 2018 at a time that there was increasing burden of accessing quality affordable healthcare from a far health care provider.",
  story:
    "Arrows care medical center came to life at a time that affordable quality healthcare that is key in healthcare provision was much in need. The great need and zeal for quality healthcare sired the great idea of putting in place a facility that would provide quality affordable healthcare through cutting edge technology. The maiden idea became actualized in 2018 at a time that there was increasing burden of accessing quality affordable healthcare from a far health care provider.",

  // OFFICIAL (Hospital Profile p. 4)
  nhifAccredited: true,
  nhifNote: "Arrows Care Medical Centre is NHIF accredited to provide inpatient and outpatient services.",

  // Hospital Leadership - Chief Executive Officer (CEO)
  leadership: [
    {
      name: "Dr. Jack Guya",
      role: "Chief Executive Officer (CEO)",
      photo: null,
    },
  ],
  facilities: [],

  // OFFICIAL (Hospital Profile p. 7-8)
  servicesHeading: "SERVICES OFFERED",
  servicesLine:
    "Consultation | Outpatient | Laboratory | Inpatient | Maternity | Pharmacy | Dental | Optical | Operating Theatre | Digital X-Ray",

  services: [
    {
      slug: "consultation",
      name: "Consultant Clinics",
      icon: "stethoscope",
      description:
        "With residential medical officers and Clinical officers, ACMC offers quality consultative healthcare to help inform on the best diagnostic approach to clients seeking services from us and thus right treatment. We also offer specialized clinics such as Diabetic clinic, Dermatology clinic and Optical clinic.",
      offerings: [
        "Residential Medical Officers & Clinical Officers Consultations",
        "Comprehensive Diagnostic Evaluation & Treatment Planning",
        "Specialized Diabetic & Hypertension Clinic",
        "Specialized Dermatology & Skin Care Clinic",
        "Specialized Optical & Dental Clinics",
        "General Clinical Follow-ups & Preventive Healthcare",
      ],
      guidance:
        "Walk-in consultations and scheduled clinic appointments are available daily. Please bring any previous medical records.",
      image: {
        src: "/images/pediatrician-child-v2.jpg",
        alt: "Specialist consultant clinician examining patient at Arrows Care Medical Centre",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/acmc-hospital-building.jpg",
        alt: "Arrows Care Medical Centre Hospital Facility in Nyandiwa Town",
        width: 1280,
        height: 556,
      },
      equipment: [
        "Digital Multi-parameter Vitals Station",
        "Diagnostic Otoscope & Ophthalmoscope Suite",
        "Digital Non-invasive Blood Pressure Monitors",
        "Point-of-Care Blood Glucose Analyzers",
      ],
      subServices: [
        {
          icon: "stethoscope",
          title: "General Medical Consultation",
          description: "Comprehensive clinical evaluations by residential medical officers and clinical officers for adults and children.",
        },
        {
          icon: "heart-pulse",
          title: "Diabetic & Endocrinology Clinic",
          description: "Specialized blood sugar monitoring, insulin therapy, and nutritional management for diabetes patients.",
        },
        {
          icon: "users",
          title: "Dermatology & Skin Clinic",
          description: "Expert diagnosis and clinical treatment for acute and chronic dermatological and skin conditions.",
        },
        {
          icon: "eye",
          title: "Optical / Eye Clinic",
          description: "Comprehensive eye examinations, visual acuity testing, glaucoma screening, and prescription eyewear.",
          link: "/services/optical",
        },
        {
          icon: "tooth",
          title: "Dental Specialist Clinic",
          description: "Professional dental consultations, restorative fillings, ultrasonic scaling, and oral surgery.",
          link: "/services/dental",
        },
        {
          icon: "baby",
          title: "Obstetrics & Gynaecology Clinic",
          description: "Specialized maternal, reproductive, antenatal, and gynaecological consultations and follow-up.",
          link: "/services/maternity",
        },
        {
          icon: "hand-heart",
          title: "Paediatrics & Child Wellness",
          description: "Dedicated child health consultations, growth monitoring, and KEPI immunization schedules.",
          link: "/services/mch-anc",
        },
        {
          icon: "theatre",
          title: "Surgical Consultation Clinic",
          description: "Pre-operative surgical assessments, minor procedure evaluations, and post-operative follow-up.",
          link: "/services/theatre",
        },
        {
          icon: "users",
          title: "Counselling & Wellness Clinic",
          description: "Confidential psychosocial counselling, family planning guidance, and preventive wellness checks.",
          link: "/services/family-planning",
        },
      ],
    },
    {
      slug: "outpatient",
      name: "Outpatient",
      icon: "stethoscope",
      description:
        "ACMC has qualified and experienced doctors and clinical officers to ensure that our patients get the best medical advice and care. We have fully fledged hospital management system to improve speed of service delivery.",
      offerings: [
        "General & Specialist Consultation",
        "Laboratory & Diagnostic Services",
        "Pharmacy & Medication Support",
        "Imaging & Radiology Services",
      ],
      guidance:
        "Outpatient services operate 24/7. Walk-ins are welcomed throughout the day and night.",
      image: {
        src: "/images/outpatient-consultation-kenya.jpg",
        alt: "Doctor consulting with patient at Arrows Care Medical Centre outpatient clinic",
        width: 1376,
        height: 768,
      },
      bannerImage: {
        src: "/images/outpatient-consultation-kenya.jpg",
        alt: "Outpatient clinical reception and consultation at Arrows Care Medical Centre",
        width: 1376,
        height: 768,
      },
      equipment: [
        "Multi-parameter Clinical Vitals Station (ECG, SpO2, NIBP, Temp)",
        "Integrated Hospital Management System (HMS) Digital Health Records",
        "Automated Non-invasive Blood Pressure Diagnostic Monitors",
        "Point-of-Care Blood Glucose & Clinical Screening Unit",
        "Emergency Triage Oxygen & Nebulization Resuscitation Suite",
      ],
      subServices: [
        {
          icon: "stethoscope",
          title: "Consultation",
          description: "General and specialist consultations for adults and children.",
          link: "/services/consultation",
        },
        {
          icon: "flask",
          title: "Laboratory",
          description: "Accurate and timely laboratory diagnostics and testing services.",
          link: "/services/laboratory",
        },
        {
          icon: "baby",
          title: "Maternity Services",
          description: "Comprehensive care for mothers before, during and after delivery.",
          link: "/services/maternity",
        },
        {
          icon: "tooth",
          title: "Dental Services",
          description: "Professional dental care including check-ups, cleaning, fillings and more.",
          link: "/services/dental",
        },
        {
          icon: "users",
          title: "Family Planning",
          description: "Counselling and a range of modern family planning methods.",
          link: "/services/family-planning",
        },
        {
          icon: "heart-pulse",
          title: "Antenatal Care (ANC)",
          description: "Regular check-ups and monitoring for a healthy pregnancy.",
          link: "/services/antenatal",
        },
        {
          icon: "pill",
          title: "Pharmacy",
          description: "Quality and affordable medicines and pharmaceutical products.",
          link: "/services/pharmacy",
        },
        {
          icon: "eye",
          title: "Optical / Eye Clinic",
          description: "Comprehensive eye care and prescription eyewear services.",
          link: "/services/optical",
        },
        {
          icon: "scan",
          title: "Ultrasound & Radiology",
          description: "Advanced imaging services for accurate diagnosis and treatment.",
          link: "/services/ultrasound",
        },
        {
          icon: "xray",
          title: "Digital X-Ray & Imaging",
          description: "High-quality digital imaging for faster, more accurate results.",
          link: "/services/x-ray",
        },
        {
          icon: "theatre",
          title: "Operating Theatre",
          description: "Safe and modern theatre facilities for various surgical procedures.",
          link: "/services/theatre",
        },
        {
          icon: "hand-heart",
          title: "MCH / Child Wellness",
          description: "Child immunization, growth monitoring and overall wellness services.",
          link: "/services/mch-anc",
        },
      ],
    },
    {
      slug: "laboratory",
      name: "Laboratory",
      icon: "flask",
      description:
        "The hospital laboratory offers all basic and special laboratory investigations.",
      offerings: [
        "Malaria Blood Slide Microscopy (BS for MPS) & RDT",
        "Random & Fasting Blood Sugar (RBS)",
        "Full Haemogram (Complete Blood Count / CBC)",
        "Urinalysis & Complete Stool Analysis",
        "Serology & Infectious Diseases (BAT, SAT/Widal, H. Pylori, Hep B, VDRL, HIV)",
        "Rheumatoid Factor, ASO Titre & Sickling Test",
        "Blood Grouping & Rhesus Status",
      ],
      guidance:
        "Most routine laboratory results are delivered within 3 to 45 minutes as listed in our turnaround time charter.",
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
        { no: 1, test: "BS FOR MPS", price: "Available at Reception", time: "45 Mins", description: "Blood slide microscopy for malaria parasite detection" },
        { no: 2, test: "RBS", price: "Available at Reception", time: "3 Mins", description: "Rapid random blood sugar glucose assessment" },
        { no: 3, test: "H/B LEVEL", price: "Available at Reception", time: "5 Mins", description: "Hemoglobin level assessment for anemia diagnosis" },
        { no: 4, test: "PREGNANCY TEST", price: "Available at Reception", time: "10 Mins", description: "Urine hCG diagnostic evaluation" },
        { no: 5, test: "FULL HAEMOGRAM", price: "Available at Reception", time: "20 Mins", description: "Complete blood count with automated hematology analyzer" },
        { no: 6, test: "URINALYSIS", price: "Available at Reception", time: "20 Mins", description: "Complete physical, chemical, and microscopic urine analysis" },
        { no: 7, test: "STOOL ANALYSIS", price: "Available at Reception", time: "30 Mins", description: "Microscopic evaluation for ova, cysts, and intestinal parasites" },
        { no: 8, test: "BAT (BRUCELLA TEST)", price: "Available at Reception", time: "25 Mins", description: "Brucellosis agglutination screening test" },
        { no: 9, test: "SAT", price: "Available at Reception", time: "25 Mins", description: "Salmonella antigen / Widal test for enteric fevers" },
        { no: 10, test: "H PYLORI", price: "Available at Reception", time: "25 Mins", description: "Helicobacter pylori antigen detection" },
        { no: 11, test: "RUMATOID FACTOR", price: "Available at Reception", time: "25 Mins", description: "Serological screening for rheumatoid inflammation" },
        { no: 12, test: "HEPATITIS B", price: "Available at Reception", time: "20 Mins", description: "HBsAg viral screening" },
        { no: 13, test: "BLOOD GROUPING & RH", price: "Available at Reception", time: "15 Mins", description: "ABO blood typing and Rhesus status" },
        { no: 14, test: "ASO TITRE", price: "Available at Reception", time: "25 Mins", description: "Antistreptolysin O antibody evaluation" },
        { no: 15, test: "VDRL", price: "Available at Reception", time: "25 Mins", description: "Syphilis screening serology" },
        { no: 16, test: "SICKLING TEST", price: "Available at Reception", time: "24 Hrs", description: "Hemoglobin sickle cell solubility diagnostic assessment" },
        { no: 17, test: "HIV TEST", price: "Available at Reception", time: "30 Mins", description: "Rapid diagnostic antibody / antigen testing" },
      ],
    },
    {
      slug: "inpatient",
      name: "Inpatient",
      icon: "bed",
      description:
        "With personalized care for every patient, we strive to ensure the recovery process is quickened through right diet and medication. With residential service providers, emergency is responded to instantly.",
      offerings: [
        "Personalized Inpatient Ward Admission & Care",
        "Instant Emergency Response with Residential Providers",
        "Therapeutic Diet & Clinical Nutrition Support",
        "Continuous Vital Signs & Bedside Nursing Oversight",
        "Intravenous Medication & Fluid Management",
      ],
      guidance:
        "Visiting hours and admission guidelines prioritize calm, quiet healing and patient comfort.",
      image: {
        src: "/images/inpatient-ward-v2.jpg",
        alt: "Modern in-patient hospital ward with patient care bed and monitoring equipment",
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
      subServices: [
        {
          icon: "bed",
          title: "General & Private Inpatient Wards",
          description: "Comfortable, hygienic inpatient wards with 24/7 residential medical officers and nursing care.",
        },
        {
          icon: "baby",
          title: "Maternity & Skilled Delivery Wing",
          description: "24-hour maternity admission, labor monitoring, safe childbirth, and postnatal inpatient recovery.",
          link: "/services/maternity",
        },
        {
          icon: "theatre",
          title: "Operating Theatre & Post-Op Recovery",
          description: "Sterile surgical suite for major and minor inpatient surgeries with dedicated PACU recovery.",
          link: "/services/theatre",
        },
        {
          icon: "heart-pulse",
          title: "24/7 Emergency & Acute Admission",
          description: "Immediate residential clinician response, resuscitation, oxygen therapy, and stabilization.",
        },
        {
          icon: "hand-heart",
          title: "Inpatient Nutrition & Dietetics",
          description: "Tailored therapeutic diets and clinical nutrition plans designed to accelerate patient recovery.",
        },
        {
          icon: "pill",
          title: "Inpatient Pharmacy & IV Therapy",
          description: "Round-the-clock ward medication dispensing, intravenous infusions, and clinical pharmacology.",
          link: "/services/pharmacy",
        },
        {
          icon: "flask",
          title: "Bedside Laboratory Diagnostics",
          description: "Rapid inpatient blood work, hematology, and clinical chemistry for continuous treatment monitoring.",
          link: "/services/laboratory",
        },
        {
          icon: "xray",
          title: "Inpatient Radiology & Ultrasound",
          description: "Priority digital X-ray and diagnostic ultrasound imaging for admitted ward patients.",
          link: "/services/x-ray",
        },
        {
          icon: "users",
          title: "Physiotherapy & Ward Rehabilitation",
          description: "Bedside physical therapy and mobility rehabilitation for post-surgical and medical inpatients.",
        },
      ],
    },
    {
      slug: "maternity",
      name: "Maternity",
      icon: "baby",
      description:
        "Mothers are the future carriers and therefore we provide skilled labor to help in the continuity of life by reducing maternal deaths.",
      offerings: [
        "Skilled Labor & Dignified Normal Deliveries",
        "Active Maternal & Fetal Intrapartum Monitoring",
        "Neonatal Resuscitation & Immediate Postnatal Care",
        "Obstetrics & Gynecology Clinical Care",
        "Mother & Baby Wellness and Breastfeeding Support",
      ],
      guidance:
        "Our maternity wing is open 24 hours daily with skilled midwives and doctors on duty.",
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
      slug: "pharmacy",
      name: "Pharmacy",
      icon: "pill",
      description:
        "Manned by highly qualified professional staff to deliver effective services to both inpatient and out patient clients to dispense quality medicines at affordable prices.",
      offerings: [
        "Dispensing Quality Medicines at Affordable Prices",
        "Inpatient & Outpatient Prescription Dispensing",
        "Patient Medication Counseling & Adherence Support",
        "Chronic Medication Management (Hypertension, Diabetes)",
        "Quality-Controlled & Temperature-Monitored Drug Storage",
      ],
      guidance:
        "Please present your doctor's prescription when collecting medications. Our pharmacists are available to answer all dosage questions.",
      image: {
        src: "/images/pharmacy-dispensary.jpg",
        alt: "Arrows Care Medical Centre pharmacy dispensary and pharmaceutical stocks",
        width: 1400,
        height: 788,
      },
      bannerImage: {
        src: "/images/pharmacy-dispensary.jpg",
        alt: "Hospital pharmacy dispensary and medicine consultation counter",
        width: 1400,
        height: 788,
      },
      equipment: [
        "Temperature-controlled Pharmaceutical Storage Refrigerator",
        "Electronic Prescription Verification System",
        "Precision Pharmaceutical Counting & Measuring Equipment",
        "Secure Controlled Substance Storage Safe",
      ],
    },
    {
      slug: "dental",
      name: "Dental",
      icon: "tooth",
      description:
        "With the rising need for effective care of the tooth, we avail the better option for tooth care and treatment to the clients at the facility through cutting edge technology and modern equipment.",
      offerings: [
        "Comprehensive Dental Examination & Diagnosis",
        "Tooth Extractions & Pain Relief Procedures",
        "Dental Scaling, Polishing & Oral Hygiene Therapy",
        "Dental Fillings & Restorative Tooth Care",
        "Preventive Oral Health Education for Adults & Children",
      ],
      guidance:
        "Routine dental check-ups are recommended every 6 months to maintain optimal oral health.",
      image: {
        src: "/images/dental-care-african.jpg",
        alt: "Black African dentist and clinical assistant performing dental examination with modern operatory machine",
        width: 1600,
        height: 1066,
      },
      bannerImage: {
        src: "/images/dental-clinic-equipment.jpg",
        alt: "Modern multi-position clinical dental operatory suite and precision instrumentation",
        width: 1400,
        height: 933,
      },
      equipment: [
        "Castellini Ergonomic Multi-position Hydraulic Dental Operatory Chair",
        "High-Speed Fiber-Optic LED Dental Handpiece & Turbine Suite",
        "Piezoelectric Ultrasonic Dental Scaler & Air Polisher",
        "Hospital Class B Autoclave Sterilizer for Surgical Dental Sets",
        "Intraoral Digital Imaging Sensor & Electronic Apex Locator",
      ],
    },
    {
      slug: "optical",
      name: "Optical",
      icon: "eye",
      description:
        "We offer timely solution to vision and eye related problems through skilled ophthalmologist with the right expertise.",
      offerings: [
        "Visual Acuity & Refraction Testing",
        "Diagnosis and Management of Common Eye Conditions",
        "Screening for Cataracts, Glaucoma & Diabetic Retinopathy",
        "Prescription Eyeglasses & Corrective Lenses",
        "Ocular Foreign Body Removal & Emergency Eye Care",
      ],
      guidance:
        "Scheduled eye clinics and walk-in visual assessments are available. Bring any existing eyeglasses with you.",
      image: {
        src: "/images/optical-clinic-kenya.jpg",
        alt: "Kenyan ophthalmologist examining Kenyan patient using an advanced ophthalmic slit lamp microscope machine",
        width: 1600,
        height: 890,
      },
      bannerImage: {
        src: "/images/optical-eye-care.jpg",
        alt: "Advanced optical slit lamp examination suite and ophthalmic vision equipment",
        width: 1400,
        height: 788,
      },
      equipment: [
        "High-Precision Binocular Slit Lamp Biomicroscope with Slit Projector",
        "Digital Computerized Auto-Refractor & Keratometer Unit",
        "Non-Contact Ocular Tonometer for Glaucoma Pressure Testing",
        "Direct & Indirect Clinical Ophthalmoscope Examination Sets",
        "Snellen High-Definition Digital Visual Acuity Projection System",
      ],
    },
    {
      slug: "family-planning",
      name: "Family Planning",
      icon: "users",
      description:
        "Private, non-judgmental reproductive healthcare and family planning consultations helping individuals and couples make informed, healthy choices.",
      offerings: [
        "Comprehensive Contraceptive Counseling",
        "Short-term Contraceptive Methods (Oral, Injectables)",
        "Long-Acting Reversible Contraception (Implants, IUCDs)",
        "Pre-conception Wellness Assessments",
        "Reproductive Health Education & Screenings",
      ],
      guidance:
        "Consultations are strictly confidential. Our trained healthcare providers offer individualized counseling to match your family goals.",
      image: {
        src: "/images/maternity-infant-v2.jpg",
        alt: "Mother and child receiving family health and reproductive wellness care",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/acmc-hospital-building.jpg",
        alt: "Private clinical counseling suite and consultation room",
        width: 1280,
        height: 556,
      },
      equipment: [
        "Private Clinical Counseling & Assessment Suite",
        "Specialized Gynecological Examination Couch",
        "Sterile Minor Procedure Sets for Implant Placement",
        "Digital Blood Pressure & Body Mass Index Units",
      ],
    },
    {
      slug: "antenatal",
      name: "Antenatal",
      icon: "heart-pulse",
      description:
        "Dedicated antenatal clinic designed to monitor the health of both mother and unborn child throughout each trimester, promoting a safe pregnancy and delivery.",
      offerings: [
        "Comprehensive First-Visit Antenatal Assessment",
        "Trimester Clinical Screenings & Fetal Growth Tracking",
        "Maternal Vitals, Weight & Blood Pressure Profiling",
        "Routine Antenatal Blood Grouping & Hemoglobin Screen",
        "Birth Preparedness & Complication Readiness Counseling",
      ],
      guidance:
        "We recommend initiating antenatal visits as early in pregnancy as possible. Four to eight visits are recommended for standard antenatal care.",
      image: {
        src: "/images/antenatal-care-v3.jpg",
        alt: "African healthcare worker performing clinical antenatal ultrasound scan for an African mother",
        width: 1400,
        height: 933,
      },
      bannerImage: {
        src: "/images/ultrasound-scanner-console.jpg",
        alt: "High-definition diagnostic ultrasound scanner console",
        width: 1400,
        height: 933,
      },
      equipment: [
        "Handheld Acoustic Fetal Stethoscope & Digital Doppler",
        "Non-invasive Maternal Blood Pressure Monitor",
        "Clinical Obstetric Tape & Examination Couch",
        "Urinary Protein & Glucose Dipstick Diagnostic Unit",
      ],
    },
    {
      slug: "mch-anc",
      name: "MCH/ANC",
      icon: "hand-heart",
      description:
        "Holistic Maternal and Child Health (MCH) services integrating routine antenatal care, safe motherhood support, growth monitoring, and early childhood interventions.",
      offerings: [
        "Routine Antenatal Check-ups & Mother Monitoring",
        "Child Growth Monitoring & Milestones Assessment",
        "National Immunization Schedule (KEPI Vaccinations)",
        "Nutritional Guidance for Mothers and Toddlers",
        "Postnatal Review & Early Infant Diagnostics",
      ],
      guidance:
        "Please carry your Mother-Baby Health Booklet (clinic book) during all MCH/ANC clinic visits.",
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
      ],
    },
    {
      slug: "ultrasound",
      name: "Ultrasound",
      icon: "scan",
      description:
        "State-of-the-art diagnostic ultrasound imaging offering rapid, non-invasive anatomical and vascular examinations with clear diagnostic sonograms.",
      offerings: [
        "Obstetric Ultrasound (Fetal Wellbeing, Dating, Anomaly)",
        "Abdominopelvic Ultrasound Scans",
        "Pelvic & Transvaginal Ultrasound",
        "Renal, Liver & Gallbladder Diagnostic Sonography",
        "Soft Tissue & Small Parts Ultrasound",
      ],
      guidance:
        "For pelvic and early pregnancy scans, a comfortably full bladder may be requested. For upper abdominal scans, fasting for 6-8 hours is recommended.",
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
      slug: "theatre",
      name: "Operating Theatre",
      icon: "theatre",
      description:
        "ACMC features an advanced operating theatre suite equipped for both major and minor surgical procedures. Our sterile surgical environment is staffed by certified surgeons, anesthetists, and theatre nurses dedicated to clinical precision, patient safety, and compassionate post-operative care.",
      offerings: [
        "General surgery (hernia, gallbladder, appendix)",
        "Plastic and reconstructive surgery",
        "Orthopaedic surgery (fractures, joint procedures)",
        "Laparoscopic (minimally invasive) surgery",
        "Gynaecological & Obstetric surgery (C-section, fibroids)",
        "Trauma and emergency surgery",
        "Urological surgical procedures",
        "Paediatric surgical procedures",
        "ENT surgery (ear, nose, throat)",
        "Day case and short stay procedures",
      ],
      guidance:
        "Pre-operative assessment, monitoring and post-operative care are coordinated with your attending surgical team. 24/7 emergency treatment support is available for acute surgical needs.",
      image: {
        src: "/images/theatre-surgical-team-acmc.jpg",
        alt: "ACMC surgical team performing an operation in the operating theatre",
        width: 1280,
        height: 720,
      },
      bannerImage: {
        src: "/images/theatre-surgical-team-acmc.jpg",
        alt: "ACMC surgical team in sterile operating theatre",
        width: 1280,
        height: 720,
      },
      equipment: [
        "Multi-position Surgical Operating Table",
        "Ceiling-mounted Surgical Lights",
        "Anaesthesia Workstation",
        "Electrosurgical & Diathermy Units",
      ],
    },
    {
      slug: "x-ray",
      name: "Digital X-Ray & Imaging",
      icon: "xray",
      description:
        "Our digital radiography unit delivers fast, high-resolution diagnostic imaging with minimal radiation exposure. ACMC provides comprehensive skeletal, chest, abdominal, and trauma imaging to support rapid clinical diagnosis and orthopedic care.",
      offerings: [
        "Digital Chest Radiography (Respiratory & Cardiac Evaluation)",
        "Skeletal & Bone Fracture Imaging (Extremities, Spine, Pelvis)",
        "Abdominal & Soft Tissue Diagnostic Radiographs",
        "Trauma, Emergency & Orthopedic Diagnostic Imaging",
        "Instant Digital Image Processing & Reporting",
        "Low-Dose Pediatric & Adult Radiography Protocols",
      ],
      guidance:
        "Most digital X-ray scans require no prior preparation. Please inform our radiography team if there is any chance of pregnancy before the scan.",
      image: {
        src: "/images/xray-radiography-african.jpg",
        alt: "Qualified medical radiographer conducting digital X-ray diagnostic scan with patient",
        width: 1600,
        height: 1066,
      },
      bannerImage: {
        src: "/images/digital-xray-machine.jpg",
        alt: "High-frequency digital X-ray radiography system with ceiling-suspended tube and detector",
        width: 1400,
        height: 933,
      },
      equipment: [
        "High-Frequency Digital Radiography (DR) X-Ray Generation System",
        "High-Resolution Cesium Iodide Flat-Panel Digital Image Detector",
        "Heavy-Duty Multi-Directional Radiographic Examination Table & Wall Bucky",
        "Digital PACS Diagnostic Workstation with Image Processing Software",
        "Comprehensive Lead-Lined Radiation Safety & Personal Protective Shielding",
      ],
    },
    {
      slug: "cardiac-program",
      name: "Cardiac Program",
      icon: "heart-pulse",
      description:
        "Comprehensive cardiovascular screening, hypertension management, diagnostic electrocardiography (ECG), and heart health care delivered by experienced clinicians using modern cardiac monitoring technology.",
      offerings: [
        "Cardiovascular Risk Screening & Specialist Consultation",
        "Resting & Diagnostic Electrocardiography (ECG)",
        "Hypertension & Heart Failure Management Clinic",
        "Cardiac Ultrasound & Doppler Vascular Assessment",
        "Lipid Profile & Cardiac Biomarker Laboratory Testing",
      ],
      guidance:
        "Walk-in blood pressure checks, ECG evaluations, and scheduled cardiac clinic follow-ups are available daily.",
      image: {
        src: "/images/patient-vitals-monitor.jpg",
        alt: "Cardiac telemetry and multi-parameter heart monitoring at Arrows Care Medical Centre",
        width: 1400,
        height: 933,
      },
      bannerImage: {
        src: "/images/patient-vitals-monitor.jpg",
        alt: "Cardiac monitoring and ECG unit at Arrows Care Medical Centre",
        width: 1400,
        height: 933,
      },
      equipment: [
        "Multi-Channel Digital Electrocardiograph (ECG) Machine",
        "Continuous Hemodynamic & Cardiac Telemetry Monitors",
        "Color Doppler Cardiac & Vascular Ultrasound System",
        "Automated Non-Invasive Blood Pressure (NIBP) Stations",
      ],
      subServices: [
        {
          icon: "heart-pulse",
          title: "Cardiac Consultation & Screening",
          description: "Comprehensive cardiovascular evaluation, blood pressure profiling, and preventive heart checks.",
          link: "/services/consultation",
        },
        {
          icon: "scan",
          title: "Electrocardiography (ECG) & Telemetry",
          description: "Digital resting ECG and continuous rhythm monitoring for early detection of cardiac conditions.",
        },
        {
          icon: "scan",
          title: "Cardiac & Vascular Ultrasound",
          description: "Non-invasive ultrasound and Doppler vascular imaging for accurate heart and circulation assessment.",
          link: "/services/ultrasound",
        },
        {
          icon: "flask",
          title: "Lipid Profile & Cardiac Lab",
          description: "Cholesterol, blood glucose, and cardiovascular biomarker testing with rapid turnaround times.",
          link: "/services/laboratory",
        },
        {
          icon: "pill",
          title: "Hypertension & Heart Medication",
          description: "Ongoing antihypertensive and cardiovascular therapy supported by our clinical pharmacy.",
          link: "/services/pharmacy",
        },
        {
          icon: "hand-heart",
          title: "Cardiac Nutrition & Lifestyle Care",
          description: "Heart-healthy dietetics counselling, weight management, and structured rehabilitation support.",
        },
      ],
    },
    {
      slug: "telemedicine",
      name: "Telemedicine",
      icon: "stethoscope",
      description:
        "Connect with Arrows Care Medical Centre doctors and clinical officers remotely for virtual consultations, chronic disease follow-ups, lab result reviews, and prescription refills from the comfort of your home.",
      offerings: [
        "Virtual Doctor & Clinical Officer Consultations",
        "Remote Chronic Disease & Diabetic Follow-up",
        "Online Laboratory & Imaging Results Review",
        "Digital Prescription & Pharmacy Coordination",
        "24/7 Medical Helpline & Triage Guidance",
      ],
      guidance:
        "Book a telemedicine consultation via phone or WhatsApp to speak directly with our on-duty clinician.",
      image: {
        src: "/images/black-doctor.jpg",
        alt: "Doctor reviewing remote patient records for Telemedicine consultation at Arrows Care Medical Centre",
        width: 1200,
        height: 800,
      },
      bannerImage: {
        src: "/images/black-doctor.jpg",
        alt: "Telemedicine clinical support at Arrows Care Medical Centre",
        width: 1200,
        height: 800,
      },
      equipment: [
        "Integrated Digital Hospital Management System (HMS)",
        "Secure Electronic Patient Health Records Portal",
        "Direct WhatsApp & Voice Clinical Triage Desk",
        "Digital Diagnostic Reporting & Prescription Dispatch",
      ],
      subServices: [
        {
          icon: "stethoscope",
          title: "Virtual Doctor Consultation",
          description: "Speak directly with our medical officers and clinical officers via phone or video call.",
          link: "/services/consultation",
        },
        {
          icon: "heart-pulse",
          title: "Chronic Care & Diabetic Follow-Up",
          description: "Remote blood sugar and blood pressure review for ongoing diabetes and hypertension care.",
        },
        {
          icon: "flask",
          title: "Lab & Diagnostic Results Review",
          description: "Clinical interpretation and follow-up guidance on your laboratory and imaging reports.",
          link: "/services/laboratory",
        },
        {
          icon: "pill",
          title: "Prescription Refills & Pharmacy",
          description: "Fast coordination of repeat prescriptions and medication guidance from our pharmacy team.",
          link: "/services/pharmacy",
        },
        {
          icon: "baby",
          title: "Maternal & Child Health Advisory",
          description: "Remote antenatal, postnatal, and child wellness guidance from our maternal health clinicians.",
          link: "/services/antenatal",
        },
        {
          icon: "hand-heart",
          title: "Tele-Counselling & Wellness",
          description: "Private, confidential counselling and family planning consultations over phone or WhatsApp.",
          link: "/services/family-planning",
        },
      ],
    },
  ],

  // OFFICIAL (Hospital Profile p. 6)
  missionHeading: "MISSION",
  mission:
    "To provide accessible patient-centered healthcare with excellence in quality and service.",

  // OFFICIAL (Hospital Profile p. 6)
  visionHeading: "VISION",
  vision:
    "To be the premier provider of affordable and quality healthcare through cutting edge technology.",

  // OFFICIAL (Hospital Profile p. 7)
  coreValuesHeading: "CORE VALUES",
  coreValuesIntro:
    "with ‘Passion, Respect, Personal care, lifetime partnership’ ACMC continuously explores and expands the depth and breadth of healthcare services.",
  coreValues: [
    {
      label: "Passion",
      text: "passion for people that promotes customer retention.",
      needsConfirmation: false,
    },
    {
      label: "Respect",
      text: "the workforce and clients are treated with utmost respect in all our undertakings.",
      needsConfirmation: false,
    },
    {
      label: "5es",
      text: "quality to the power of E’s (Ethics, excellence, empowerment, empathy, energy)",
      needsConfirmation: false,
    },
  ],

  // OFFICIAL (Hospital Profile p. 9)
  qualityStandardsHeading: "QUALITY STANDARDS",
  qualityStandardsIntro:
    "At ACMC, we place high regard for safety, professionalism and clear understanding of patient’s needs which are quality mark of our culture. The medical center is anchored by these key distinctive qualities:",
  qualityStandards: [
    "A focus on clients’ service, communication and responsiveness.",
    "Honest practical and tactically astute advice",
    "High quality health practice",
    "Adopting best business practices that enhance integrity",
  ],

  // OFFICIAL (Hospital Profile p. 18)
  whyChooseUsPillars: [
    {
      title: "Personalized service",
      description:
        "We provide outstanding customer service and close follow ups to gather feedback and evaluate customer satisfaction.",
    },
    {
      title: "Convenience",
      description:
        "We offer timely service to all population segments.",
    },
    {
      title: "Quality",
      description:
        "ACMC is a quality sensitive firm that invests all the facets necessary to give our clients confidence at all times.",
    },
    {
      title: "Partnership",
      description:
        "ACMC partners with meticulously identified health facilities across all the counties in Kenya offering referral services in the medical field.",
    },
  ],

  // OFFICIAL (Hospital Profile p. 19 & PRD)
  contactHeading: "CONTACT",
  contact: {
    phoneDisplay: "0713 998587",
    phoneE164: "+254713998587",
    whatsappEnabled: true,
    email: "arrowscaremedicalcenter@gmail.com",
    departmentEmails: [
      { label: "Management", email: "management@arrowscaremedical.co.ke" },
      { label: "General Info", email: "info@arrowscaremedical.co.ke" },
      { label: "Accounts", email: "accounts@arrowscaremedical.co.ke" },
      { label: "Claims", email: "claims@arrowscaremedical.co.ke" },
      { label: "SHA", email: "sha@arrowscaremedical.co.ke" },
      { label: "Admin", email: "admin@arrowscaremedical.co.ke" },
      { label: "Appointments", email: "appointments@arrowscaremedical.co.ke" },
    ],
    postalAddress: "P.O.BOX 40333-17 NYANDIWA",
    physicalAddress: "Nyandiwa Town, Suba-South Subcounty, Homa Bay County, Kenya",
    mapEmbedUrl: "https://maps.google.com/maps?q=-0.7211083,34.0602062&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.app.goo.gl/1KfqEiPg4xW2WB399",
    operatingHours: [
      { label: "Outpatient & Consultations", hours: "Daily 24 Hours / Open 24/7" },
      { label: "Inpatient & Maternity", hours: "24 Hours / 7 Days a Week" },
      { label: "Laboratory & Pharmacy", hours: "Open 24/7" },
    ],
    emergencyNote: "24/7 Emergency and Residential Care Services Available.",
  },

  // Clinical Healthcare Teams & Medical Cadres
  doctors: [
    {
      slug: "medical-officers",
      name: "Residential Medical Officers",
      title: "Outpatient & Inpatient Consultations",
      qualifications: ["Licensed by Kenya Medical Practitioners and Dentists Council (KMPDC)"],
      specialty: "Internal Medicine, Emergency Triage & General Healthcare",
      biography:
        "Providing round-the-clock clinical evaluations, treatment regimens, diagnostic guidance, and emergency inpatient medical care at ACMC.",
      photo: {
        src: "/images/outpatient-consultation-kenya.jpg",
        alt: "ACMC Medical Officers conducting clinical consultations",
        width: 1376,
        height: 768,
      },
      availability: "Daily 24/7 Clinical Rotations",
    },
    {
      slug: "maternal-health-team",
      name: "Maternal & Reproductive Clinicians",
      title: "Maternity, Antenatal & Family Planning",
      qualifications: ["Certified Obstetric & Reproductive Healthcare Clinicians"],
      specialty: "Antenatal Clinics, Normal Deliveries & Postnatal Care",
      biography:
        "Dedicated to safe motherhood, respectful maternity care, routine fetal wellness checks, and comprehensive family planning services.",
      photo: {
        src: "/images/maternity-ward.jpg",
        alt: "Maternal and child health healthcare at ACMC",
        width: 1200,
        height: 800,
      },
      availability: "Maternity 24/7 & Scheduled Antenatal Clinics",
    },
    {
      slug: "theatre-surgical-team",
      name: "Surgical & Operating Theatre Team",
      title: "Major & Minor Operating Theatre",
      qualifications: ["Certified Surgeons, Anesthetists & Perioperative Nurses"],
      specialty: "Elective & Emergency Surgical Interventions",
      biography:
        "Operating in a sterile surgical suite with continuous anesthesia monitoring, electrocautery, and dedicated post-anesthesia recovery care.",
      photo: {
        src: "/images/operating-theatre-kenya.jpg",
        alt: "ACMC Surgical team in operating theatre",
        width: 1600,
        height: 960,
      },
      availability: "24/7 Emergency Theatre & Elective Schedules",
    },
    {
      slug: "child-health-team",
      name: "Child Health & Immunization Team",
      title: "MCH / ANC & Paediatric Wellness",
      qualifications: ["Maternal & Child Health Certified Clinicians"],
      specialty: "Child Growth Monitoring, KEPI Immunizations & Wellness",
      biography:
        "Supporting healthy childhood development with national immunization programs, infant growth tracking, and compassionate pediatric care.",
      photo: {
        src: "/images/antenatal-care-v3.jpg",
        alt: "ACMC Child health and immunization clinic",
        width: 1200,
        height: 800,
      },
      availability: "Daily MCH/ANC Clinics",
    },
    {
      slug: "radiography-team",
      name: "Medical Imaging & Radiography",
      title: "Digital X-Ray & Diagnostic Sonography",
      qualifications: ["Licensed Radiographers & Sonographers"],
      specialty: "Digital Radiography, Chest X-Rays & Ultrasound Imaging",
      biography:
        "Delivering rapid, low-dose digital X-rays and high-resolution ultrasound scans to support prompt clinical diagnosis.",
      photo: {
        src: "/images/xray-radiography-african.jpg",
        alt: "ACMC Diagnostic radiography suite",
        width: 1600,
        height: 1066,
      },
      availability: "Daily Imaging & 24/7 Emergency Radiography",
    },
    {
      slug: "laboratory-team",
      name: "Medical Laboratory Specialists",
      title: "Diagnostic Pathology & Clinical Tests",
      qualifications: ["Registered by Kenya Medical Laboratory Technicians & Technologists Board (KMLTTB)"],
      specialty: "Hematology, Biochemistry, Microbiology & Blood Screening",
      biography:
        "Conducting verified clinical diagnostic tests with strict quality control protocols and rapid turnaround times.",
      photo: {
        src: "/images/laboratory-microscope-bench.jpg",
        alt: "ACMC Clinical diagnostic laboratory",
        width: 1200,
        height: 800,
      },
      availability: "Open 24/7 for Routine & Emergency Diagnostics",
    },
  ],
  socialLinks: [],
  faqs: [],
  privacyPolicy: null,
};
