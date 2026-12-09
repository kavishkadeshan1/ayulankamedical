export type Treatment = {
  slug: string;
  name: string;
  category: "Pain & mobility" | "Skin" | "Digestion" | "Mind & sleep" | "Women's health" | "Detox & recovery" | "Metabolic health";
  tagline: string;
  summary: string;
  quickAnswer: string;
  symptoms: string[];
  approach: { title: string; detail: string }[];
  protocol: { title: string; detail: string }[];
  whatToExpect: string[];
  safety: string[];
  relatedProgrammes: string[];
  image: string;
  imageAlt: string;
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
};

export const treatments: Treatment[] = [
  {
    slug: "pain-and-arthritis",
    name: "Pain & Arthritis",
    category: "Pain & mobility",
    tagline: "A whole-person plan for persistent joint pain.",
    summary:
      "Ayurvedic care for arthritis, joint stiffness and recurring pain, prescribed alongside your existing medical care.",
    quickAnswer:
      "Ayurveda may support people living with arthritis and persistent joint pain through individualised diet, lifestyle, herbal support and therapies such as Abhyanga and Kati Basti. It is complementary care, not a cure, and should sit alongside your rheumatology or GP care.",
    symptoms: [
      "Joint stiffness, especially in the morning",
      "Knee, hip, shoulder or wrist pain",
      "Swelling and reduced range of movement",
      "Pain that worsens with cold, damp weather",
      "Fatigue and low mood associated with chronic pain",
    ],
    approach: [
      {
        title: "Understand the whole picture",
        detail:
          "Your doctor reviews your diagnosis, medication, digestion, sleep, stress and daily routine. Pain is never treated in isolation.",
      },
      {
        title: "Reduce the load",
        detail:
          "We look at food, movement, sleep and stress as factors that can either support or aggravate inflammation and pain.",
      },
      {
        title: "Work locally and systemically",
        detail:
          "Therapies may include warm oil massage, herbal poultices, steam and localised treatments such as Kati Basti, alongside prescribed herbal support.",
      },
      {
        title: "Build a plan you can keep",
        detail:
          "You leave with a realistic home routine, not a list you cannot follow. We coordinate with your treating doctor where needed.",
      },
    ],
    protocol: [
      {
        title: "Consultation",
        detail:
          "A detailed history, medication review and assessment of movement, digestion, sleep and stress.",
      },
      {
        title: "Personal plan",
        detail:
          "Your doctor proposes a combination of therapies, herbal support, diet and routine, with clear goals.",
      },
      {
        title: "Treatment",
        detail:
          "A course of therapies at Wattala or Sigiriya, adjusted as your body responds.",
      },
      {
        title: "Review",
        detail:
          "Progress is reviewed during the programme and a home plan is prepared before you leave.",
      },
    ],
    whatToExpect: [
      "A first consultation usually takes 30–45 minutes.",
      "Therapies are gentle and adapted to your mobility.",
      "Some people notice reduced stiffness and better sleep within a week; others need longer.",
      "We do not ask you to stop prescribed medication.",
    ],
    safety: [
      "Seek urgent medical care for sudden severe joint pain, fever, unexplained weight loss, a hot swollen joint, or new weakness or numbness.",
      "Tell us about blood thinners, recent surgery, pregnancy or active infection before any therapy.",
      "Ayurveda does not replace rheumatology, orthopaedic or pain-management care.",
    ],
    relatedProgrammes: ["14-day-rejuvenation", "7-day-sigiriya-reset", "day-therapies"],
    image: "/images/oil-massage.jpg",
    imageAlt: "Warm herbal oil massage for pain and stiffness",
    faqs: [
      {
        question: "Can Ayurveda cure arthritis?",
        answer:
          "There is no reliable cure for most forms of arthritis. Ayurveda may help some people manage pain, stiffness and quality of life alongside conventional care. We do not promise a cure.",
      },
      {
        question: "Can I come while taking medication?",
        answer:
          "Yes, but tell us everything you take. Do not stop or change prescribed medication without your doctor's advice.",
      },
      {
        question: "How long should I stay?",
        answer:
          "A 7-day programme can be a useful start. Persistent pain often needs 14 days or more. Your doctor will advise after consultation.",
      },
    ],
    seoTitle: "Ayurvedic Treatment for Arthritis & Joint Pain | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic support for arthritis and persistent joint pain in Sri Lanka. Personal therapies, herbal support and lifestyle care alongside conventional medicine.",
  },
  {
    slug: "back-and-neck-pain",
    name: "Back & Neck Pain",
    category: "Pain & mobility",
    tagline: "Care for the spine, without ignoring the cause.",
    summary:
      "Ayurvedic therapies and lifestyle care for mechanical back pain, neck stiffness and sciatica, with clear safety checks.",
    quickAnswer:
      "Ayurveda may support mechanical back and neck pain through warm oil therapies, herbal poultices, steam, movement guidance and posture habits. We screen for red flags first and work alongside your doctor or physiotherapist. It is not a substitute for emergency or neurological care.",
    symptoms: [
      "Lower back pain or stiffness",
      "Neck pain and tension headaches",
      "Sciatica-type pain travelling down the leg",
      "Pain after long desk work or travel",
      "Reduced mobility in the morning",
    ],
    approach: [
      {
        title: "Screen first",
        detail:
          "We check for warning signs that need medical investigation before offering therapy.",
      },
      {
        title: "Release and mobilise",
        detail:
          "Warm oil, herbal poultices, steam and gentle manual therapies can help settle muscular tension.",
      },
      {
        title: "Change the daily pattern",
        detail:
          "We look at sitting, sleep, lifting, travel and stress, because back pain rarely comes from the back alone.",
      },
      {
        title: "Coordinate care",
        detail:
          "With your consent, we can work alongside your physiotherapist or orthopaedic doctor.",
      },
    ],
    protocol: [
      {
        title: "Assessment",
        detail:
          "A doctor reviews your history, movement, sensation and any previous scans or diagnoses.",
      },
      {
        title: "Treatment plan",
        detail:
          "A prescribed course of local and full-body therapies, with herbal support where appropriate.",
      },
      {
        title: "Therapy",
        detail:
          "Treatments such as Abhyanga, Kati Basti, herbal steam and gentle stretching guidance.",
      },
      {
        title: "Home plan",
        detail:
          "Practical guidance on posture, movement, sleep and when to return for review.",
      },
    ],
    whatToExpect: [
      "The first session includes a safety screen and movement assessment.",
      "Therapies are adjusted if you are in acute pain.",
      "You may be asked to bring recent scans or a doctor's letter.",
      "Improvement is often gradual; we review rather than promise a fixed outcome.",
    ],
    safety: [
      "Seek urgent care for loss of bladder or bowel control, saddle numbness, progressive leg weakness, fever, or pain after significant trauma.",
      "Tell us if you have osteoporosis, a spinal fracture, cancer, or recent spinal surgery.",
      "Do not delay medical assessment for new or worsening neurological symptoms.",
    ],
    relatedProgrammes: ["7-day-sigiriya-reset", "14-day-rejuvenation", "day-therapies"],
    image: "/images/sigiriya-treatment-room.jpg",
    imageAlt: "Ayurvedic treatment room prepared for a back therapy",
    faqs: [
      {
        question: "Can you treat sciatica?",
        answer:
          "We can support some people with sciatica-type pain after a medical assessment. If you have weakness, numbness or bladder symptoms, seek medical care first.",
      },
      {
        question: "Do I need a scan?",
        answer:
          "Not always. If you have recent scans or a diagnosis, bring them. Your doctor will advise if further assessment is needed.",
      },
      {
        question: "Is massage safe for a slipped disc?",
        answer:
          "It depends on the disc, the symptoms and the stage. We screen carefully and may avoid certain therapies. Medical clearance may be required.",
      },
    ],
    seoTitle: "Ayurvedic Treatment for Back & Neck Pain | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic care for back pain, neck stiffness and sciatica in Sri Lanka. Safety screening, personal therapies and lifestyle guidance.",
  },
  {
    slug: "skin-psoriasis-eczema",
    name: "Skin: Psoriasis & Eczema",
    category: "Skin",
    tagline: "Calmer skin, treated from the inside out.",
    summary:
      "Ayurvedic care for psoriasis, eczema and persistent skin inflammation, alongside dermatology care.",
    quickAnswer:
      "Ayurveda may support some people with psoriasis and eczema through individualised diet, herbal support, oil therapies and stress care. It is complementary to dermatology. We do not promise a cure, and active infection or severe flares need medical assessment first.",
    symptoms: [
      "Dry, scaly or inflamed patches",
      "Itching and skin sensitivity",
      "Flaking or cracking",
      "Flare-ups linked to stress, weather or diet",
      "Skin changes affecting confidence and sleep",
    ],
    approach: [
      {
        title: "Look beyond the skin",
        detail:
          "Your doctor reviews digestion, sleep, stress, medication and family history, not just the rash.",
      },
      {
        title: "Settle inflammation",
        detail:
          "Gentle external therapies and herbal support may be prescribed, depending on the state of your skin.",
      },
      {
        title: "Support the system",
        detail:
          "Diet, routine and stress care are central. We avoid aggressive detox language and unrealistic timelines.",
      },
      {
        title: "Coordinate with dermatology",
        detail:
          "We ask about your current treatment and encourage you to keep seeing your dermatologist.",
      },
    ],
    protocol: [
      {
        title: "Consultation",
        detail:
          "A full history, skin assessment and review of current creams, medication and triggers.",
      },
      {
        title: "Plan",
        detail:
          "A personalised combination of external care, herbal support, diet and routine.",
      },
      {
        title: "Treatment",
        detail:
          "Gentle therapies selected for your skin type and current level of inflammation.",
      },
      {
        title: "Review",
        detail:
          "We track changes and adjust. If the skin is worsening or infected, we refer you for medical care.",
      },
    ],
    whatToExpect: [
      "We may ask for photographs and a dermatology summary.",
      "Not all skin conditions are suitable for oil therapies.",
      "Improvement can take weeks, not days.",
      "Stress and sleep are treated as part of the plan.",
    ],
    safety: [
      "Seek urgent care for rapidly spreading rash, fever, blistering, pus, or skin that is hot and painful.",
      "Tell us about immunosuppressant medication, biologics, pregnancy or recent skin infection.",
      "Do not stop prescribed creams or medication without your dermatologist's advice.",
    ],
    relatedProgrammes: ["14-day-rejuvenation", "7-day-sigiriya-reset", "day-therapies"],
    image: "/images/facial-therapy.jpg",
    imageAlt: "Gentle Ayurvedic facial therapy",
    faqs: [
      {
        question: "Can Ayurveda clear psoriasis?",
        answer:
          "Some people report improvement in symptoms alongside conventional care, but psoriasis is a long-term condition and responses vary. We do not promise clearance.",
      },
      {
        question: "Will you take me off my medication?",
        answer:
          "No. We do not change prescribed medication. We work alongside your dermatologist and ask you to keep them informed.",
      },
      {
        question: "How long before I see a change?",
        answer:
          "Many guests need at least two to four weeks of consistent care, and some need longer. Your doctor will set realistic expectations.",
      },
    ],
    seoTitle: "Ayurvedic Care for Psoriasis & Eczema | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic support for psoriasis and eczema in Sri Lanka. Personal diet, herbal and therapy plans alongside dermatology care.",
  },
  {
    slug: "digestive-health",
    name: "Digestive Health",
    category: "Digestion",
    tagline: "Start with the gut, but treat the whole person.",
    summary:
      "Ayurvedic care for bloating, irregular digestion, IBS-type symptoms and low energy, with medical screening where needed.",
    quickAnswer:
      "Ayurveda approaches digestive complaints through food, routine, stress and individual herbal support. It may help some people with bloating, irregular bowels and IBS-type symptoms, but persistent or alarming symptoms need medical investigation first.",
    symptoms: [
      "Bloating and gas",
      "Constipation or loose stools",
      "Acid reflux or indigestion",
      "Irregular appetite and energy",
      "Symptoms that worsen with stress or travel",
    ],
    approach: [
      {
        title: "Screen for causes",
        detail:
          "We ask about blood in the stool, weight loss, persistent vomiting and other warning signs that need medical review.",
      },
      {
        title: "Food as medicine, carefully",
        detail:
          "Your plan is built around foods you can actually find and prepare, not an extreme diet.",
      },
      {
        title: "Support digestion",
        detail:
          "Herbal support, meal timing, sleep and stress care may be part of your plan.",
      },
      {
        title: "Review and adjust",
        detail:
          "Digestion changes slowly. We review symptoms and adjust rather than adding more supplements.",
      },
    ],
    protocol: [
      {
        title: "Consultation",
        detail:
          "A detailed review of symptoms, food, bowel habits, stress, medication and medical history.",
      },
      {
        title: "Personal plan",
        detail:
          "A practical food and routine plan, with herbal support where appropriate.",
      },
      {
        title: "Treatment",
        detail:
          "Selected therapies such as gentle Abhyanga or herbal steam, depending on your presentation.",
      },
      {
        title: "Follow-up",
        detail:
          "A review of what changed, what did not, and what to continue at home.",
      },
    ],
    whatToExpect: [
      "We may ask you to keep a simple food and symptom diary.",
      "Not every digestive problem is suitable for Ayurvedic treatment.",
      "Changes are usually gradual and depend on consistency.",
      "We refer for medical investigation when warning signs are present.",
    ],
    safety: [
      "Seek medical care for blood in the stool, black stools, unexplained weight loss, persistent vomiting, severe abdominal pain or difficulty swallowing.",
      "Tell us about pregnancy, diabetes, thyroid medication, blood thinners or recent abdominal surgery.",
      "Do not use Ayurvedic treatment to delay investigation of persistent symptoms.",
    ],
    relatedProgrammes: ["14-day-rejuvenation", "7-day-sigiriya-reset", "custom-programme"],
    image: "/images/herbal-pharmacy.jpg",
    imageAlt: "Herbal medicines and preparations at Ayu Lanka",
    faqs: [
      {
        question: "Can Ayurveda help IBS?",
        answer:
          "Some people find dietary and lifestyle support helpful for IBS-type symptoms. We screen for other causes first and do not promise a cure.",
      },
      {
        question: "Do I need to follow a strict diet?",
        answer:
          "Your plan should be realistic. We may suggest changes, but we avoid extreme or unsustainable diets.",
      },
      {
        question: "Can I do a detox?",
        answer:
          "Only if your doctor considers it appropriate. Aggressive detox is not a substitute for investigating digestive symptoms.",
      },
    ],
    seoTitle: "Ayurvedic Treatment for Digestion & IBS Symptoms | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic support for bloating, IBS-type symptoms and digestive health in Sri Lanka. Food, routine and herbal care with medical screening.",
  },
  {
    slug: "stress-sleep-burnout",
    name: "Stress, Sleep & Burnout",
    category: "Mind & sleep",
    tagline: "A calmer nervous system, one day at a time.",
    summary:
      "Ayurvedic care for stress, exhaustion, poor sleep and burnout, with practical routines and gentle therapies.",
    quickAnswer:
      "Ayurveda may support stress, poor sleep and burnout through calming therapies such as Shirodhara, breathing and routine guidance, and a review of food, screens and workload. It is complementary care. If you feel unsafe or have severe symptoms, seek urgent professional help.",
    symptoms: [
      "Difficulty falling or staying asleep",
      "Waking unrefreshed",
      "Irritability and low mood",
      "Mental fatigue and poor concentration",
      "Tension headaches, jaw clenching or digestive changes",
    ],
    approach: [
      {
        title: "Take the pressure down",
        detail:
          "The first goal is not more productivity. It is enough rest for your body to respond.",
      },
      {
        title: "Calm the nervous system",
        detail:
          "Shirodhara, head and foot therapies, breathing and gentle movement can help some people settle.",
      },
      {
        title: "Rebuild the day",
        detail:
          "We look at sleep timing, light, caffeine, food and screens, and make one or two changes at a time.",
      },
      {
        title: "Know the limits",
        detail:
          "Ayurveda does not replace mental-health care. If needed, we encourage you to see a doctor or therapist.",
      },
    ],
    protocol: [
      {
        title: "Consultation",
        detail:
          "A review of sleep, stress, mood, workload, digestion and medical history.",
      },
      {
        title: "Plan",
        detail:
          "A gentle therapy schedule and a realistic daily routine, with herbal support where appropriate.",
      },
      {
        title: "Treatment",
        detail:
          "Shirodhara, head therapy, foot therapy, Abhyanga and rest, prescribed for your capacity.",
      },
      {
        title: "Aftercare",
        detail:
          "A short home routine and guidance on when to seek further support.",
      },
    ],
    whatToExpect: [
      "The first few days may feel emotional as you slow down.",
      "We recommend reducing screens and late nights during the programme.",
      "Sleep often improves gradually, not immediately.",
      "We do not promise to 'fix' burnout in a week.",
    ],
    safety: [
      "If you have thoughts of harming yourself or others, contact emergency services or a crisis line immediately.",
      "Seek medical care for chest pain, severe shortness of breath, fainting or sudden neurological symptoms.",
      "Tell us about psychiatric medication, pregnancy or a recent traumatic event.",
    ],
    relatedProgrammes: ["7-day-sigiriya-reset", "3-day-sigiriya-escape", "day-therapies"],
    image: "/images/head-therapy.jpg",
    imageAlt: "Ayurvedic head and scalp therapy",
    faqs: [
      {
        question: "Is this a digital detox?",
        answer:
          "We recommend reducing screens, but it is not a enforced digital detox. The goal is to create enough quiet for your system to settle.",
      },
      {
        question: "Can I come if I am on antidepressants?",
        answer:
          "Yes, but tell us what you take. Do not change medication without your prescribing doctor's advice.",
      },
      {
        question: "How long should I stay?",
        answer:
          "Three days can help you pause. Seven days or more gives you time to establish a different rhythm.",
      },
    ],
    seoTitle: "Ayurvedic Care for Stress, Sleep & Burnout | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic support for stress, poor sleep and burnout in Sigiriya, Sri Lanka. Calming therapies, routine guidance and rest.",
  },
  {
    slug: "womens-health",
    name: "Women's Health",
    category: "Women's health",
    tagline: "Care that listens to the whole cycle.",
    summary:
      "Ayurvedic support for menstrual health, menopause, fertility support and postnatal recovery, alongside your specialist care.",
    quickAnswer:
      "Ayurveda may support women through menstrual discomfort, menopause symptoms, fertility support and postnatal recovery using diet, lifestyle, herbal support and gentle therapies. It is complementary care and should be coordinated with your gynaecologist or fertility specialist.",
    symptoms: [
      "Painful or irregular periods",
      "Heavy or unpredictable bleeding",
      "Menopause symptoms such as hot flushes and poor sleep",
      "Fertility concerns",
      "Postnatal fatigue and recovery",
    ],
    approach: [
      {
        title: "Listen carefully",
        detail:
          "Your consultation includes cycle history, sleep, stress, digestion and previous investigations.",
      },
      {
        title: "Work with your specialist",
        detail:
          "We do not replace gynaecology or fertility treatment. With consent, we coordinate with your doctor.",
      },
      {
        title: "Support the whole system",
        detail:
          "Food, rest, stress and gentle therapies may be part of your plan, depending on your stage of life.",
      },
      {
        title: "Respect your boundaries",
        detail:
          "You can request a female doctor or therapist. We explain every treatment before it begins.",
      },
    ],
    protocol: [
      {
        title: "Consultation",
        detail:
          "A private history covering cycles, fertility, pregnancy, medication and previous treatment.",
      },
      {
        title: "Plan",
        detail:
          "A personal plan with clear goals and appropriate referrals where needed.",
      },
      {
        title: "Treatment",
        detail:
          "Gentle therapies and herbal support selected for your situation.",
      },
      {
        title: "Review",
        detail:
          "We review progress and coordinate with your specialist where appropriate.",
      },
    ],
    whatToExpect: [
      "You can request a female practitioner.",
      "Some therapies are not suitable during pregnancy or while trying to conceive.",
      "We may ask for recent reports or a specialist letter.",
      "Fertility support is supportive care, not a guarantee of conception.",
    ],
    safety: [
      "Seek urgent care for heavy bleeding with dizziness, severe pelvic pain, fever, or pregnancy complications.",
      "Tell us if you are pregnant, may be pregnant, breastfeeding or trying to conceive.",
      "Do not delay fertility investigations or stop prescribed medication.",
    ],
    relatedProgrammes: ["14-day-rejuvenation", "7-day-sigiriya-reset", "custom-programme"],
    image: "/images/clinic-consultation.jpg",
    imageAlt: "Private Ayurvedic consultation room",
    faqs: [
      {
        question: "Can I request a female doctor?",
        answer:
          "Yes. Please tell us when you enquire and we will confirm availability.",
      },
      {
        question: "Can Ayurveda help with fertility?",
        answer:
          "It may support general wellbeing alongside fertility treatment, but it is not a substitute for fertility investigation or assisted conception.",
      },
      {
        question: "Can I have treatment during pregnancy?",
        answer:
          "Some gentle therapies may be possible with medical clearance, but many are not suitable. Tell us before you book.",
      },
    ],
    seoTitle: "Ayurvedic Women's Health Care in Sri Lanka | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic support for menstrual health, menopause, fertility support and postnatal recovery in Sri Lanka, alongside specialist care.",
  },
  {
    slug: "panchakarma-detox",
    name: "Panchakarma & Detox",
    category: "Detox & recovery",
    tagline: "A classical process, not a wellness gimmick.",
    summary:
      "Doctor-supervised Panchakarma for guests who need a structured cleansing and rebuilding process.",
    quickAnswer:
      "Panchakarma is a classical Ayurvedic process of preparation, cleansing and rebuilding, prescribed for a specific person. It typically takes 14–21 days and requires medical screening. It is not a quick detox and is not suitable for everyone.",
    symptoms: [
      "Chronic conditions where a deeper process is appropriate",
      "Persistent fatigue and low energy",
      "Digestive sluggishness",
      "Recovery after illness",
      "A desire for a structured reset under medical supervision",
    ],
    approach: [
      {
        title: "Screen",
        detail:
          "Your doctor reviews your medical history, medication, blood pressure, digestion and any recent tests.",
      },
      {
        title: "Prepare",
        detail:
          "The body is prepared gradually through diet, oil therapies and routine. This phase cannot be rushed.",
      },
      {
        title: "Cleanse",
        detail:
          "The prescribed procedures are carried out under supervision, with daily monitoring.",
      },
      {
        title: "Rebuild",
        detail:
          "The final phase focuses on digestion, strength, sleep and a realistic plan for home.",
      },
    ],
    protocol: [
      {
        title: "Clinical assessment",
        detail:
          "A detailed consultation and, where needed, laboratory tests or a letter from your doctor.",
      },
      {
        title: "Preparation",
        detail:
          "Internal and external preparation, including diet and oil therapies.",
      },
      {
        title: "Main phase",
        detail:
          "Doctor-supervised procedures, adjusted to how you respond.",
      },
      {
        title: "Aftercare",
        detail:
          "A written plan for food, routine, herbal support and follow-up.",
      },
    ],
    whatToExpect: [
      "Panchakarma is a commitment, not a single treatment.",
      "You will have regular doctor reviews.",
      "Some days are physically and emotionally demanding.",
      "We may decline treatment if it is not safe for you.",
    ],
    safety: [
      "Panchakarma is not suitable during pregnancy, acute illness or unstable medical conditions.",
      "Tell us about heart disease, diabetes, kidney disease, blood thinners or recent surgery.",
      "Do not stop prescribed medication or delay medical investigations.",
    ],
    relatedProgrammes: ["21-day-panchakarma", "14-day-rejuvenation"],
    image: "/images/herbal-flatlay.jpg",
    imageAlt: "Herbal oils, poultices and traditional Ayurvedic preparations",
    faqs: [
      {
        question: "What is the difference between Panchakarma and a detox?",
        answer:
          "Panchakarma is a structured clinical process with preparation, prescribed procedures and rebuilding. A generic detox is often a diet or supplement programme without the same assessment.",
      },
      {
        question: "Do I need 21 days?",
        answer:
          "Not always. Some people need 14 days; others need longer. Your doctor will advise after assessment.",
      },
      {
        question: "Can I do Panchakarma at Wattala?",
        answer:
          "Yes, selected programmes are available at our Wattala hospital. Sigiriya is better suited to a residential-style stay with a partner hotel.",
      },
    ],
    seoTitle: "Panchakarma in Sri Lanka | Doctor-Supervised Detox | Ayu Lanka",
    seoDescription:
      "Doctor-supervised Panchakarma in Sri Lanka at Ayu Lanka Sigiriya or Wattala. Clinical screening, classical preparation, cleansing and aftercare.",
  },
  {
    slug: "weight-metabolic-health",
    name: "Weight & Metabolic Health",
    category: "Metabolic health",
    tagline: "A sustainable plan, not a crash diet.",
    summary:
      "Ayurvedic support for weight management, metabolic health and energy, coordinated with your GP.",
    quickAnswer:
      "Ayurveda may support weight and metabolic health through food, routine, movement, sleep and individual herbal support. It is not a quick-fix diet and does not replace medical care for diabetes, thyroid disease or heart health. We coordinate with your GP.",
    symptoms: [
      "Weight gain or difficulty losing weight",
      "Low energy and sluggishness",
      "Food cravings and irregular meals",
      "Poor sleep",
      "Metabolic concerns that need lifestyle support",
    ],
    approach: [
      {
        title: "Understand the pattern",
        detail:
          "We look at meal timing, sleep, stress, movement and medical history, not just the number on the scale.",
      },
      {
        title: "Build a realistic plan",
        detail:
          "Food should be familiar, affordable and sustainable. We avoid extreme restriction.",
      },
      {
        title: "Support the system",
        detail:
          "Herbal support and selected therapies may be prescribed alongside lifestyle changes.",
      },
      {
        title: "Measure what matters",
        detail:
          "We track energy, sleep, digestion and consistency alongside weight.",
      },
    ],
    protocol: [
      {
        title: "Consultation",
        detail:
          "A review of health history, medication, food, movement, sleep and stress.",
      },
      {
        title: "Plan",
        detail:
          "A personal food and routine plan, with clear and modest goals.",
      },
      {
        title: "Support",
        detail:
          "Selected therapies and herbal support where appropriate.",
      },
      {
        title: "Review",
        detail:
          "Regular check-ins and adjustments. Medical referral where needed.",
      },
    ],
    whatToExpect: [
      "We do not promise rapid weight loss.",
      "Changes are gradual and depend on consistency.",
      "We may ask for recent blood tests.",
      "Your GP remains central to managing diabetes or thyroid disease.",
    ],
    safety: [
      "Seek medical care for chest pain, severe shortness of breath, fainting or sudden weakness.",
      "Tell us about diabetes medication, thyroid medication, blood pressure treatment or a history of eating disorders.",
      "Do not stop prescribed medication or follow an extreme diet without medical advice.",
    ],
    relatedProgrammes: ["14-day-rejuvenation", "7-day-sigiriya-reset", "custom-programme"],
    image: "/images/clinic-detail.jpg",
    imageAlt: "Herbal preparation detail at Ayu Lanka",
    faqs: [
      {
        question: "How much weight can I lose?",
        answer:
          "We do not promise a specific amount. Sustainable change depends on many factors, and extreme claims are not helpful.",
      },
      {
        question: "Can you help with diabetes?",
        answer:
          "We can support lifestyle change alongside your diabetes team. We do not replace medical management or change medication.",
      },
      {
        question: "Do I need a special diet?",
        answer:
          "You need a plan you can keep. We work with familiar foods and make changes gradually.",
      },
    ],
    seoTitle: "Ayurvedic Weight & Metabolic Health Support | Ayu Lanka",
    seoDescription:
      "Doctor-led Ayurvedic support for weight, energy and metabolic health in Sri Lanka. Sustainable food, routine and lifestyle care alongside your GP.",
  },
];

export function getTreatment(slug: string) {
  return treatments.find((treatment) => treatment.slug === slug);
}

export const treatmentCategories = Array.from(
  new Set(treatments.map((treatment) => treatment.category))
);
