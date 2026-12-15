export const SITE_CONFIG = {
  name: 'Napa Community Health Center',
  shortName: 'NCHC',
  domain: 'napachc.com',
  email: 'info@napachc.com',
  phoneDisplay: '(707) 255-4300',
  phoneHref: 'tel:+17072554300',
  admissionsPhoneDisplay: '(707) 255-4310',
  address: '3275 Villa Ln, Napa, CA 94558',
  bedsCount: 180,
  hours: 'Open 24 Hours · Visiting Hours Daily 9:00 AM – 8:00 PM',
  logoPath: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_6.34.12_AM_d05fe10d.jpeg',
} as const;

export type ServiceTone = 'green' | 'amber' | 'sky';

export interface ServiceSectionDetail {
  heading: string;
  body: string;
  highlights: string[];
}

export interface ClinicalService {
  slug: string;
  title: string;
  shortDescription: string;
  tone: ServiceTone;
  heroTitle: string;
  heroSubtitle: string;
  overviewTitle: string;
  overviewBody: string;
  featuredCallouts: {
    title: string;
    description: string;
  }[];
  safetyComparison?: {
    heading: string;
    subheading: string;
    pillars: {
      title: string;
      description: string;
      tone: ServiceTone;
    }[];
  };
  sections: ServiceSectionDetail[];
}

export const CLINICAL_SERVICES: ClinicalService[] = [
  {
    slug: 'nursing-care',
    title: 'Nursing Care',
    shortDescription:
      '24-hour licensed skilled nursing, post-surgical recovery, medication administration, and restorative daily assistance.',
    tone: 'amber',
    heroTitle: '24-Hour Skilled Nursing Care in Napa, CA',
    heroSubtitle:
      'Around-the-clock registered nurses and certified nursing assistants deliver attentive medical oversight, post-hospital recovery, and respectful daily living assistance.',
    overviewTitle: 'Clinical Precision With Warmth and Dignity',
    overviewBody:
      'Transitioning from an acute hospital stay requires dependable medical monitoring and personalized rehabilitation. At Napa Community Health Center, our licensed nursing team works closely with local Napa Valley physicians to prevent complications and restore independence.',
    featuredCallouts: [
      {
        title: 'Post-Acute Hospital Recovery',
        description:
          'Focused medical monitoring following orthopedic surgery, stroke, respiratory illness, or complex hospitalizations.',
      },
      {
        title: 'Restorative Rehabilitation Integration',
        description:
          'Nursing routines reinforce physical, occupational, and speech therapy milestones throughout the day.',
      },
    ],
    sections: [
      {
        heading: 'Comprehensive Clinical Monitoring & Medication Safety',
        body: 'Our nursing team manages complex medication schedules, vital sign tracking, diabetic care, and respiratory support with electronic health record accuracy and physician coordination.',
        highlights: [
          '24/7 Registered Nurse (RN) and LVN coverage',
          'Post-operative assessment and pain management',
          'Nutritional coordination with registered dietitians',
          'Fall-prevention protocols and mobility assistance',
        ],
      },
      {
        heading: 'Short-Term Rehabilitation & Long-Term Comfort',
        body: 'Whether a resident joins us for two weeks of focused recovery or ongoing skilled care, suites are designed for comfort, natural light, and rapid nurse call responsiveness.',
        highlights: [
          'Physical, occupational, and speech therapy 7 days a week',
          'Personalized restorative dining and hydration programs',
          'Active family communication and care updates',
        ],
      },
    ],
  },
  {
    slug: 'rehabilitation',
    title: 'Rehabilitation',
    shortDescription:
      'Seven-day-a-week physical, occupational, and speech therapy designed to rebuild strength, mobility, and daily independence.',
    tone: 'green',
    heroTitle: 'Post-Acute Rehabilitation in Napa, CA',
    heroSubtitle:
      'Napa Community Health Center offers individualized physical, occupational, and speech therapy seven days a week to help residents recover safely after surgery, illness, or hospitalization.',
    overviewTitle: 'Restoring Strength and Everyday Independence',
    overviewBody:
      'Our bright rehabilitation gym features parallel bars, gait and balance trainers, and daily-living practice stations. Licensed therapists partner closely with our 24-hour nursing staff and Napa Valley physicians so each resident progresses at a safe, encouraging pace.',
    featuredCallouts: [
      {
        title: 'Physical & Occupational Therapy',
        description:
          'Targeted strength, balance, joint mobility, and everyday self-care training following orthopedic surgery or deconditioning.',
      },
      {
        title: 'Speech & Swallowing Therapy',
        description:
          'Specialized communication, cognitive-linguistic, and dysphagia rehabilitation coordinated with restorative dining.',
      },
    ],
    sections: [
      {
        heading: 'Seven-Day-a-Week Multidisciplinary Therapy',
        body: 'Consistent therapeutic momentum shortens recovery timelines and builds confidence. Our therapy team evaluates each resident upon admission and aligns daily sessions with physician goals and nursing care.',
        highlights: [
          'Physical therapy for gait training, transfers, and joint recovery',
          'Occupational therapy for bathing, dressing, and safe home routines',
          'Speech-language pathology for swallowing safety and cognition',
          'Home safety planning and adaptive equipment guidance before discharge',
        ],
      },
    ],
  },
  {
    slug: 'mental-health-unit',
    title: 'Mental Health Unit',
    shortDescription:
      'Structured behavioral wellness, psychiatric nursing, and compassionate therapeutic support in a calm, secure setting.',
    tone: 'green',
    heroTitle: 'Compassionate Behavioral & Mental Health Care in Napa',
    heroSubtitle:
      'Napa Community Health Center provides dedicated psychiatric nursing, medication stabilization, and structured therapeutic programming tailored to each resident.',
    overviewTitle: 'Whole-Person Behavioral Support',
    overviewBody:
      'Our Mental Health Unit integrates board-certified psychiatric consultation with 24-hour skilled nursing supervision. Residents benefit from calm communal spaces, individualized sensory care plans, and close coordination with family members and community physicians across Napa County.',
    featuredCallouts: [
      {
        title: 'Individualized Behavioral Care Plans',
        description:
          'Multidisciplinary assessments align psychiatric medication management, cognitive support, and daily wellness routines.',
      },
      {
        title: 'Licensed Psychiatric Nursing Around the Clock',
        description:
          'Specially trained registered nurses monitor safety, comfort, and therapeutic progress 24 hours a day.',
      },
    ],
    sections: [
      {
        heading: 'Structured Daily Therapeutic Programming',
        body: 'Consistent daily rhythms reduce anxiety and encourage meaningful social connection. Residents participate in guided group activities, mindfulness sessions, and recreational therapy led by licensed specialists.',
        highlights: [
          'Individual and small-group psychosocial support',
          'Medication reconciliation and physician-monitored titration',
          'Trauma-informed communication and calm living quarters',
          'Discharge planning with Napa County outpatient resources',
        ],
      },
      {
        heading: 'Family Collaboration & Continuity of Care',
        body: 'We partner directly with families and designated representatives through regular care conferences so loved ones stay informed, supported, and confident in every stage of recovery.',
        highlights: [
          'Scheduled multidisciplinary family care conferences',
          'Dedicated social services coordination',
          'Seamless transition support to assisted living or home care',
        ],
      },
    ],
  },
  {
    slug: 'iv-therapies',
    title: 'IV Therapies',
    shortDescription:
      'On-site infusion therapy, IV antibiotics, hydration, and PICC line maintenance administered by certified RNs.',
    tone: 'sky',
    heroTitle: 'Top Rated IV Therapy in Napa',
    heroSubtitle:
      'Napa Community Health Center delivers hospital-grade intravenous infusion therapy, clinical hydration, and vascular access maintenance on site—helping residents recover comfortably without repeated hospital trips.',
    overviewTitle: 'Our Specialized Infusion Services',
    overviewBody:
      'Our certified infusion nursing team administers physician-prescribed intravenous medications, antibiotics, and hydration therapies 24 hours a day under strict sterile protocols and continuous clinical monitoring.',
    featuredCallouts: [
      {
        title: 'Clinical Hydration and Electrolyte Management',
        description:
          'Targeted IV fluid replacement restores electrolyte balance, supports kidney function, and prevents dehydration-related complications during recovery.',
      },
      {
        title: 'Pain And Chronic Symptom Management',
        description:
          'Controlled, physician-ordered infusion protocols provide reliable relief for acute post-surgical discomfort and complex chronic conditions.',
      },
    ],
    safetyComparison: {
      heading: 'Safer And More Effective',
      subheading:
        'How our experienced clinical infusion protocols at Napa Community Health Center protect resident safety and accelerate recovery.',
      pillars: [
        {
          title: 'Strict Sterile Safety Protocols',
          description:
            'Every line placement, dressing change, and medication infusion follows CDC vascular access standards to prevent infection.',
          tone: 'green',
        },
        {
          title: 'Physician-Coordinated Dosing',
          description:
            'On-site RNs work directly with attending physicians and clinical pharmacists to verify therapeutic drug levels and lab panels.',
          tone: 'sky',
        },
        {
          title: 'Fewer Hospital Readmissions',
          description:
            'Prompt initiation of IV antibiotics and hydration in Napa keeps residents stable in a familiar setting rather than returning to the ER.',
          tone: 'amber',
        },
      ],
    },
    sections: [
      {
        heading: 'How Our Experience Makes IV Therapy Safer',
        body: 'Skilled infusion therapy requires more than equipment—it demands seasoned clinical judgment. Our Napa nursing staff monitors infusion sites continuously for early signs of infiltration, phlebitis, or medication sensitivity, adjusting care immediately in coordination with your physician.',
        highlights: [
          '24/7 RN oversight for all peripheral and central venous infusions',
          'Routine laboratory monitoring including renal and drug-trough panels',
          'Dual-verification pharmacy checks prior to every infusion administration',
          'Immediate bedside clinical response without waiting for off-site transport',
        ],
      },
      {
        heading: 'PICC Line and Midline Maintenance',
        body: 'Proper catheter maintenance is essential for multi-week treatment regimens. Our certified nurses perform sterile dressing changes, scheduled flushing, cap replacements, and patency checks to protect long-term venous access.',
        highlights: [
          'Weekly sterile transparent dressing and securement device changes',
          'Heparin and saline lock protocols tailored to catheter type',
          'Ultrasound-coordinated assessment referrals when clinically indicated',
        ],
      },
      {
        heading: 'IV Antibiotic Therapy',
        body: 'Complex infections such as cellulitis, osteomyelitis, pneumonia, or post-surgical infections can be treated completely at Napa Community Health Center, allowing residents to complete multi-week antibiotic courses alongside daily physical therapy.',
        highlights: [
          'Targeted multi-week antimicrobial regimens with pharmacy support',
          'Continuous clinical tracking of fever curves and white blood cell recovery',
          'Integrated probiotic, nutritional, and gut-comfort support',
        ],
      },
    ],
  },
  {
    slug: 'wound-care-management',
    title: 'Wound Care Management',
    shortDescription:
      'Evidence-based wound healing, negative-pressure therapy, surgical incision care, and pressure injury prevention.',
    tone: 'amber',
    heroTitle: 'Specialized Wound Care Management in Napa',
    heroSubtitle:
      'Weekly wound-certified physician rounds paired with daily specialized nursing treatments promote rapid, infection-free tissue healing.',
    overviewTitle: 'Advanced Healing Protocols',
    overviewBody:
      'Complex surgical incisions, diabetic ulcers, venous stasis wounds, and pressure injuries require meticulous sterile care and nutritional optimization. Our interdisciplinary wound team tracks healing measurements weekly to ensure steady progress.',
    featuredCallouts: [
      {
        title: 'Negative-Pressure Wound Therapy',
        description:
          'Modern wound-vac systems and specialized moisture-balancing dressings accelerate granulation and tissue closure.',
      },
      {
        title: 'Nutrition & Offloading Integration',
        description:
          'Registered dietitians pair high-protein meal plans with pressure-redistribution surfaces for complete recovery.',
      },
    ],
    sections: [
      {
        heading: 'Multidisciplinary Wound Rounds & Prevention',
        body: 'Every wound care plan combines sterile dressing techniques, circulatory assessment, and proactive skin-integrity protection tailored to each resident’s mobility level.',
        highlights: [
          'Certified wound care physician and nurse consultations',
          'Post-surgical incision and ostomy care management',
          'Digital measurement tracking for transparent healing progress',
          'Pressure-relieving mattresses and specialized positioning schedules',
        ],
      },
    ],
  },
  {
    slug: 'cardiac-care',
    title: 'Cardiac Care',
    shortDescription:
      'Post-cardiac event rehabilitation, telemetry-informed monitoring, heart failure management, and stamina rebuilding.',
    tone: 'sky',
    heroTitle: 'Post-Acute Cardiac Care & Rehabilitation in Napa',
    heroSubtitle:
      'Structured cardiac recovery, medication optimization, and progressive physical conditioning following heart surgery, heart failure stabilization, or cardiac events.',
    overviewTitle: 'Rebuilding Heart Strength Safely',
    overviewBody:
      'Recovering from bypass surgery, valve replacement, or congestive heart failure requires steady clinical monitoring alongside gentle, paced mobility training. Our Napa clinical team coordinates closely with local cardiologists so residents regain stamina safely.',
    featuredCallouts: [
      {
        title: 'Cardiopulmonary Monitoring & Medication Titration',
        description:
          'Daily weight checks, blood pressure tracking, oxygen saturation monitoring, and diuretic management prevent setbacks.',
      },
      {
        title: 'Paced Cardiac Conditioning',
        description:
          'Physical therapists tailor low-impact endurance exercises around heart rate and energy tolerance.',
      },
    ],
    sections: [
      {
        heading: 'Coordinated Recovery & Heart-Healthy Education',
        body: 'We equip residents and families with practical cardiac wellness habits—including heart-healthy dining, sodium awareness, and symptom recognition—prior to returning home.',
        highlights: [
          'Post-CABG, valve replacement, and CHF stabilization programs',
          'Heart-healthy, low-sodium therapeutic meal planning',
          'Oxygen therapy and respiratory stamina support',
          'Direct communication with Napa Valley cardiology specialists',
        ],
      },
    ],
  },
  {
    slug: 'social-services-support',
    title: 'Social Services Support',
    shortDescription:
      'Care navigation, family counseling, insurance coordination, and seamless discharge planning for residents and loved ones.',
    tone: 'green',
    heroTitle: 'Dedicated Social Services & Care Navigation in Napa',
    heroSubtitle:
      'Our social services team advocates for every resident, guiding families through admissions, care conferences, community resources, and smooth transitions home.',
    overviewTitle: 'Supporting Residents and Families Together',
    overviewBody:
      'Navigating skilled nursing care involves medical, emotional, and logistical decisions. Our licensed social services specialists serve as a dedicated bridge between residents, families, physicians, and Napa Valley community agencies.',
    featuredCallouts: [
      {
        title: 'Seamless Hospital-to-Home Transitions',
        description:
          'Early discharge planning arranges home health, durable medical equipment, and outpatient follow-up before departure.',
      },
      {
        title: 'Family Advocacy & Resource Guidance',
        description:
          'Clear guidance on Medicare, Medi-Cal, private insurance authorizations, and advance care planning.',
      },
    ],
    sections: [
      {
        heading: 'Personalized Admissions & Discharge Coordination',
        body: 'From the first admissions inquiry through discharge day, we remove administrative friction so families can focus on their loved one’s recovery.',
        highlights: [
          'Psychosocial evaluations and resident rights advocacy',
          'Insurance, Medicare, and Medi-Cal coordination',
          'Home safety equipment and outpatient therapy scheduling',
          'Emotional support for families adjusting to care transitions',
        ],
      },
    ],
  },
  {
    slug: 'detoxification',
    title: 'Detoxification',
    shortDescription:
      'Medically supervised stabilization, symptom monitoring, and compassionate recovery transitions under clinical oversight.',
    tone: 'sky',
    heroTitle: 'Medically Supervised Detoxification & Stabilization',
    heroSubtitle:
      'Safe, clinically monitored withdrawal management and medical stabilization in a respectful, judgment-free Napa healthcare environment.',
    overviewTitle: 'Safe Medical Stabilization First',
    overviewBody:
      'Acute withdrawal and complex medical stabilization require attentive vital-sign monitoring, hydration support, and physician-directed comfort protocols. Our clinical team safeguards resident health while preparing a clear path toward ongoing wellness.',
    featuredCallouts: [
      {
        title: 'Continuous Vital & Symptom Monitoring',
        description:
          'Evidence-based clinical scoring tools guide timely nursing interventions for comfort and physiological stability.',
      },
      {
        title: 'Coordinated Next-Step Recovery Planning',
        description:
          'Social workers and medical providers connect residents with continuing care and community support programs.',
      },
    ],
    sections: [
      {
        heading: 'Physician-Directed Comfort & Medical Oversight',
        body: 'Every stabilization plan is tailored to the resident’s medical history, nutritional status, and co-occurring conditions, reducing acute medical risks during transition.',
        highlights: [
          '24/7 clinical nursing observation and comfort protocols',
          'Hydration, electrolyte balance, and nutritional replenishment',
          'Confidential, dignity-first care environment',
          'Integrated behavioral health and social services support',
        ],
      },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  relationship: string;
  serviceArea: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'After my father’s knee replacement, the physical therapists and nurses at Napa Community Health Center helped him walk independently two weeks ahead of schedule. Every shift treated him with genuine patience.',
    author: 'Margaret Callahan',
    relationship: 'Daughter of Rehabilitation Resident · Napa, CA',
    serviceArea: 'Nursing & Rehab',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Having on-site IV antibiotic therapy meant my mother could leave the hospital and recover near family in Napa instead of staying in an acute ward. The infusion nurses checked her line around the clock.',
    author: 'David Hernandez',
    relationship: 'Son of Infusion Patient · Sonoma Valley',
    serviceArea: 'IV Therapies',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Social services walked us through Medicare paperwork and arranged home safety equipment before discharge. We always knew who to call and felt supported from admission through recovery.',
    author: 'Elena Morales',
    relationship: 'Spouse of Cardiac Care Resident · St. Helena, CA',
    serviceArea: 'Cardiac & Social Services',
    rating: 5,
  },
  {
    id: 't4',
    quote:
      'The wound care team cleared up a stubborn post-surgical incision that had lingered for weeks. Weekly physician reviews and attentive daily dressing changes made all the difference.',
    author: 'Robert Takahashi',
    relationship: 'Former Post-Acute Resident · Napa, CA',
    serviceArea: 'Wound Care Management',
    rating: 5,
  },
  {
    id: 't5',
    quote:
      'Clean hallways, sunny rooms, and nurses who actually know their residents by name. Visiting hours were welcoming and the clinical updates gave our family real peace of mind.',
    author: 'Sandra Kowalski',
    relationship: 'Niece of Skilled Nursing Resident · American Canyon',
    serviceArea: 'Skilled Nursing',
    rating: 5,
  },
  {
    id: 't6',
    quote:
      'Our family is deeply grateful for the calm, respectful environment in the Mental Health Unit. Staff collaborated closely with our doctor and kept us informed every single week.',
    author: 'Thomas Bennett',
    relationship: 'Family Representative · Vallejo, CA',
    serviceArea: 'Mental Health Unit',
    rating: 5,
  },
];

export const FACILITY_TOUR_CHAPTERS = [
  {
    id: 'nursing-station',
    title: '24/7 Skilled Nursing Station',
    duration: '01:20',
    caption:
      'Centralized clinical monitoring desk staffed continuously by Registered Nurses and care coordinators for rapid bedside response.',
    highlights: ['Electronic health record charting', 'Direct physician telemedicine link', 'On-site pharmacy & IV preparation'],
  },
  {
    id: 'rehab-gym',
    title: 'Post-Acute Rehabilitation Gym',
    duration: '01:45',
    caption:
      'Bright, sunlit therapy suite equipped with parallel bars, balance trainers, and occupational daily-living stations.',
    highlights: ['Physical therapy 7 days a week', 'Gait & orthopedic recovery', 'Speech & swallowing therapy'],
  },
  {
    id: 'resident-suites',
    title: 'Private & Semi-Private Suites',
    duration: '01:10',
    caption:
      'Quiet, natural-light resident rooms designed for restorative rest, family visits, and safe mobility.',
    highlights: ['Ergonomic adjustable beds', 'Accessible private restrooms', 'In-suite climate & call controls'],
  },
  {
    id: 'napa-courtyard',
    title: 'Napa Valley Garden Courtyard',
    duration: '00:55',
    caption:
      'Shaded outdoor walking paths and seated patio gardens where residents enjoy fresh Napa air with visiting family.',
    highlights: ['Wheelchair-accessible pathways', 'Shaded family visiting gazebos', 'Guided outdoor recreation'],
  },
];

export function getServiceBySlug(slug: string): ClinicalService | undefined {
  return CLINICAL_SERVICES.find((service) => service.slug === slug);
}
