export type ReviewLocation = "Wattala" | "Sigiriya" | "Kottawa";

export type PatientReview = {
  id: string;
  author: string;
  location: ReviewLocation;
  source: "Google Review";
  href: string;
  headline: string;
  quote: string;
  rating: 5;
};

export const GOOGLE_REVIEWS_URL = "https://share.google/cCzsxGmSeBaU4Xr3Y";

export const googleRatingSummary = {
  rating: "4.9",
  reviewCountLabel: "600+ Google reviews",
  label: "Excellent",
} as const;

export const patientReviews: PatientReview[] = [
  {
    id: "saffan-s-wattala",
    author: "Saffan S.",
    location: "Wattala",
    source: "Google Review",
    href: "/locations/wattala",
    headline: "Excellent Ayurvedic hospital experience",
    quote:
      "Very good treatment and extremely satisfying experience! Effective remedies, caring doctors & staff, clean facilities, reasonable prices. Highly recommended!",
    rating: 5,
  },
  {
    id: "vanoj-v-wattala",
    author: "Vanoj V.",
    location: "Wattala",
    source: "Google Review",
    href: "/locations/wattala",
    headline: "Relaxing, peaceful & attentive care",
    quote:
      "The staff were professional, friendly, and made me feel comfortable throughout the session. The therapist was skilled and attentive to my needs, helping to relieve muscle tension and stress. The environment relaxing, and peaceful. I left feeling refreshed, rejuvenated, and completely relaxed.",
    rating: 5,
  },
  {
    id: "ryan-d-kottawa",
    author: "Ryan D.",
    location: "Kottawa",
    source: "Google Review",
    href: "/locations/kottawa",
    headline: "Fantastic experience at Ayu Lanka",
    quote:
      "My friend and I opted for the detox package, which included everything. From the moment we arrived, the service was top-notch, professional, and incredibly welcoming. The staff were not only friendly but also very attentive, ensuring that all our needs were perfectly met.",
    rating: 5,
  },
  {
    id: "randi-w-kottawa",
    author: "Randi W.",
    location: "Kottawa",
    source: "Google Review",
    href: "/locations/kottawa",
    headline: "Exceptional massage & consultation",
    quote:
      "I had a fantastic head and face massage at the Ayulanka branch in Kottawa, and I'm thoroughly pleased with the experience. The staff were extremely friendly and welcoming. I also valued the consultation with the doctor prior to the treatment, which made me feel at ease and confident.",
    rating: 5,
  },
  {
    id: "dasitha-d-kottawa",
    author: "Dasitha D.",
    location: "Kottawa",
    source: "Google Review",
    href: "/locations/kottawa",
    headline: "Outstanding Ayurveda experience",
    quote:
      "I recently had the pleasure of visiting Ayu Lanka, and I must say it's one of the best Ayurveda treatment centers I've come across. The sports recovery massage I received went above and beyond my expectations. The facilities are impressive, and the staff is top-notch.",
    rating: 5,
  },
  {
    id: "gayashan-w-kottawa",
    author: "Gayashan W.",
    location: "Kottawa",
    source: "Google Review",
    href: "/locations/kottawa",
    headline: "Professional staff & excellent service",
    quote:
      "Professional staff and excellent service! Had a very relaxing and authentic Ayurveda experience. Highly recommended. Will definitely visit again.",
    rating: 5,
  },
];

export const reviewPillars = [
  { label: "Prime Care", href: "/services/prime-care" },
  { label: "Elite Care", href: "/services/elite-care" },
  { label: "Herbal Mart", href: "/services/herbal-mart" },
  { label: "Wattala Hospital", href: "/locations/wattala" },
  { label: "Sigiriya Centre", href: "/locations/sigiriya" },
  { label: "Kottawa Clinic", href: "/locations/kottawa" },
] as const;
