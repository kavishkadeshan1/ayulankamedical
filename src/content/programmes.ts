export type Programme = {
  slug: string;
  name: string;
  duration: string;
  location: string;
  tagline: string;
  summary: string;
  description: string[];
  bestFor: string[];
  notFor: string[];
  inclusions: string[];
  exclusions: string[];
  rhythm: { label: string; title: string; detail: string }[];
  therapies: string[];
  image: string;
  imageAlt: string;
  priceNote: string;
  featured?: boolean;
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
};

const standardInclusions = [
  "Initial Ayurvedic doctor consultation",
  "A personal treatment and lifestyle plan",
  "Daily therapies as prescribed by your doctor",
  "Herbal medicines prepared or dispensed by our pharmacy",
  "Regular doctor check-ins during your programme",
  "Diet and daily-routine guidance",
  "A written plan to continue at home",
];

const standardExclusions = [
  "Accommodation — we arrange partner hotels separately",
  "Meals — can be arranged with your partner hotel",
  "Flights, visa and travel insurance",
  "Airport transfers — quoted separately",
  "Additional therapies, excursions or laboratory tests",
];

export const programmes: Programme[] = [
  {
    slug: "3-day-sigiriya-escape",
    name: "3-Day Sigiriya Escape",
    duration: "3 days",
    location: "Sigiriya",
    tagline: "A short reset for tired travellers.",
    summary:
      "A compact introduction to doctor-led Ayurveda for travellers who want to slow down, sleep better and recover from the road without giving up their itinerary.",
    description: [
      "The 3-Day Sigiriya Escape is designed for guests who are already travelling through the Cultural Triangle and want a meaningful wellness experience rather than a generic hotel massage.",
      "You begin with an Ayurvedic doctor consultation. Your therapist then works from a short, focused plan: gentle oil therapies, head and foot treatments, and practical guidance on sleep, food and pace.",
      "It is a realistic option for a first visit to Ayurveda. If you have a chronic condition or want a deeper Panchakarma process, we will usually recommend a longer programme after consultation.",
    ],
    bestFor: [
      "Travellers with 2–3 days in Sigiriya",
      "Stress, travel fatigue and disrupted sleep",
      "A first, low-commitment introduction to Ayurveda",
      "Guests who want treatments alongside sightseeing",
    ],
    notFor: [
      "Advanced Panchakarma or deep detoxification",
      "Anyone who needs urgent medical care",
      "Conditions that require daily hospital monitoring",
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    rhythm: [
      {
        label: "Day 1",
        title: "Consultation and grounding",
        detail:
          "Doctor consultation, body constitution assessment, and a gentle Abhyanga or foot therapy to settle into the programme.",
      },
      {
        label: "Day 2",
        title: "Head, sleep and nervous system",
        detail:
          "Shirodhara or head therapy, a second prescribed body therapy, and practical guidance on sleep and screens.",
      },
      {
        label: "Day 3",
        title: "Integrate and continue",
        detail:
          "A final therapy, doctor review, written home plan and recommendations for the rest of your journey.",
      },
    ],
    therapies: ["Abhyanga", "Shirodhara", "Padalankara foot therapy", "Herbal steam"],
    image: "/images/sigiriya-treatment-room.jpg",
    imageAlt: "Wooden Ayurvedic treatment room at Ayu Lanka Sigiriya",
    priceNote:
      "Pricing is confirmed after your doctor consultation and depends on therapies, season and accommodation. No payment is taken on this website.",
    featured: true,
    faqs: [
      {
        question: "Is accommodation included?",
        answer:
          "No. We do not currently have guest rooms at Sigiriya. We can arrange a partner boutique hotel and include it in your quote.",
      },
      {
        question: "Can I do this programme while sightseeing?",
        answer:
          "Yes. The schedule is deliberately light. We recommend planning Sigiriya Rock or Dambulla for the morning and treatments for the late afternoon.",
      },
      {
        question: "What happens after I enquire?",
        answer:
          "Our team will ask a few questions, arrange a doctor review and send a personal programme and quote. Nothing is charged online.",
      },
    ],
    seoTitle: "3-Day Ayurveda Escape in Sigiriya | Ayu Lanka",
    seoDescription:
      "A doctor-led 3-day Ayurveda programme in Sigiriya for travel fatigue, stress and sleep. Consultation, daily therapies and a personal plan.",
  },
  {
    slug: "7-day-sigiriya-reset",
    name: "7-Day Sigiriya Reset",
    duration: "7 days",
    location: "Sigiriya",
    tagline: "A doctor-led reset for stress, sleep and travel fatigue.",
    summary:
      "Our flagship week: a proper pause in the Cultural Triangle, with daily treatments, doctor check-ins and enough time for the nervous system to settle.",
    description: [
      "Seven days is often the point where guests stop feeling like they are on holiday and start feeling the deeper effect of daily Ayurvedic care. The Sigiriya Reset is built around that shift.",
      "Your week begins with a full consultation. Your doctor considers your sleep, digestion, stress, pain, medical history and the pace of your trip, then prescribes a rhythm of therapies, herbal support, food and rest.",
      "There is space for Sigiriya and Dambulla, but the programme is not a sightseeing package with treatments attached. It is a week of care, with time to be quiet.",
    ],
    bestFor: [
      "Burnout, poor sleep and nervous exhaustion",
      "Travellers who can commit a full week",
      "Guests who want a doctor-reviewed plan, not a menu",
      "A first deeper Ayurveda experience",
    ],
    notFor: [
      "Guests who only have 2–3 days",
      "Advanced Panchakarma, which usually needs 14–21 days",
      "Anyone needing acute medical supervision",
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    rhythm: [
      {
        label: "Day 1",
        title: "Arrive and consult",
        detail:
          "Doctor consultation, health history, constitution assessment and a gentle first therapy.",
      },
      {
        label: "Day 2",
        title: "Settle the nervous system",
        detail:
          "Abhyanga and Shirodhara, with guidance on sleep, caffeine, screens and meal timing.",
      },
      {
        label: "Day 3",
        title: "Deepen the plan",
        detail:
          "A second doctor check-in. Therapies are adjusted based on how your body and sleep are responding.",
      },
      {
        label: "Day 4",
        title: "Rest and reset",
        detail:
          "A quieter treatment day, herbal steam and time in nature. Optional gentle yoga or breathing practice.",
      },
      {
        label: "Day 5",
        title: "Digestion and energy",
        detail:
          "Therapies focused on digestion and energy, with a review of food, hydration and daily routine.",
      },
      {
        label: "Day 6",
        title: "Consolidate",
        detail:
          "A longer treatment sequence and a practical conversation about what you will take home.",
      },
      {
        label: "Day 7",
        title: "Review and continue",
        detail:
          "Final doctor review, written home plan, herbal prescriptions and follow-up recommendations.",
      },
    ],
    therapies: [
      "Abhyanga",
      "Shirodhara",
      "Pizhichil",
      "Herbal steam",
      "Padalankara foot therapy",
      "Guided rest and breathing",
    ],
    image: "/images/sigiriya-corridor.jpg",
    imageAlt: "Calm corridor at Ayu Lanka Sigiriya wellness centre",
    priceNote:
      "Pricing is confirmed after your doctor consultation and depends on therapies, season and accommodation. No payment is taken on this website.",
    featured: true,
    faqs: [
      {
        question: "How many treatments will I have each day?",
        answer:
          "Most guests have one to two therapies a day, plus doctor check-ins. The exact number is prescribed after consultation and adjusted during the week.",
      },
      {
        question: "Is this a silent retreat?",
        answer:
          "No. It is a calm, doctor-led programme, not a silent retreat. You can sightsee, read and rest between treatments. We simply ask you to keep the pace gentle.",
      },
      {
        question: "Can my partner join?",
        answer:
          "Yes. Partners are welcome, either on the same programme or with a lighter treatment plan. Please tell us when you enquire.",
      },
      {
        question: "Can you accommodate dietary needs?",
        answer:
          "We will ask about allergies and dietary needs before you arrive and coordinate with your partner hotel.",
      },
    ],
    seoTitle: "7-Day Ayurveda Reset in Sigiriya, Sri Lanka | Ayu Lanka",
    seoDescription:
      "A doctor-led 7-day Ayurveda programme in Sigiriya for stress, sleep and burnout. Daily therapies, doctor check-ins and partner hotel options.",
  },
  {
    slug: "14-day-rejuvenation",
    name: "14-Day Rejuvenation",
    duration: "14 days",
    location: "Sigiriya",
    tagline: "Time for the body to respond.",
    summary:
      "Two weeks of doctor-led care for guests who want to address a persistent concern, not just recover from a holiday.",
    description: [
      "Fourteen days gives your doctor enough time to see how you respond and adjust the plan. It is the programme we recommend for persistent pain, skin concerns, digestive complaints, fatigue and the later stages of burnout.",
      "The first week focuses on settling the system and establishing a rhythm. The second week deepens the therapeutic work and builds the aftercare plan.",
      "This is still complementary care. If you are under the care of a specialist at home, we will work alongside them and ask for relevant medical information before treatment.",
    ],
    bestFor: [
      "Persistent pain, skin or digestive concerns",
      "Deep fatigue and long-running stress",
      "Guests who want a measured, doctor-supervised programme",
      "A first Panchakarma-style process, where appropriate",
    ],
    notFor: [
      "Guests with less than two weeks",
      "Anyone who cannot provide a clear medical history",
      "Acute or unstable medical conditions",
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    rhythm: [
      {
        label: "Days 1–2",
        title: "Assessment",
        detail:
          "Extended consultation, medical history review, baseline measurements and a personal plan.",
      },
      {
        label: "Days 3–6",
        title: "Prepare and settle",
        detail:
          "Diet and routine guidance, daily therapies and a gradual deepening of the treatment sequence.",
      },
      {
        label: "Days 7–10",
        title: "Main therapeutic phase",
        detail:
          "The core therapies for your condition, with doctor reviews and adjustments every two to three days.",
      },
      {
        label: "Days 11–13",
        title: "Rebuild and integrate",
        detail:
          "Gentler therapies, energy management and a practical plan for returning home.",
      },
      {
        label: "Day 14",
        title: "Review and aftercare",
        detail:
          "Final assessment, written plan, herbal prescriptions and follow-up call arrangements.",
      },
    ],
    therapies: [
      "Abhyanga",
      "Shirodhara",
      "Pizhichil",
      "Kati Basti",
      "Herbal steam",
      "Diet and routine guidance",
    ],
    image: "/images/oil-massage.jpg",
    imageAlt: "Ayurvedic oil massage with herbal oils and leaves",
    priceNote:
      "Pricing is confirmed after your doctor consultation and depends on therapies, season and accommodation. No payment is taken on this website.",
    featured: true,
    faqs: [
      {
        question: "Will I be able to sightsee?",
        answer:
          "Yes, in moderation. The programme is designed with rest in mind. We will help you plan lighter days around your treatments.",
      },
      {
        question: "Do I need to fast?",
        answer:
          "Only if your doctor prescribes it. Do not fast before your consultation. We will give you clear instructions if a dietary preparation is needed.",
      },
      {
        question: "Can you work with my specialist at home?",
        answer:
          "Yes. With your consent, we can coordinate with your treating doctor and ask for relevant reports before your programme.",
      },
    ],
    seoTitle: "14-Day Ayurveda Rejuvenation in Sri Lanka | Ayu Lanka",
    seoDescription:
      "A 14-day doctor-led Ayurveda programme in Sigiriya for persistent pain, skin, digestion, fatigue and burnout. Personal therapies and aftercare.",
  },
  {
    slug: "21-day-panchakarma",
    name: "21-Day Panchakarma",
    duration: "21 days",
    location: "Sigiriya or Wattala",
    tagline: "The full classical process, prescribed and supervised.",
    summary:
      "A longer, doctor-supervised Panchakarma programme for guests who need a deeper therapeutic process and can commit three weeks.",
    description: [
      "Panchakarma is not a generic detox. In classical Ayurveda it is a structured process of preparation, cleansing and rebuilding, prescribed for a specific person and a specific health picture.",
      "Our 21-day programme allows enough time for the preparatory phase, the main therapeutic phase and a proper rebuild. Your doctor will decide which procedures are appropriate; not every guest needs all five.",
      "Because of the intensity, we ask for a detailed medical history and may request blood tests or a letter from your treating doctor. This programme is not suitable for everyone.",
    ],
    bestFor: [
      "Chronic conditions where a longer process is appropriate",
      "Guests who can commit three weeks",
      "People seeking a classical, doctor-supervised Panchakarma",
      "Guests who want a structured aftercare plan",
    ],
    notFor: [
      "Pregnancy, unless cleared by your obstetrician",
      "Acute illness, unstable heart conditions or uncontrolled diabetes",
      "Anyone who cannot attend regular doctor reviews",
      "Guests looking for a short detox",
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    rhythm: [
      {
        label: "Days 1–3",
        title: "Clinical assessment",
        detail:
          "Detailed consultation, medical history, medication review and baseline investigations if needed.",
      },
      {
        label: "Days 4–7",
        title: "Preparation",
        detail:
          "Internal and external preparation as prescribed, including diet, oil therapies and routine.",
      },
      {
        label: "Days 8–14",
        title: "Main therapeutic phase",
        detail:
          "The prescribed Panchakarma procedures, with daily monitoring and adjustments.",
      },
      {
        label: "Days 15–19",
        title: "Rebuild",
        detail:
          "Gentle therapies, herbal support, food and rest to restore strength and digestion.",
      },
      {
        label: "Days 20–21",
        title: "Review and aftercare",
        detail:
          "Final clinical review, written home plan, prescriptions and follow-up schedule.",
      },
    ],
    therapies: [
      "Doctor-supervised Panchakarma",
      "Abhyanga",
      "Swedana",
      "Shirodhara",
      "Pizhichil",
      "Diet and lifestyle programme",
    ],
    image: "/images/herbal-pharmacy.jpg",
    imageAlt: "Herbal medicines on shelves at the Ayu Lanka pharmacy",
    priceNote:
      "Panchakarma pricing is quoted after clinical review because the programme is tailored to your condition. No payment is taken on this website.",
    featured: true,
    faqs: [
      {
        question: "Is Panchakarma safe?",
        answer:
          "When prescribed and supervised by a qualified Ayurvedic doctor, it can be appropriate for some people. It is not suitable for everyone, which is why we review your history first.",
      },
      {
        question: "Can I take my regular medication?",
        answer:
          "Do not stop or change any prescribed medication. Tell us everything you take and we will coordinate with your treating doctor.",
      },
      {
        question: "Where can I stay?",
        answer:
          "At Sigiriya we arrange partner hotels. At Wattala, we can recommend hotels close to the hospital. Accommodation is quoted separately.",
      },
    ],
    seoTitle: "21-Day Panchakarma in Sri Lanka | Ayu Lanka",
    seoDescription:
      "A doctor-supervised 21-day Panchakarma programme in Sri Lanka at Ayu Lanka Sigiriya or Wattala. Clinical assessment, therapies and aftercare.",
  },
  {
    slug: "day-therapies",
    name: "Day Therapies",
    duration: "3 hours – 1 day",
    location: "Sigiriya",
    tagline: "A single day of care, made for you.",
    summary:
      "Short signature therapies and the Sarvanga Santhi one-day retreat for travellers who cannot stay for a multi-day programme.",
    description: [
      "Not every guest can commit a week. Our day therapies offer a focused introduction to Ayurveda, with a consultation and a treatment plan built around how you feel today.",
      "Choose a three-hour signature therapy or the Sarvanga Santhi one-day retreat, which combines body therapies, Shirodhara, a herbal lunch and time to rest.",
      "Day therapies are available at Sigiriya. If you are staying in Colombo, selected therapies are also available at Wattala.",
    ],
    bestFor: [
      "Travellers with one free day",
      "Stress, tired legs and travel fatigue",
      "A first experience of Ayurveda",
      "Guests who want a treatment without a full programme",
    ],
    notFor: [
      "Deep detoxification or Panchakarma",
      "Acute illness",
      "Anyone who has been advised to avoid oil therapies",
    ],
    inclusions: [
      "Brief Ayurvedic consultation",
      "One or more prescribed therapies",
      "Herbal tea",
      "A short home-care recommendation",
    ],
    exclusions: [
      "Accommodation",
      "Airport transfers",
      "Additional therapies",
      "Medical investigations",
    ],
    rhythm: [
      {
        label: "Before",
        title: "Consultation",
        detail:
          "A short consultation to check your health, preferences and any contraindications.",
      },
      {
        label: "Therapy",
        title: "Your treatment",
        detail:
          "A prescribed combination of Abhyanga, Shirodhara, head, foot or facial therapy.",
      },
      {
        label: "After",
        title: "Rest and guidance",
        detail:
          "Herbal tea, a few minutes of rest and simple advice for the next day.",
      },
    ],
    therapies: [
      "Sarvanga Santhi one-day retreat",
      "Pure relaxation therapy",
      "Sheershananda head therapy",
      "Padalankara foot therapy",
      "Wakthra Lalani facial therapy",
      "Charma Deepani body nourishment",
    ],
    image: "/images/facial-therapy.jpg",
    imageAlt: "Ayurvedic facial therapy at Ayu Lanka",
    priceNote:
      "Day therapy prices are confirmed when you enquire. No payment is taken on this website.",
    faqs: [
      {
        question: "Do I need to book ahead?",
        answer:
          "Yes. We recommend contacting us at least a few days before you would like to visit so we can confirm therapist availability.",
      },
      {
        question: "Can I choose the therapy?",
        answer:
          "You can tell us what you would like, but the final choice is confirmed after a short consultation. Some therapies are not suitable for everyone.",
      },
      {
        question: "Is lunch included?",
        answer:
          "The Sarvanga Santhi one-day retreat includes a herbal lunch. Shorter therapies include herbal tea.",
      },
    ],
    seoTitle: "Ayurveda Day Therapies in Sigiriya | Ayu Lanka",
    seoDescription:
      "Ayurvedic day therapies and the Sarvanga Santhi one-day retreat in Sigiriya. Doctor consultation, personalised treatments and herbal lunch.",
  },
  {
    slug: "custom-programme",
    name: "Custom Programme",
    duration: "Tailored",
    location: "Sigiriya, Wattala or Kottawa",
    tagline: "Tell us what you need. We will build the plan.",
    summary:
      "A tailored programme for guests with specific health goals, limited dates, accessibility needs or a desire to combine locations.",
    description: [
      "Some guests need something that does not fit a standard duration. You may be travelling with a partner who has different needs, recovering from surgery, managing a long-term condition, or trying to fit care around a family visit.",
      "We start with a conversation and a medical review, then propose a programme across one or more of our locations. If we cannot help safely, we will tell you.",
      "Custom programmes are also available for travel agents, hotels and corporate groups.",
    ],
    bestFor: [
      "Specific health goals or accessibility needs",
      "Guests combining Sigiriya and Colombo",
      "Couples with different treatment needs",
      "Travel agents and small groups",
    ],
    notFor: [
      "Emergency care",
      "Anyone who has not shared a complete medical history",
    ],
    inclusions: [
      "A planning conversation with our team",
      "Doctor review before a proposal",
      "A written programme and quote",
      "Coordination across locations",
    ],
    exclusions: [
      "Accommodation and flights",
      "Transfers and excursions",
      "Services not listed in the final proposal",
    ],
    rhythm: [
      {
        label: "Step 1",
        title: "Tell us",
        detail:
          "Share your dates, goals, health context and any accessibility needs. Please do not send sensitive medical records by the website form.",
      },
      {
        label: "Step 2",
        title: "Review",
        detail:
          "Our team and an Ayurvedic doctor review what you have shared and identify whether we can help safely.",
      },
      {
        label: "Step 3",
        title: "Proposal",
        detail:
          "You receive a written programme, inclusions, accommodation options and a quote.",
      },
    ],
    therapies: ["Prescribed after consultation"],
    image: "/images/hero-sigiriya.jpg",
    imageAlt: "Sigiriya Rock Fortress at sunrise",
    priceNote:
      "Custom programmes are quoted individually. No payment is taken on this website.",
    faqs: [
      {
        question: "Can you help with a group?",
        answer:
          "Yes. We can plan small groups, retreats and travel-agent itineraries. Contact us with the group size and dates.",
      },
      {
        question: "Can I split my stay between locations?",
        answer:
          "Yes. Many guests combine Sigiriya with a consultation or treatment at Wattala. We will coordinate the schedule.",
      },
      {
        question: "How long does a proposal take?",
        answer:
          "We aim to respond within one business day. A tailored proposal usually takes two to three business days after the doctor review.",
      },
    ],
    seoTitle: "Custom Ayurveda Programmes in Sri Lanka | Ayu Lanka",
    seoDescription:
      "Tailored Ayurveda programmes in Sri Lanka for specific health goals, couples, groups and travel agents. Doctor-reviewed proposals.",
  },
];

export function getProgramme(slug: string) {
  return programmes.find((programme) => programme.slug === slug);
}

export const featuredProgrammes = programmes.filter((programme) => programme.featured);
