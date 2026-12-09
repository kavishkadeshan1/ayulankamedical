export type LegalDocument = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
};

export const legalDocuments: LegalDocument[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description:
      "How Ayu Lanka collects, uses and protects personal and health information.",
    updated: "9 December 2026",
    intro:
      "This policy explains how Ayu Lanka Ayurveda Hospital handles personal information when you use this website, contact us or receive care. It is written to reflect the Sri Lanka Personal Data Protection Act and, where applicable, the EU/UK General Data Protection Regulation.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          "The data controller is Ayu Lanka Ayurveda Hospital, 185/C, Dalupitiya Road, Enderamulla, Wattala 11300, Sri Lanka. You can contact us at info@ayulankamedical.com or +94 112 985 885.",
        ],
      },
      {
        heading: "Information we collect",
        list: [
          "Contact details you provide, such as your name, email address, phone number and country.",
          "Information about your enquiry, such as the programme or treatment you are interested in.",
          "Health information you choose to share with our clinical team, including medical history, medication and reports.",
          "Technical information such as your IP address, browser type and pages visited, if analytics is enabled.",
          "Communications with us by email, phone, WhatsApp or the website form.",
        ],
      },
      {
        heading: "Why we use it",
        list: [
          "To respond to your enquiry and arrange a consultation.",
          "To assess whether our services are appropriate and safe for you.",
          "To provide care, keep clinical records and follow up.",
          "To manage bookings, payments and accommodation arrangements.",
          "To meet legal, regulatory and professional obligations.",
          "To improve our website and services, using aggregated data where possible.",
        ],
      },
      {
        heading: "Health information",
        paragraphs: [
          "Health information is sensitive. We collect only what is necessary for safe care, restrict access to the clinical and operations team, and do not use it for marketing. Please do not send detailed medical records through the general website form; we will provide a secure way to share them when needed.",
        ],
      },
      {
        heading: "Legal basis",
        paragraphs: [
          "Where GDPR applies, we rely on your consent for marketing and certain health data processing, the performance of a contract or steps before a contract for programme arrangements, and our legitimate interests in running and improving the service. We may also process information to comply with legal obligations or protect vital interests.",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "We may share information with partner hotels, transfer providers, laboratories, payment providers and clinical specialists where necessary to deliver your programme, with appropriate confidentiality safeguards. We do not sell personal information.",
          "Our website and email may use service providers such as hosting, email delivery and analytics providers. They process information on our instructions and under appropriate agreements.",
        ],
      },
      {
        heading: "Retention",
        paragraphs: [
          "We keep enquiry information for up to 24 months unless you become a patient or ask us to delete it earlier. Clinical records are kept for the period required by Sri Lankan medical and professional rules. Financial records are kept as required by tax and accounting law.",
        ],
      },
      {
        heading: "Your rights",
        list: [
          "Access the personal information we hold about you.",
          "Ask us to correct inaccurate information.",
          "Ask us to delete information, where the law allows.",
          "Object to or restrict certain processing.",
          "Withdraw consent for marketing at any time.",
          "Complain to the relevant supervisory authority.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "This phase of the website does not load advertising or analytics cookies by default. If analytics is enabled later, we will ask for consent where required and update this policy. Essential cookies needed for the website to function are not used for marketing.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For privacy questions or requests, email info@ayulankamedical.com with the subject 'Privacy request'. We may need to verify your identity before responding.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Use",
    description: "The terms that apply when you use the Ayu Lanka website.",
    updated: "9 December 2026",
    intro:
      "These terms govern your use of this website. By using the site, you agree to them. If you do not agree, please do not use the site.",
    sections: [
      {
        heading: "Information, not medical advice",
        paragraphs: [
          "The content on this website is general information. It is not a diagnosis, prescription or substitute for a consultation with a qualified doctor. You should not delay medical care because of something you read here.",
          "A doctor-patient relationship begins only after a consultation and acceptance by our clinical team. Sending an enquiry does not create that relationship.",
        ],
      },
      {
        heading: "Enquiries and bookings",
        paragraphs: [
          "This website allows you to send an enquiry. It does not take bookings or payments. Any programme, consultation or accommodation arrangement is confirmed separately in writing, with its own price, inclusions and cancellation terms.",
        ],
      },
      {
        heading: "Accuracy",
        paragraphs: [
          "We aim to keep information accurate and current, but details such as hours, services, prices and availability can change. Please confirm important details with our team before travelling.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Ayu Lanka name, logo, text, photographs and design are protected by applicable intellectual property laws. You may share links and short quotations for personal, non-commercial use with attribution. You may not copy or republish substantial content without permission.",
          "Photographs of Sigiriya and other locations may be credited to their original photographers where required.",
        ],
      },
      {
        heading: "Third-party links",
        paragraphs: [
          "We may link to external websites such as maps, hotels, payment providers or health resources. We are not responsible for their content or privacy practices.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of this website. Nothing in these terms limits liability that cannot be limited by law, including liability for death or personal injury caused by negligence.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of Sri Lanka. Disputes are subject to the jurisdiction of the courts of Sri Lanka, unless mandatory consumer law in your country provides otherwise.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Questions about these terms: info@ayulankamedical.com."],
      },
    ],
  },
  {
    slug: "medical-disclaimer",
    title: "Medical Disclaimer",
    description:
      "The limits of Ayurvedic care and when to seek urgent medical help.",
    updated: "9 December 2026",
    intro:
      "Ayurveda is complementary care. It can support wellbeing and some health concerns, but it is not a substitute for emergency treatment, diagnosis or conventional medical care.",
    sections: [
      {
        heading: "No cure claims",
        paragraphs: [
          "We do not promise cures for chronic or serious conditions. Descriptions of treatments on this site explain our approach; they are not guarantees of outcome. Individual responses vary.",
        ],
      },
      {
        heading: "Emergency care",
        paragraphs: [
          "If you have chest pain, severe shortness of breath, sudden weakness or numbness, loss of consciousness, severe bleeding, a seizure, thoughts of harming yourself or another emergency, contact local emergency services immediately. In Sri Lanka, the emergency ambulance service is 1990. Do not rely on this website or an enquiry form for urgent help.",
        ],
      },
      {
        heading: "Medication and specialists",
        paragraphs: [
          "Do not stop or change prescribed medication without your treating doctor's advice. Tell us about all medication, supplements and herbal products. Where appropriate, we will ask for information from your doctor and coordinate care.",
        ],
      },
      {
        heading: "Suitability",
        paragraphs: [
          "Not every treatment is suitable for every person. We may decline or modify treatment after assessing your history. Pregnancy, acute illness, unstable medical conditions, bleeding disorders and recent surgery require particular care.",
        ],
      },
      {
        heading: "Before you travel",
        paragraphs: [
          "If you are travelling to Sri Lanka for care, speak to your own doctor first, arrange travel insurance that covers your condition, and bring enough medication for your trip plus extra. We cannot guarantee the availability of specific medicines in Sri Lanka.",
        ],
      },
    ],
  },
  {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    description:
      "How cancellations and changes are handled for consultations and programmes.",
    updated: "9 December 2026",
    intro:
      "This policy explains the principles we use for cancellations and changes. The specific terms for your programme will be set out in your written confirmation, which takes precedence if there is a conflict.",
    sections: [
      {
        heading: "Enquiries are not bookings",
        paragraphs: [
          "Sending an enquiry through this website does not reserve a date, room or therapist. A booking exists only when we confirm it in writing and any required deposit has been received.",
        ],
      },
      {
        heading: "Consultations",
        paragraphs: [
          "Please give at least 24 hours' notice if you need to change or cancel a consultation. Late cancellations or missed appointments may be charged at the discretion of the clinic, particularly where a doctor or therapist has reserved time.",
        ],
      },
      {
        heading: "Programmes and accommodation",
        paragraphs: [
          "Programme and partner-hotel terms vary by season and supplier. Your written confirmation will set out the deposit, balance due date and cancellation tiers. As a guide, cancellations further from arrival may incur a smaller charge, while late cancellations may incur the full cost of non-refundable accommodation or transfers.",
        ],
      },
      {
        heading: "Medical cancellations",
        paragraphs: [
          "If you cannot travel for a documented medical reason, contact us as early as possible. We will work with our partners to minimise charges, but supplier terms may still apply. Travel insurance is strongly recommended.",
        ],
      },
      {
        heading: "Changes by us",
        paragraphs: [
          "If we need to change a programme for safety, weather, staffing or other reasons, we will offer a reasonable alternative or a refund of the affected service. We are not responsible for costs you incur independently, such as flights.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Approved refunds are returned using the original payment method where possible, within a reasonable period. Bank charges and currency differences may apply.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For cancellation questions, contact info@ayulankamedical.com or call +94 112 985 885.",
        ],
      },
    ],
  },
];

export function getLegalDocument(slug: string) {
  return legalDocuments.find((document) => document.slug === slug);
}
