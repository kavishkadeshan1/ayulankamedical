export type Doctor = {
  slug: string;
  name: string;
  role: string;
  qualifications: string[];
  registration: string;
  experience: string;
  specialities: string[];
  languages: string[];
  philosophy: string;
  bio: string[];
  locations: string[];
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-chamila-nishadari",
    name: "Dr. Chamila Nishadari",
    role: "Co-founder & Chairman",
    qualifications: [
      "BAMS (Hons), University of Colombo",
      "Faculty of Indigenous Medicine",
    ],
    registration: "Sri Lanka Ayurvedic Medical Council Reg. No. 13429",
    experience: "15+ years in Ayurvedic practice",
    specialities: [
      "Women's health",
      "Chronic pain and arthritis",
      "Skin conditions",
      "Panchakarma",
      "Lifestyle and preventive care",
    ],
    languages: ["English", "Sinhala"],
    philosophy:
      "Healing should be personal, explained clearly and grounded in the person in front of you — not a fixed menu of treatments.",
    bio: [
      "Dr. Chamila Nishadari is an Ayurvedic practitioner and the co-founder of Ayu Lanka Ayurveda Hospital. She trained at the University of Colombo's Faculty of Indigenous Medicine and has spent more than a decade in clinical Ayurvedic practice.",
      "She founded Ayu Lanka in 2010 with a small team and a simple intention: to bring quality, doctor-led Ayurvedic care closer to Colombo. Today the hospital serves local and international patients across three locations.",
      "Her practice combines classical Ayurvedic assessment with modern diagnostic support. She has a particular interest in women's health, chronic pain, skin conditions and the thoughtful use of Panchakarma.",
    ],
    locations: ["Wattala", "Sigiriya"],
    image: "/images/dr-chamila-portrait.png",
    imageAlt: "Dr. Chamila Nishadari, co-founder and chairman of Ayu Lanka",
    seoTitle: "Dr. Chamila Nishadari | Ayurvedic Doctor in Sri Lanka",
    seoDescription:
      "Meet Dr. Chamila Nishadari, co-founder and chairman of Ayu Lanka Ayurveda Hospital. BAMS (Hons), University of Colombo, with 15+ years in Ayurvedic practice.",
  },
];

export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}

export const leadership = [
  {
    name: "Dr. Chamila Nishadari",
    role: "Co-founder & Chairman",
    detail:
      "Ayurvedic practitioner, University of Colombo. Leads clinical care and the Ayu Lanka treatment philosophy.",
    image: "/images/dr-chamila-portrait.png",
  },
  {
    name: "Mr. Pathum Akalanka",
    role: "Co-founder & Managing Director",
    detail:
      "MBA, Sheffield Hallam University; BSc Computer Science, University of Colombo. Leads operations, strategy and the team.",
    image: "/images/mr-pathum-akalanka.png",
  },
];

export const teamStats = [
  { value: "5", label: "Ayurvedic doctors" },
  { value: "50+", label: "Team members" },
  { value: "3", label: "Locations" },
  { value: "2010", label: "Founded" },
];
