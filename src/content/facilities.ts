// Hospital-wide facilities across Ayu Lanka locations.
// Source: https://ayulankamedical.com/index.php/facilities/
export type Facility = {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide-react icon name
  category: "Clinical" | "Therapy" | "Diagnostics" | "Pharmacy" | "Wellness" | "Support";
  availableAt: ("Wattala" | "Sigiriya" | "Kottawa")[];
  relatedServiceHref?: string;
  relatedServiceLabel?: string;
  image?: string;
  imageAlt?: string;
};

export const facilities: Facility[] = [
  // Clinical facilities
  {
    id: "consultation-rooms",
    name: "Consultation rooms",
    description:
      "Private, quiet rooms where our Ayurvedic doctors conduct thorough clinical assessments — including pulse diagnosis (nadi pariksha), tongue examination, and detailed history taking — to build your personalised treatment plan.",
    icon: "Stethoscope",
    category: "Clinical",
    availableAt: ["Wattala", "Sigiriya", "Kottawa"],
    relatedServiceHref: "/services/prime-care",
    relatedServiceLabel: "Prime Care",
    image: "/images/clinic-consultation.jpg",
    imageAlt: "Private doctor consultation room at Ayu Lanka Ayurveda Hospital",
  },
  {
    id: "health-counselling",
    name: "Spaces for health counselling sessions",
    description:
      "Dedicated private spaces for diet planning, lifestyle guidance, stress management counselling, and mental wellness support — integral to Ayurvedic care that treats the whole person.",
    icon: "HeartHandshake",
    category: "Clinical",
    availableAt: ["Wattala", "Sigiriya", "Kottawa"],
    relatedServiceHref: "/services/prime-care",
    relatedServiceLabel: "Prime Care",
  },

  // Therapy facilities
  {
    id: "treatment-rooms",
    name: "Well-equipped treatment rooms for various Ayurvedic therapies",
    description:
      "Purpose-built therapy rooms for classical Ayurvedic treatments including Abhyanga, Shirodhara, Shiro Wasthi, Nasna (Nasya), Chira Vasthi, Pizhichil, and herbal facial or eye care — prepared fresh for every session.",
    icon: "Sparkles",
    category: "Therapy",
    availableAt: ["Wattala", "Sigiriya"],
    relatedServiceHref: "/services/elite-care",
    relatedServiceLabel: "Elite Care",
    image: "/images/sigiriya-treatment-room.jpg",
    imageAlt: "Ayurvedic treatment room at Ayu Lanka Sigiriya wellness centre",
  },
  {
    id: "panchakarma-facilities",
    name: "Panchakarma facilities",
    description:
      "Specialised rooms and equipment for classical Panchakarma detoxification therapies under direct medical supervision, complete with dedicated recovery and doctor monitoring areas.",
    icon: "Droplets",
    category: "Therapy",
    availableAt: ["Wattala"],
    relatedServiceHref: "/treatments/panchakarma-detox",
    relatedServiceLabel: "Panchakarma care",
  },

  // Diagnostics
  {
    id: "laboratory-services",
    name: "Laboratory services",
    description:
      "On-site clinical laboratory at our Wattala hospital supporting blood investigations, urine and stool analysis, and metabolic markers so your doctor has timely diagnostic clarity without external delays.",
    icon: "FlaskConical",
    category: "Diagnostics",
    availableAt: ["Wattala"],
    relatedServiceHref: "/locations/wattala",
    relatedServiceLabel: "Wattala Hospital",
    image: "/images/clinic-detail.jpg",
    imageAlt: "Clinical and laboratory space at Ayu Lanka Wattala hospital",
  },
  {
    id: "diagnostic-facilities",
    name: "Modern diagnostic facilities",
    description:
      "Essential clinical monitoring including blood pressure checks, blood glucose screening, anthropometric measurements, and pulse assessment across our centres to track progress safely alongside Ayurvedic diagnosis.",
    icon: "HeartPulse",
    category: "Diagnostics",
    availableAt: ["Wattala", "Sigiriya", "Kottawa"],
    relatedServiceHref: "/services/prime-care",
    relatedServiceLabel: "Prime Care",
  },

  // Pharmacy
  {
    id: "herbal-pharmacy",
    name: "In-house herbal pharmacy",
    description:
      "Our pharmacy prepares and dispenses classical formulations — medicated oils (thailam), decoctions (kashayam), powders (choornam), herbal jams (lehyam), pills (gulika), and pastes (lepa) — under direct doctor supervision.",
    icon: "Pill",
    category: "Pharmacy",
    availableAt: ["Wattala", "Sigiriya"],
    relatedServiceHref: "/services/herbal-mart",
    relatedServiceLabel: "Herbal Mart",
    image: "/images/herbal-pharmacy.jpg",
    imageAlt: "Herbal medicines at the Ayu Lanka in-house pharmacy",
  },
  {
    id: "herbal-mart",
    name: "Retail pharmacy (Herbal Mart)",
    description:
      "Our dedicated retail pharmacy and wellness pantry offering pure Ayurvedic medicinal ingredients, botanical health supplements, proprietary Ayu Lanka oils, herbal teas, and our Ayurveda Food Collection.",
    icon: "ShoppingBasket",
    category: "Pharmacy",
    availableAt: ["Wattala", "Sigiriya"],
    relatedServiceHref: "/services/herbal-mart",
    relatedServiceLabel: "Herbal Mart",
    image: "/images/clinic-pharmacy.jpg",
    imageAlt: "Herbal Mart retail pharmacy at Ayu Lanka Wattala",
  },

  // Wellness
  {
    id: "exercise-wellness",
    name: "Facilities for physical exercises and wellness activities",
    description:
      "Dedicated areas for guided stretching, gentle therapeutic movement, yoga, and pranayama (breathwork) that complement your prescribed treatments and support long-term mobility.",
    icon: "Activity",
    category: "Wellness",
    availableAt: ["Wattala", "Sigiriya"],
    relatedServiceHref: "/programmes",
    relatedServiceLabel: "Programmes",
  },

  // Support & Operations
  {
    id: "reception-waiting",
    name: "Welcoming reception areas for patients and waiting areas",
    description:
      "Calm, comfortable reception and waiting lounges designed to put patients at ease from arrival, with clear wayfinding, drinking water, and attentive front-desk coordination.",
    icon: "Users",
    category: "Support",
    availableAt: ["Wattala", "Sigiriya", "Kottawa"],
    image: "/images/clinic-reception.jpg",
    imageAlt: "Reception area at Ayu Lanka Ayurveda Hospital",
  },
  {
    id: "cashier-pharmacy-counters",
    name: "Designated spaces for operations (cashier counters & pharmacy)",
    description:
      "Organised billing counters and prescription collection desks that keep pharmacy pickup, treatment scheduling, and fee explanations clear and unhurried.",
    icon: "ReceiptText",
    category: "Support",
    availableAt: ["Wattala", "Sigiriya"],
  },
  {
    id: "sanitary-facilities",
    name: "Internal & external sanitary facilities",
    description:
      "Clean, well-maintained internal and external restroom and shower facilities across our centres — including treatment-room wash facilities and accessible options — sanitised on a regular schedule.",
    icon: "Droplet",
    category: "Support",
    availableAt: ["Wattala", "Sigiriya", "Kottawa"],
  },
  {
    id: "staff-accommodation",
    name: "Staff accommodation",
    description:
      "On-site accommodation for resident doctors, nurses, and therapists at Wattala and Sigiriya, ensuring reliable early-to-late shift coverage and attentive care throughout your scheduled treatments.",
    icon: "Home",
    category: "Support",
    availableAt: ["Wattala", "Sigiriya"],
  },
];

export const facilityCategories = [
  {
    id: "Clinical",
    label: "Clinical & Counselling",
    description: "Private consultation and counselling rooms where every treatment plan begins.",
  },
  {
    id: "Therapy",
    label: "Therapy & Panchakarma",
    description: "Dedicated rooms equipped for classical Ayurvedic therapies and supervised detoxification.",
  },
  {
    id: "Diagnostics",
    label: "Diagnostics & Laboratory",
    description: "On-site laboratory testing and modern clinical checks supporting safe Ayurvedic prescribing.",
  },
  {
    id: "Pharmacy",
    label: "Pharmacy & Herbal Mart",
    description: "In-house dispensing and retail shelves for pure herbs, supplements, and Ayurvedic foods.",
  },
  {
    id: "Wellness",
    label: "Exercise & Wellness",
    description: "Spaces for gentle movement, yoga, and breathwork alongside your clinical plan.",
  },
  {
    id: "Support",
    label: "Patient Comfort & Operations",
    description: "Reception lounges, clear billing and pharmacy counters, sanitary amenities, and resident staff quarters.",
  },
] as const;

export function getFacilitiesByCategory(category: Facility["category"]) {
  return facilities.filter((f) => f.category === category);
}

export function getFacilitiesByLocation(location: "Wattala" | "Sigiriya" | "Kottawa") {
  return facilities.filter((f) => f.availableAt.includes(location));
}
