export type LocationGalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type Location = {
  slug: string;
  name: string;
  shortName: string;
  type: "Hospital" | "Wellness centre" | "Clinic";
  tagline: string;
  summary: string;
  description: string[];
  address: string[];
  mapCoordinates: [longitude: number, latitude: number];
  phone: string;
  phoneHref: string;
  secondaryPhone?: string;
  secondaryPhoneHref?: string;
  email: string;
  hours: string;
  image: string;
  imageAlt: string;
  gallery: LocationGalleryItem[];
  mapUrl: string;
  embedMapUrl: string;
  highlights: string[];
  services: string[];
  travel: { label: string; detail: string }[];
  accommodation?: string;
  seoTitle: string;
  seoDescription: string;
};

export const locations: Location[] = [
  {
    slug: "sigiriya",
    name: "Ayu Lanka Sigiriya",
    shortName: "Sigiriya",
    type: "Wellness centre",
    tagline: "Ayurvedic healing in the heart of Sri Lanka's Cultural Triangle.",
    summary:
      "Minutes from Sigiriya Rock Fortress: doctor-led consultations, Sarvanga Santhi one-day retreats, Pure Relaxation Therapy, and personalised 3–21 day programmes.",
    description: [
      "Ayu Lanka Sigiriya brings the clinical experience of our flagship hospital into the calm landscape of Sri Lanka's Cultural Triangle, minutes from Sigiriya Rock Fortress and the Dambulla Cave Temple.",
      "Every visit begins with a personal consultation with our resident Ayurvedic physicians. Your constitution (Prakriti), current imbalances (Vikriti), daily routine (Dinacharya), seasonal needs (Ritucharya), and lifestyle goals guide a bespoke care plan using in-house organic oils and traditional herbal formulations.",
      "Whether you are returning from cultural exploration for Pure Relaxation Therapy or Padalankara foot care, spending a full day on the Sarvanga Santhi retreat, or embarking on a 3, 7, 14, or 21-day programme, our treatments combine Prime Care, Elite Care, and Herbal Mart authenticity.",
    ],
    address: ["No 194, Airport Road", "Kimbissa, Sigiriya", "Sri Lanka"],
    mapCoordinates: [80.7603, 7.9518],
    phone: "066 400 4003",
    phoneHref: "tel:+94664004003",
    secondaryPhone: "076 925 9251",
    secondaryPhoneHref: "tel:+94769259251",
    email: "info@ayulanka.lk",
    hours: "9.00 AM – 10.00 PM daily",
    image: "/images/sigiriya-fortress.jpg",
    imageAlt: "Sigiriya Rock Fortress rising above the forest near Ayu Lanka Sigiriya",
    gallery: [
      {
        src: "/images/branches/sigiriya/sigiriya-4.jpg",
        alt: "Classical Shirodhara warm herbal oil therapy at Ayu Lanka Sigiriya",
        caption: "Classical Shirodhara therapy",
      },
      {
        src: "/images/branches/sigiriya/sigiriya-3.jpg",
        alt: "Padalankara Ayurvedic foot therapy at Ayu Lanka Sigiriya",
        caption: "Padalankara foot therapy",
      },
      {
        src: "/images/branches/sigiriya/sigiriya-1.jpg",
        alt: "Wakthra Lalani herbal facial therapy in the garden at Sigiriya",
        caption: "Wakthra Lalani facial care",
      },
      {
        src: "/images/branches/sigiriya/sigiriya-2.jpg",
        alt: "Synchronised Abhyanga treatment by trained therapists",
        caption: "Synchronised Abhyanga therapy",
      },
      {
        src: "/images/branches/sigiriya/sigiriya-5.jpg",
        alt: "Outdoor garden wellness therapies at Ayu Lanka Sigiriya",
        caption: "Garden wellness sanctuary",
      },
      {
        src: "/images/branches/sigiriya/sigiriya-6.jpg",
        alt: "Herbal wellness preparation and serene garden suite at Sigiriya",
        caption: "Herbal wellness suite",
      },
      {
        src: "/images/branches/sigiriya/sigiriya-7.jpg",
        alt: "Private treatment suite with brass Shirodhara vessel in Sigiriya",
        caption: "Private Shirodhara suite",
      },
      {
        src: "/images/sigiriya-treatment-room.jpg",
        alt: "Quiet wooden Ayurvedic treatment room at Ayu Lanka Sigiriya",
        caption: "Timber treatment room",
      },
    ],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Ayu+Lanka+Sigiriya+Airport+Road+Kimbissa",
    embedMapUrl:
      "https://maps.google.com/maps?q=Ayu%20Lanka%20Sigiriya%20Airport%20Road%20Kimbissa&t=m&z=14&output=embed",
    highlights: [
      "Minutes from Sigiriya Rock Fortress and Dambulla Cave Temple",
      "Resident Ayurvedic doctor consultation before treatment",
      "In-house organic sesame oils, turmeric packs & traditional formulations",
      "Sarvanga Santhi one-day retreat & 3-hour signature packages",
      "Prime Care, Elite Care & on-site Herbal Mart remedies",
      "Open daily from 9.00 AM to 10.00 PM for travellers and residents",
    ],
    services: [
      "Sarvanga Santhi one-day retreat",
      "Pure Relaxation Therapy",
      "Sheershananda head therapy",
      "Padalankara foot therapy",
      "Wakthra Lalani herbal facial",
      "Chiththa Sanraksha",
      "Charma Deepani",
      "Kumara Kumari Sobha & Krushakarani",
    ],
    travel: [
      {
        label: "From Colombo",
        detail:
          "About 4 to 4.5 hours by private transfer, depending on traffic and route. Transfers can be arranged with your programme.",
      },
      {
        label: "From the airport",
        detail:
          "About 3.5 to 4 hours by private transfer from Bandaranaike International Airport.",
      },
      {
        label: "From Kandy",
        detail: "About 2.5 to 3 hours by private transfer through Matale and Dambulla.",
      },
      {
        label: "Nearby landmarks",
        detail:
          "Sigiriya Rock Fortress, Dambulla Cave Temple, Minneriya National Park, and Habarana are all within easy reach.",
      },
    ],
    accommodation:
      "Guest accommodation is not located on site. For multi-day stays, we arrange partner boutique hotels within a short drive of the centre and confirm accommodation, transfers, and programme pricing in writing before you book.",
    seoTitle: "Ayurveda in Sigiriya | Doctor-Led Wellness Programmes | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurveda in Sigiriya, Sri Lanka. Day therapies, Sarvanga Santhi retreats, and 7–21 day programmes near Sigiriya Rock and Dambulla.",
  },
  {
    slug: "wattala",
    name: "Ayu Lanka Wattala",
    shortName: "Wattala",
    type: "Hospital",
    tagline: "Valuable care for valuable life, just outside Colombo.",
    summary:
      "Our flagship Ayurvedic hospital since 2010: outpatient healing without hospitalization, Panchakarma, chronic pain care, laboratory support, and our in-house herbal pharmacy.",
    description: [
      "Ayu Lanka Ayurveda Hospital in Wattala has been caring for patients since 2010. Guided by our core philosophy of 'Valuable care for valuable life', our flagship hospital brings together qualified Ayurvedic physicians, clinical treatment rooms, diagnostic support, and our in-house herbal pharmacy under one roof.",
      "Designed around effective outpatient healing without hospitalization, our doctors treat the root cause of chronic pain, arthritis, digestive concerns, skin conditions, stress, and sleep disorders while allowing you to return home comfortably each day.",
      "Every treatment path is customized to your body constitution and medical history, combining traditional Sri Lankan Hela Veda wisdom and classical Panchakarma with attentive clinical supervision.",
    ],
    address: [
      "No 185/C, Dalupitiya Road",
      "Enderamulla, Wattala 11300",
      "Sri Lanka",
    ],
    mapCoordinates: [79.8927, 6.9899],
    phone: "+94 112 985 885",
    phoneHref: "tel:+94112985885",
    secondaryPhone: "+94 115 995 885",
    secondaryPhoneHref: "tel:+94115995885",
    email: "info@ayulankamedical.com",
    hours: "7.00 AM – 8.00 PM daily",
    image: "/images/hospital-exterior.jpg",
    imageAlt: "Ayu Lanka Ayurveda Hospital exterior in Enderamulla, Wattala",
    gallery: [
      {
        src: "/images/branches/wattala/wattala-hero.webp",
        alt: "Main reception lounge at Ayu Lanka Ayurveda Hospital, Wattala",
        caption: "Wattala hospital reception",
      },
      {
        src: "/images/branches/wattala/wattala-5.webp",
        alt: "One-to-one consultation with an Ayu Lanka Ayurvedic physician",
        caption: "Doctor-led consultation",
      },
      {
        src: "/images/branches/wattala/wattala-3.webp",
        alt: "Traditional wooden herbal steam box therapy at Wattala",
        caption: "Herbal steam therapy",
      },
      {
        src: "/images/branches/wattala/wattala-1.webp",
        alt: "Traditional herbal smoke inhalation treatment at Wattala",
        caption: "Herbal inhalation care",
      },
      {
        src: "/images/branches/wattala/wattala-2.webp",
        alt: "Therapeutic herbal leaf poultice and bandaging care",
        caption: "Herbal leaf bandaging",
      },
      {
        src: "/images/hospital-exterior.jpg",
        alt: "Ayu Lanka Wattala hospital building facade",
        caption: "Flagship hospital exterior",
      },
    ],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Ayu+Lanka+Ayurveda+Hospital+Wattala",
    embedMapUrl:
      "https://maps.google.com/maps?q=Ayu%20Lanka%20Ayurveda%20Hospital%20Wattala&t=m&z=14&output=embed",
    highlights: [
      "Flagship Ayurvedic hospital established in 2010",
      "Outpatient healing programmes without hospitalization",
      "Five qualified Ayurvedic doctors and trained clinical staff",
      "In-house herbal pharmacy and Herbal Mart formulations",
      "Chronic pain, arthritis, skin, and Panchakarma care",
      "Open daily from 7.00 AM to 8.00 PM",
    ],
    services: [
      "Ayurvedic doctor consultation",
      "Panchakarma detoxification",
      "Abhyanga, Head, Foot & Facial therapies",
      "Chronic pain and arthritis management",
      "Skin and digestive health care",
      "Women's health and fertility support",
      "In-house herbal pharmacy",
      "Laboratory and diagnostic support",
    ],
    travel: [
      {
        label: "From Colombo Fort",
        detail: "About 30 to 45 minutes by car or taxi, depending on traffic.",
      },
      {
        label: "From Bandaranaike International Airport",
        detail:
          "About 30 to 40 minutes via the Colombo–Katunayake Expressway.",
      },
      {
        label: "Parking",
        detail: "On-site patient parking is available directly in front of the hospital.",
      },
      {
        label: "Accessibility",
        detail:
          "Please let our reception know about any mobility needs when booking so we can prepare ground-floor access.",
      },
    ],
    seoTitle: "Ayurveda Hospital Near Colombo | Wattala | Ayu Lanka",
    seoDescription:
      "Ayu Lanka Ayurveda Hospital in Wattala, near Colombo. Doctor-led Ayurvedic consultations, Panchakarma, chronic pain care, and in-house herbal pharmacy since 2010.",
  },
  {
    slug: "kottawa",
    name: "Ayu Lanka Kottawa",
    shortName: "Kottawa",
    type: "Clinic",
    tagline: "Authentic Hela Veda and classical Ayurveda in southern Colombo.",
    summary:
      "Conveniently located near the Southern Expressway in Rukmale, Pannipitiya for physician-led consultations, chronic pain care, Shirodhara, and Panchakarma therapies.",
    description: [
      "Ayu Lanka Kottawa brings physician-led Ayurvedic care closer to residents and visitors across southern Colombo. Located on Athurugiriya Road in Rukmale, Pannipitiya near major transport routes and the Southern Expressway, the centre offers a calm sanctuary for natural healing.",
      "Combining Sri Lanka's indigenous Hela Veda traditions with classical Ayurvedic medicine, our qualified doctors design individualized plans targeting the root causes of chronic pain, joint stiffness, sciatica, spondylosis, stress, insomnia, and digestive imbalance.",
      "From customized Panchakarma detoxification and warm herbal oil Shirodhara to preventive Rasayana immunity programmes and herbal pharmacy dispensing, every visit is supervised by certified Ayurvedic physicians with continuity to our flagship Wattala hospital.",
    ],
    address: [
      "No 35/4, Athurugiriya Road",
      "Rukmale, Pannipitiya",
      "Sri Lanka",
    ],
    mapCoordinates: [79.956, 6.8455],
    phone: "+94 112 084 095",
    phoneHref: "tel:+94112084095",
    email: "info@ayulankamedical.com",
    hours: "8.00 AM – 8.00 PM daily",
    image: "/images/branches/kottawa/kottawa-1.webp",
    imageAlt: "Reception lobby at Ayu Lanka Ayurveda Hospital Kottawa branch",
    gallery: [
      {
        src: "/images/branches/kottawa/kottawa-1.webp",
        alt: "Main reception area with carved wooden seating at Ayu Lanka Kottawa",
        caption: "Kottawa reception lounge",
      },
      {
        src: "/images/branches/kottawa/kottawa-4.webp",
        alt: "Sunlit bamboo-shaded waiting corridor at Ayu Lanka Kottawa",
        caption: "Calm waiting corridor",
      },
      {
        src: "/images/branches/kottawa/kottawa-2.webp",
        alt: "In-house herbal medicine dispensary window at Ayu Lanka Kottawa",
        caption: "Herbal medicine dispensary",
      },
      {
        src: "/images/branches/kottawa/kottawa-3.webp",
        alt: "Private wooden steam bath and treatment room at Ayu Lanka Kottawa",
        caption: "Private steam therapy room",
      },
    ],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Ayu+Lanka+Kottawa+Athurugiriya+Road+Rukmale",
    embedMapUrl:
      "https://maps.google.com/maps?q=No%2035%2F4%2C%20Athurugiriya%20Road%2C%20Rukmale%2C%20Pannipitiya&t=m&z=14&output=embed",
    highlights: [
      "Accessible location near Kottawa and the Southern Expressway",
      "Authentic Hela Veda and classical Ayurvedic medicine",
      "Supervised by certified Ayurvedic physicians and trained therapists",
      "Chronic pain, sciatica, spondylosis, and arthritis management",
      "Stress relief with Shirodhara and herbal steam baths",
      "In-house herbal dispensary and direct referral to Wattala hospital",
    ],
    services: [
      "Ayurvedic doctor consultation",
      "Panchakarma detoxification",
      "Chronic pain and arthritis management",
      "Abhyanga, Head, Foot & Facial treatments",
      "Shirodhara and stress relief",
      "Preventive Rasayana and immunity care",
      "Herbal medicine dispensary",
      "Follow-up care and lifestyle guidance",
    ],
    travel: [
      {
        label: "From Colombo",
        detail: "About 30 to 45 minutes by car or taxi, depending on traffic.",
      },
      {
        label: "From the Southern Expressway",
        detail:
          "Minutes from the Kottawa interchange along Athurugiriya Road in Rukmale.",
      },
      {
        label: "Parking",
        detail: "Convenient on-site and street-level parking available for patients.",
      },
    ],
    seoTitle: "Ayurveda Clinic in Kottawa, Colombo | Ayu Lanka",
    seoDescription:
      "Ayu Lanka Kottawa in Rukmale, Pannipitiya near the Southern Expressway. Physician-led Ayurveda consultations, Panchakarma, pain care, and therapies.",
  },
];

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}
