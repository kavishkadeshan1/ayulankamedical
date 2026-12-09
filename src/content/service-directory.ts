// Exact content and images sourced from:
// https://ayulankamedical.com/index.php/services/
// https://ayulankamedical.com/index.php/prime-care/
// https://ayulankamedical.com/index.php/elite-care/
// https://ayulankamedical.com/index.php/herbal-mart/

export interface ServiceImage {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
}

export interface Service {
  slug: string;
  name: string;
  logo: string;
  logoAlt: string;
  heroImage: string;
  heroImageAlt: string;
  summary: string;
  introHeading: string;
  introParagraphs: string[];
  listHeading?: string;
  items?: string[];
  closingHeading: string;
  closingParagraphs: string[];
  gallery: ServiceImage[];
  seoTitle: string;
  seoDescription: string;
}

export const services: Service[] = [
  {
    slug: "prime-care",
    name: "Prime Care",
    logo: "/images/services/prime-care-logo.png",
    logoAlt: "Prime Care — Ayu Lanka",
    heroImage: "/images/services/prime-1.webp",
    heroImageAlt: "Ayurvedic oil therapy on arm at Ayu Lanka Prime Care",
    summary:
      "Established with a commitment to traditional healing practices, our Ayurveda treatment unit stands as a beacon of holistic wellness. Nestled amidst serene surroundings, our facility is designed to provide a serene and rejuvenating atmosphere conducive to healing.",
    introHeading: "Personalized Ayurvedic Care",
    introParagraphs: [
      "Equipped with state-of-the-art medical facilities, we ensure that our guests receive the highest quality of care. Our team comprises experienced Ayurvedic doctors and skilled medical staff who are adept at providing personalized treatment plans tailored to individual needs.",
    ],
    listHeading: "We treat all forms of illnesses and ailments that is not restricted to,",
    items: [
      "Orthopedic",
      "Diabetes",
      "High / Low Blood pressure",
      "Cholesterol",
      "Arthritis",
      "Rheumatic Disorders",
      "Neurological Disorders",
      "Mental illnesses",
      "All forms of Skin Diseases",
      "Subfertility",
      "Genitourinary",
      "E.N.T (Ear, Nose, Throat)",
      "Paralysis",
      "Cancer",
      "Counselling",
    ],
    closingHeading: "Experience Ayurvedic Comfort",
    closingParagraphs: [
      "At our Ayurveda treatment unit, we prioritize patient comfort and satisfaction above all else. We believe in fostering a supportive environment where guests feel empowered to embark on their journey towards optimal health and vitality. With a deep-rooted commitment to authenticity and excellence, we invite you to experience the transformative power of Ayurveda at our esteemed facility.",
    ],
    gallery: [
      {
        src: "/images/services/prime-1.webp",
        alt: "Ayurvedic therapist applying medicated oil during arm treatment",
        fit: "cover",
      },
      {
        src: "/images/services/prime-2.webp",
        alt: "Ayurvedic therapist wrapping a medicated dressing on a patient's arm",
        fit: "cover",
      },
      {
        src: "/images/services/prime-3.webp",
        alt: "Traditional herbal paste application on the hand",
        fit: "cover",
      },
      {
        src: "/images/services/shared-1.webp",
        alt: "Herbal paste treatment applied to the feet and lower legs",
        fit: "cover",
      },
      {
        src: "/images/services/shared-2.webp",
        alt: "Traditional wooden steam chamber prepared with fresh medicinal leaves",
        fit: "cover",
      },
    ],
    seoTitle: "Prime Care — Ayu Lanka",
    seoDescription:
      "Personalized Ayurvedic care at Ayu Lanka. Experienced Ayurvedic doctors and skilled medical staff providing tailored treatment plans.",
  },
  {
    slug: "elite-care",
    name: "Elite Care",
    logo: "/images/services/elite-care-logo.png",
    logoAlt: "Elite Care — Ayu Lanka",
    heroImage: "/images/services/elite-1.webp",
    heroImageAlt: "Ayurvedic therapist administering warm oil leg therapy at Elite Care",
    summary:
      "Welcome to our Elite Care Center, where we redefine the boundaries of Ayurveda treatment to cater to the discerning needs of our elite clientele. Our exclusive focus lies in offering a curated selection of Ayurvedic therapies that transcend traditional holistic practices, emphasizing wellness and rejuvenation at every level.",
    introHeading: "Your Journey to Tranquility Begins Here",
    introParagraphs: [
      "At the heart of our center, we specialize in the art of Shirodhara and Nasna, time-honored therapies renowned for their profound relaxation and rejuvenating effects. Our skilled practitioners meticulously administer these therapies, guiding our guests on a transformative journey towards inner peace and tranquility.",
    ],
    listHeading: "Our treatment types",
    items: [
      "Shirodhara",
      "Shiro Wasthi",
      "Nasna",
      "Chira Vasthi (localized oil treatment)",
      "Fat loss treatments",
      "Detoxification",
      "Skin pigment removal and Skin treatments",
      "Age regurgitation treatments",
      "Eye treatments",
      "Facial beautification treatment",
    ],
    closingHeading: "Where Ayurveda Meets Affluence",
    closingParagraphs: [
      "Step into our Elite Care Center and embark on a journey of luxury, rejuvenation, and transformation unlike any other. Experience the epitome of elite-centric Ayurveda treatments and discover a new realm of wellness where indulgence meets holistic healing.",
    ],
    gallery: [
      {
        src: "/images/services/elite-1.webp",
        alt: "Therapist performing warm oil leg and foot therapy",
        fit: "cover",
      },
      {
        src: "/images/services/elite-2.webp",
        alt: "Back therapy on an Ayurvedic wooden treatment bed",
        fit: "cover",
      },
      {
        src: "/images/services/elite-3.webp",
        alt: "Patient resting inside a traditional wooden herbal steam bath",
        fit: "cover",
      },
      {
        src: "/images/services/elite-4.webp",
        alt: "Chira Vasthi localized warm oil retention treatment",
        fit: "cover",
      },
      {
        src: "/images/services/shared-1.webp",
        alt: "Herbal paste therapy on the feet and legs",
        fit: "cover",
      },
      {
        src: "/images/services/shared-2.webp",
        alt: "Traditional wooden steam chamber lined with fresh leaves",
        fit: "cover",
      },
    ],
    seoTitle: "Elite Care — Ayu Lanka",
    seoDescription:
      "Elite Care at Ayu Lanka specialising in Shirodhara, Shiro Wasthi, Nasna, Chira Vasthi, detoxification, skin, eye, and facial treatments.",
  },
  {
    slug: "herbal-mart",
    name: "Herbal Mart",
    logo: "/images/services/herbal-mart-logo.png",
    logoAlt: "Ayu Lanka Herbal Mart",
    heroImage: "/images/services/herbal-1.webp",
    heroImageAlt: "Ayu Spices range at Ayu Lanka Herbal Mart",
    summary:
      "Welcome to our Herbal Mart, a haven for those seeking the finest Ayurvedic ingredients and health supplements. Far beyond a typical Ayurveda medicine shop, we pride ourselves on offering a comprehensive selection of products that cater to every aspect of holistic wellness.",
    introHeading: "Discover the Healing Power of Ayurveda at Herbal Mart",
    introParagraphs: [
      "Step into our Herbal Mart, and you'll find a treasure trove of Ayurvedic medicinal ingredients sourced from the purest sources. From rare herbs to time-tested remedies, we ensure that every product meets the highest standards of quality and authenticity.",
      "But our offerings extend far beyond traditional medicine. We believe that true wellness encompasses every aspect of life, including nutrition and lifestyle. That's why we provide a diverse array of health supplements derived from Ayurvedic elements, carefully formulated to support overall health and vitality.",
    ],
    closingHeading: "Explore Our Ayurveda Food Collection",
    closingParagraphs: [
      "For those looking to embrace the full spectrum of Ayurvedic living, we offer an assortment of Ayurveda food items. From wholesome grains to nourishing snacks, each product is thoughtfully curated to promote balance and well-being from within.",
      "At our Herbal Mart, we're dedicated to making the ancient wisdom of Ayurveda accessible to all. Whether you're seeking natural remedies, nutritional supplements, or culinary delights, we invite you to explore our shelves and embark on a journey towards vibrant health and wellness.",
    ],
    gallery: [
      {
        src: "/images/services/herbal-1.webp",
        alt: "Ayu Spices traditional Sri Lankan curry and spice blends",
        fit: "contain",
      },
      {
        src: "/images/services/herbal-2.webp",
        alt: "Ayu Spices pure spices including clove, cardamom, black pepper, chilli, and cinnamon",
        fit: "contain",
      },
      {
        src: "/images/services/herbal-3.webp",
        alt: "Ayu Spices — Infusing Life & Harmony",
        fit: "contain",
      },
      {
        src: "/images/services/herbal-4.webp",
        alt: "Ayu Herbal — Infusing Life & Harmony",
        fit: "contain",
      },
    ],
    seoTitle: "Herbal Mart — Ayu Lanka",
    seoDescription:
      "Ayurvedic medicinal ingredients, health supplements, and the Ayurveda Food Collection at Ayu Lanka Herbal Mart.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
