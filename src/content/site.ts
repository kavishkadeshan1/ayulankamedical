export const site = {
  name: "Ayu Lanka",
  legalName: "Ayu Lanka Ayurveda Hospital",
  descriptor: "Ayurveda Hospital & Wellness Centre",
  tagline: "Healing, personally prescribed.",
  shortDescription:
    "Doctor-led Ayurveda in Sri Lanka, with a hospital in Wattala, a wellness centre in Sigiriya and a clinic in Kottawa.",
  founded: 2010,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ayulankamedical.com",
  phoneDisplay: "+94 112 985 885",
  phoneHref: "tel:+94112985885",
  secondaryPhoneDisplay: "+94 115 995 885",
  secondaryPhoneHref: "tel:+94115995885",
  whatsappHref:
    "https://wa.me/94769259251?text=Hello%20Ayu%20Lanka%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.",
  email: "info@ayulankamedical.com",
  emailHref: "mailto:info@ayulankamedical.com",
  address: {
    street: "185/C, Dalupitiya Road",
    locality: "Enderamulla, Wattala",
    region: "Western Province",
    postalCode: "11300",
    country: "LK",
  },
  hours: "7.00 AM – 8.00 PM daily",
  social: {
    facebook: "https://www.facebook.com/ayulankaayurvedahospital",
    instagram: "https://www.instagram.com/ayulankaayurveda",
  },
  stats: [
    { value: "2010", label: "Caring since", countTo: undefined },
    { value: "5", label: "Ayurvedic doctors", countTo: 5 },
    { value: "3", label: "Locations", countTo: 3 },
    { value: "50+", label: "Team members", countTo: 50 },
  ],
} as const;

type NavLink = { label: string; href: string };
export const mainNav: (NavLink & { children?: NavLink[] })[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', children: [
    { label: 'Prime Care', href: '/services/prime-care' },
    { label: 'Elite Care', href: '/services/elite-care' },
    { label: 'Herbal Mart', href: '/services/herbal-mart' },
  ] },
  { label: 'Image Gallery', href: '/about/gallery' },
  { label: 'Facilities', href: '/about/facilities' },
  { label: 'Contact us', href: '/contact', children: [
    { label: 'Request an appointment', href: '/appointments' },
    { label: 'Pricing & inclusions', href: '/pricing' },
    { label: 'Your first visit', href: '/your-first-visit' },
    { label: 'Travel guide', href: '/travel' },
    { label: 'Ayurveda guides', href: '/guides' },
    { label: 'Patient stories · demo', href: '/patient-stories' },
  ] },
  { label: 'Our Locations', href: '/locations', children: [
    { label: 'Sigiriya Branch', href: '/locations/sigiriya' },
    { label: 'Wattala Branch', href: '/locations/wattala' },
    { label: 'Kottawa Branch', href: '/locations/kottawa' },
  ] },
];

export const footerNav = [
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services" },
      { label: "Prime Care", href: "/services/prime-care" },
      { label: "Elite Care", href: "/services/elite-care" },
      { label: "Herbal Mart", href: "/services/herbal-mart" },
      { label: "Facilities", href: "/about/facilities" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Treatments", href: "/treatments" },
      { label: "Programmes", href: "/programmes" },
      { label: "Locations", href: "/locations" },
      { label: "Doctors", href: "/doctors" },
      { label: "Image Gallery", href: "/about/gallery" },
      { label: "Ayurveda guides", href: "/guides" },
      { label: "Patient stories · demo", href: "/patient-stories" },
    ],
  },
  {
    title: "Plan your visit",
    links: [
      { label: "Request an appointment", href: "/appointments" },
      { label: "Pricing & inclusions", href: "/pricing" },
      { label: "Your first visit", href: "/your-first-visit" },
      { label: "Travel to Ayu Lanka", href: "/travel" },
    ],
  },
  {
    title: "Branches",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Wattala hospital", href: "/locations/wattala" },
      { label: "Sigiriya centre", href: "/locations/sigiriya" },
      { label: "Kottawa clinic", href: "/locations/kottawa" },
    ],
  },
] as const;

export const legalNav = [
  { label: "Privacy policy", href: "/legal/privacy-policy" },
  { label: "Terms of use", href: "/legal/terms" },
  { label: "Medical disclaimer", href: "/legal/medical-disclaimer" },
  { label: "Cancellation policy", href: "/legal/cancellation-policy" },
] as const;

export const medicalDisclaimer =
  "Ayurveda is complementary care. It is not a substitute for emergency treatment, diagnosis or conventional medical care. Always speak with a qualified doctor about your condition and before changing any medication.";
