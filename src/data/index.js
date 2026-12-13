
/* ===== ADD YOUR IMAGES HERE =====
   Paste an image link or a data: URI between the quotes. Empty = placeholder shows.
   hero = hero photo, g1-g4 = gallery, d0-d6 = doctors in card order
   (Hafiz, Ubaid, Adeel, Asmaa, Rafia, Zeeshan, Saida)
*/

import clinicimg from "../assets/clinicimg.jpg";
import clinicimg1 from "../assets/clinicimg1.jpg";
import clinicimg2 from "../assets/clinicimg2.jpg";
import clinicimg3 from "../assets/clinicimg3.jpeg";

import doctorbilalimage from "../assets/drhbr.webp";
import doctorubaidimage from "../assets/drubaid.webp";
import doctoradeelimage from "../assets/dradeel.webp";
import doctorrafiaimage from "../assets/drrafya.webp";
import doctorzeeshanimage from "../assets/drzeeshansaleem.webp";
import doctorasmaavatar from "../assets/drasma.webp";

export const IMG = {
  hero: "",
  g1: clinicimg,
  g2: clinicimg1,
  g3: clinicimg2,
  g4: clinicimg3,

  d0: doctorbilalimage,
  d1: doctorubaidimage,
  d2: doctoradeelimage,
  d3: doctorasmaavatar,
  d4: doctorrafiaimage,
  d5: doctorzeeshanimage,
   
};

export const DEPTS = [
  {
    k: "med",
    n: "Internal Medicine, Nephrology & Diabetes",
    d: "Kidney care, diabetes management and complete adult medical consultation.",
    f: "Medicine",
  },
  {
    k: "cardio",
    n: "Cardiovascular, Cardiothoracic & Vascular Surgery",
    d: "Surgical and vascular care for heart, blood vessel, varicose vein and dialysis access conditions.",
    f: "Cardiovascular Surgery",
  },
  {
    k: "derm",
    n: "Dermatology & Cosmetology",
    d: "Skin, hair and nail treatment alongside advanced cosmetic care.",
    f: "Dermatology",
  },
  {
    k: "peds",
    n: "Pediatrics & Child Care",
    d: "Growth, vaccination and everyday illness care for infants and children.",
    f: "Pediatrics",
  },
  {
    k: "physio",
    n: "Physiotherapy & Rehabilitation",
    d: "Hands-on therapy and recovery programs after injury or surgery.",
    f: "Physiotherapy",
  },
 
  {
    k: "ortho",
    n: "Orthopedics",
    d: "Assessment and treatment of bone, joint and musculoskeletal conditions.",
    f: "Orthopedics",
  },
];

const slug = (n) =>
  n
    .toLowerCase()
    .replace(/^dr\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const RAW_DOCS = [
  {
    n: "Dr. Hafiz Bilal Rasool Ramay",
    r: "Nephrologist, Diabetologist & Consultant Physician",
    q: "MBBS (K.E), MRCP (UK), FCPS (Nephrology), ESCE (Nephrology) (UK), CHPE (LGU)",
    y: "11+",
    s: "4.9",
    f: "Medicine",
    t: "Nephrology & Medicine",
    c: "#0D9488,#0F766E",
  },
  {
    n: "Dr. Ubaid Ullah",
    r: "Consultant Cardiothoracic & Vascular Surgeon",
    q: "B.Sc, MBBS, MS (Cardiothoracic Surgery)",
    y: "14+",
    s: "5.0",
    f: "Cardiovascular Surgery",
    t: "Cardiothoracic & Vascular Surgeon",
    c: "#0F172A,#334155",
  },
  {
    n: "Dr. Adeel Masoud",
    r: "Pediatrician",
    q: "MBBS, DCH, FCPS (Paediatrics)",
    y: "13+",
    s: "5.0",
    f: "Pediatrics",
    t: "Pediatrics",
    c: "#D97706,#B45309",
  },
  {
    n: "Dr. Asmaa Batool Ramay",
    r: "Dermatologist & Cosmetologist",
    q: "MBBS (FJMU), FCPS (Dermatology)",
    y: "7+",
    s: "5.0",
    f: "Dermatology",
    t: "Dermatology",
    c: "#0D9488,#134e4a",
  },
  {
    n: "Dr. Rafia Sultana",
    r: "Consultant Orthopedic Physiotherapist",
    q: "DPT, MS-OMPT, EBP Practitioner | HCPS, CORU & AHPC Registered",
    y: "6+",
    s: "5.0",
    f: "Physiotherapy",
    t: "Physiotherapy & Rehabilitation",
    c: "#334155,#0D9488",
  },
  {
    n: "Dr. Zeeshan Saleem",
    r: "Orthopedic Surgeon",
    q: "MBBS, MS (Orth)",
    y: "18+",
    s: "4.7",
    f: "Orthopedics",
    t: "Orthopedics",
    c: "#B45309,#0F172A",
  },
   
];

export const DOCS = RAW_DOCS.map((d, i) => ({
  ...d,
  id: slug(d.n),
  i,
}));

export const FILTERS = ["All", ...DEPTS.map((d) => d.f)];

/* Initials for avatars */
export const initials = (n) =>
  n
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/* SAMPLE testimonials: replace with real patient reviews (with permission) */
export const TESTI = [
  {
    n: "Ayesha K.",
    d: "Parent • Pediatrics",
    q: "Our son felt comfortable straight away and the doctor explained everything clearly. Collecting his medicines at the on-site pharmacy saved us a second trip.",
    r: 5,
  },
  {
    n: "Muhammad T.",
    d: "Patient • Internal Medicine",
    q: "Clear explanations, no rushing, and a proper follow-up plan. The whole visit felt organized and caring.",
    r: 4,
  },
  {
    n: "Sana R.",
    d: "Patient • Dermatology",
    q: "Friendly staff and a doctor who actually listens. Booking was easy and the clinic was clean and calm.",
    r: 5,
  },
  {
    n: "Imran S.",
    d: "Patient • Cardiovascular Surgery",
    q: "I was worried about my vascular symptoms, but the consultation was thorough and reassuring. I would recommend Ramay Clinic to family.",
    r: 5,
  },
  {
    n: "Hira A.",
    d: "Patient • Physiotherapy",
    q: "My therapist built a routine I could follow at home and checked my progress at every visit.",
    r: 5,
  },
  {
    n: "Bilal M.",
    d: "Patient • Medical Store",
    q: "I needed medicine late at night and the 24/7 store was open. That kind of reliability is rare.",
    r: 5,
  },
];

export const FAQ = [
  [
    "What are your booking hours?",
    "Appointments can be booked Monday to Sunday, 9:00 AM – 11:00 PM, online through this page or by phone on 042-38900939 / 0334-8211969.",
  ],
  [
    "Is the medical store really open 24/7?",
    "Yes. Ramay Clinic & Medical Store is open 24 hours a day, every day.",
  ],
  [
    "How do I book an appointment?",
    "Tap any Book button, choose your doctor or department, pick a date and enter your phone number. Our team will call you to confirm the time.",
  ],
  [
    "Which departments do you have?",
    "Internal Medicine, Nephrology & Diabetes; Cardiovascular, Cardiothoracic & Vascular Surgery; Dermatology & Cosmetology; Pediatrics & Child Care; Physiotherapy & Rehabilitation; Orthopedics; and Clinical Psychology & Counseling.",
  ],
  [
    "Where are you located?",
    "Ali View Garden, Beside Royal Palace Marriage Hall, Opposite Nadrabad No. 1, Bedian Road, Lahore.",
  ],
  [
    "Can I bring my child to see a doctor?",
    "Yes. Our Pediatrics department is led by Dr. Adeel Masoud (MBBS, DCH, FCPS Paediatrics) for infants and children.",
  ],
  [
    "Do you offer counseling or mental health support?",
    "Yes. Clinical psychologist Nuzhat Shaheen (ADCP, MSc Psychology, MSCP) provides counseling and therapy.",
  ],
  [
    "What should I do in a medical emergency?",
    "For life-threatening emergencies, go to your nearest emergency department immediately. For guidance during clinic hours, call us on 042-38900939.",
  ],
];

export const GALLERY = [
  ["g1", "Reception & waiting area"],
  ["g2", "Consultation rooms"],
  ["g3", "24/7 medical store"],
  ["g4", "Clinic exterior"],
];

/* Doctor bios, same order as DOCS */
export const BIO = [
  {
    b: "Dr. Hafiz Bilal Rasool Ramay is a nephrologist, diabetologist and consultant physician with more than 11 years of experience. With qualifications including MBBS (K.E), MRCP (UK), FCPS in Nephrology and ESCE (UK), he provides comprehensive medical care with a focus on kidney health, diabetes and related conditions.",
    a: [
      "Kidney disease care",
      "Kidney failure management",
      "Hypertension",
      "Diabetes management",
      "Electrolyte disorders",
      "Dialysis management",
      "Proteinuria",
      "Edema",
    ],
  },
  {
    b: "Dr. Ubaid Ullah is a Consultant Cardiothoracic and Vascular Surgeon with over 14 years of clinical experience. He holds an MBBS and MS in Cardiothoracic Surgery (UHS Lahore), providing surgical consultation and care for cardiovascular and vascular conditions.",
    a: [
      "Blockage in the arteries of the heart",
      "Diabetic foot and vascular ulcers",
      "Blockage in the carotid arteries",
      "Blockage in the leg arteries",
      "Aneurysm of the aorta",
      "Varicose veins and spider veins",
      "Deep vein thrombosis",
    ],
  },
  {
    b: "Dr. Adeel Masoud is a Pediatrician with more than 13 years of experience, holding an MBBS, DCH and FCPS (Paediatrics). He provides medical care for newborns, infants and children, supporting healthy growth and development through preventive care and treatment.",
    a: [
      "Newborn and infant care",
      "Childhood illnesses and growth",
      "Vaccination and routine check-ups",
      "Child health assessments",
      "Common childhood infections",
    ],
  },
  {
    b: "Dr. Asmaa Batool Ramay is a Dermatologist and Cosmetologist with more than 7 years of experience. She holds an MBBS from FJMU and FCPS in Dermatology, providing professional care for skin, hair and nail conditions alongside cosmetic dermatology services.",
    a: [
      "Skin, hair and nail conditions",
      "Acne and pigmentation",
      "Cosmetic dermatology",
      "Melasma and psoriasis",
    ],
  },
  {
    b: "Dr. Rafia Sultana is a qualified Consultant Orthopedic Physiotherapist with over 6 years of experience, holding a DPT and MS-OMPT. She is registered with the HCPS register, CORU and AHPC, and holds additional certifications in Cupping Therapy, Dry Needling (UK), Taping Therapy (UK), Acupuncture and Chiropractic techniques. She is also a Clinical Researcher and Clinical Instructor.",
    a: [
      "Orthopedic physiotherapy",
      "Rehabilitation after injury or surgery",
      "Back, neck and joint pain",
      "Musculoskeletal conditions",
      "Pain management and mobility improvement",
      "Post-operative rehabilitation",
      "Cupping therapy",
      "Dry needling and taping therapy",
      "Acupuncture techniques",
    ],
  },
  {
    b: "Dr. Zeeshan Saleem is an Orthopedic Surgeon with more than 18 years of experience, holding an MBBS and MS in Orthopedics. He provides consultation and medical care for bone, joint and musculoskeletal conditions, helping patients manage orthopedic problems and improve mobility.",
    a: [
      "Bone and joint conditions",
      "Orthopedic consultations",
      "Musculoskeletal disorders",
      "Joint pain and mobility problems",
      "Orthopedic injury assessment",
    ],
  },
    
];

export const CLINIC = {
  address:
    "Ali View Garden, Beside Royal Palace Marriage Hall, Opposite Nadrabad No. 1, Bedian Road, Lahore",
  hours: "Mon–Sun, 9:00 AM – 11:00 PM",
  phone1: "042-38900939",
  phone1Href: "tel:+924238900939",
  phone2: "0334-8211969",
  phone2Href: "tel:+923348211969",
};
