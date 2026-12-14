import { SITE_CONFIG } from '@/lib/site-data';

export interface WhoWeAreField {
  id: string;
  label: string;
  content: string;
  isDraftPlaceholder?: boolean;
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  tone: 'green' | 'amber' | 'sky';
}

export interface TeamMemberPlaceholder {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoKey: 'hero' | 'socialSupport' | 'ivTherapy' | 'cardiacCare';
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  categoryId: FaqCategoryId;
  question: string;
  answer: string;
  needsVerification?: boolean;
}

export type FaqCategoryId =
  | 'general'
  | 'services'
  | 'appointments'
  | 'insurance'
  | 'patient-info'
  | 'privacy'
  | 'contact';

export interface FaqCategory {
  id: FaqCategoryId;
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  heroHeading: 'About Napa Community Health Center',
  heroIntro:
    'Napa Community Health Center is a skilled nursing and post-acute rehabilitation center located in Napa, California, dedicated to providing attentive clinical care and resident-centered recovery support.',
  missionTitle: 'Our Mission',
  missionStatement:
    'Our mission is to support the health and well-being of our community by providing compassionate, accessible, and patient-centered healthcare services.',
  missionSupportingText:
    'Every aspect of care at our Napa facility is built around preserving patient dignity, supporting timely access to skilled nursing and rehabilitation, and strengthening the well-being of the individuals and families we serve.',
  visionTitle: 'Our Vision',
  visionStatement:
    'Our vision is to build a healthier community where individuals and families can access quality healthcare and feel supported throughout their healthcare journey.',
  visionSupportingText:
    'We strive to provide a calm, respectful environment where residents recovering from hospital stays or receiving ongoing skilled care feel heard, safe, and supported at every step.',
  whoWeAreFields: [
    {
      id: 'organization-background',
      label: 'Organization Background',
      content: `${SITE_CONFIG.name} (${SITE_CONFIG.shortName}) operates as a ${SITE_CONFIG.bedsCount}-bed skilled nursing and post-acute rehabilitation facility serving Napa, California and neighboring communities from our campus at ${SITE_CONFIG.address}.`,
      isDraftPlaceholder: false,
    },
    {
      id: 'history',
      label: 'Our History',
      content:
        'Editable organization history placeholder: Add Napa Community Health Center founding timeline, facility milestones, and historical background once confirmed by leadership.',
      isDraftPlaceholder: true,
    },
    {
      id: 'healthcare-philosophy',
      label: 'Healthcare Philosophy',
      content:
        'Our care philosophy centers on treating every resident with clinical precision, patience, and dignity—combining 24-hour nursing oversight with individualized rehabilitation and family communication.',
      isDraftPlaceholder: false,
    },
    {
      id: 'community-involvement',
      label: 'Community Involvement',
      content:
        'Editable community involvement placeholder: Add local Napa Valley outreach partnerships, volunteer programs, and community health initiatives confirmed by the facility.',
      isDraftPlaceholder: true,
    },
    {
      id: 'services-commitment',
      label: 'Services & Healthcare Commitment',
      content:
        'We offer coordinated programs across skilled nursing care, mental health support, detoxification stabilization, social services support, specialized IV therapies, wound care management, and post-acute cardiac care.',
      isDraftPlaceholder: false,
    },
  ] satisfies WhoWeAreField[],
  coreValues: [
    {
      id: 'compassion',
      title: 'Compassion',
      description:
        'Delivering attentive, warm, and empathetic care that honors each resident’s comfort and emotional well-being.',
      tone: 'green',
    },
    {
      id: 'respect',
      title: 'Respect',
      description:
        'Upholding personal dignity, cultural preferences, and thoughtful communication with every resident and family member.',
      tone: 'sky',
    },
    {
      id: 'integrity',
      title: 'Integrity',
      description:
        'Maintaining transparent, accountable clinical standards and ethical conduct across every department.',
      tone: 'amber',
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      description:
        'Providing clear admissions guidance, responsive communication, and welcoming ADA-accessible spaces for Napa families.',
      tone: 'sky',
    },
    {
      id: 'patient-centered',
      title: 'Patient-Centered Care',
      description:
        'Tailoring nursing, infusion, and rehabilitation plans around each individual’s health goals and recovery pace.',
      tone: 'green',
    },
    {
      id: 'community-commitment',
      title: 'Community Commitment',
      description:
        'Partnering closely with Napa Valley physicians, hospitals, and families to strengthen continuity of care close to home.',
      tone: 'amber',
    },
  ] satisfies CoreValueItem[],
  teamPlaceholders: [
    {
      id: 'team-1',
      name: 'Facility Leadership Profile (Editable)',
      role: 'Administrator — Title & Name To Be Added',
      bio: 'Editable biography placeholder: Add verified administrator background, Napa Valley leadership experience, and resident care priorities.',
      photoKey: 'hero',
      isPlaceholder: true,
    },
    {
      id: 'team-2',
      name: 'Nursing Leadership Profile (Editable)',
      role: 'Director of Nursing — Title & Name To Be Added',
      bio: 'Editable biography placeholder: Add verified nursing leader name, clinical focus areas, and 24-hour skilled care oversight details.',
      photoKey: 'ivTherapy',
      isPlaceholder: true,
    },
    {
      id: 'team-3',
      name: 'Care Coordination Profile (Editable)',
      role: 'Social Services Lead — Title & Name To Be Added',
      bio: 'Editable biography placeholder: Add verified social services coordinator details covering family advocacy and discharge planning.',
      photoKey: 'socialSupport',
      isPlaceholder: true,
    },
    {
      id: 'team-4',
      name: 'Clinical Care Profile (Editable)',
      role: 'Rehabilitation & Cardiac Care Lead — Title & Name To Be Added',
      bio: 'Editable biography placeholder: Add verified clinical team member name, therapy focus, and rehabilitation coordination summary.',
      photoKey: 'cardiacCare',
      isPlaceholder: true,
    },
  ] satisfies TeamMemberPlaceholder[],
  ctaHeading: 'Your Health Matters to Us.',
  ctaDescription:
    'Whether you are planning a post-hospital rehabilitation stay, exploring specialized IV therapy, or scheduling a family tour in Napa, our team is ready to help.',
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'general',
    title: 'General Information',
    description: 'Overview of Napa Community Health Center, location, and general availability.',
  },
  {
    id: 'services',
    title: 'Healthcare Services',
    description: 'Details on our skilled nursing, rehabilitation, and specialized infusion programs.',
  },
  {
    id: 'appointments',
    title: 'Appointments and Scheduling',
    description: 'Information about scheduling consultations, tours, and care coordination.',
  },
  {
    id: 'insurance',
    title: 'Insurance and Payment',
    description: 'Guidance on verifying coverage, Medicare, private insurance, and billing questions.',
  },
  {
    id: 'patient-info',
    title: 'Patient Information',
    description: 'What residents and family members can expect during care and visits.',
  },
  {
    id: 'privacy',
    title: 'Privacy and Records',
    description: 'Questions regarding personal health information and record requests.',
  },
  {
    id: 'contact',
    title: 'Contact and Support',
    description: 'How to reach our Napa admissions desk and support team directly.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  // 1. General Information
  {
    id: 'gen-1',
    categoryId: 'general',
    question: 'What is Napa Community Health Center?',
    answer: `${SITE_CONFIG.name} (${SITE_CONFIG.shortName}) is a ${SITE_CONFIG.bedsCount}-bed skilled nursing and post-acute rehabilitation center in Napa, California dedicated to compassionate clinical care and recovery support.`,
  },
  {
    id: 'gen-2',
    categoryId: 'general',
    question: 'What healthcare services are available?',
    answer:
      'Available programs at Napa Community Health Center include Mental Health Unit support, 24-hour Nursing Care, Detoxification stabilization, Social Services Support, IV Therapies, Wound Care Management, and Cardiac Care.',
  },
  {
    id: 'gen-3',
    categoryId: 'general',
    question: 'Where is Napa Community Health Center located?',
    answer: `Napa Community Health Center is located at ${SITE_CONFIG.address}.`,
  },
  {
    id: 'gen-4',
    categoryId: 'general',
    question: 'What are your operating hours?',
    answer: `Clinical skilled nursing care is available 24 hours a day. For current visiting hours or administrative office hours, please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay}.`,
    needsVerification: true,
  },

  // 2. Healthcare Services
  {
    id: 'svc-1',
    categoryId: 'services',
    question: 'What types of healthcare services do you provide?',
    answer:
      'We provide skilled nursing care, post-acute rehabilitation, mental health unit support, detoxification stabilization, social services coordination, wound care management, cardiac care, and specialized IV therapies.',
  },
  {
    id: 'svc-2',
    categoryId: 'services',
    question: 'Do you offer specialized infusion services?',
    answer:
      'Yes. Our IV Therapies program provides physician-ordered intravenous infusion care, clinical hydration and electrolyte management, pain and symptom management, and PICC line and midline maintenance supervised by licensed nurses.',
  },
  {
    id: 'svc-3',
    categoryId: 'services',
    question: 'What is IV antibiotic therapy?',
    answer:
      'IV antibiotic therapy delivers physician-prescribed antimicrobial medication directly through an intravenous line under clinical monitoring, allowing residents with complex infections to complete multi-week treatment alongside rehabilitation.',
  },
  {
    id: 'svc-4',
    categoryId: 'services',
    question: 'How can I learn more about your available services?',
    answer: `You can explore each care program under the Services section on our website or call our Napa admissions team directly at ${SITE_CONFIG.phoneDisplay} for program-specific guidance.`,
  },

  // 3. Appointments and Scheduling
  {
    id: 'apt-1',
    categoryId: 'appointments',
    question: 'How do I schedule an appointment?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} or submit an online request through our Contact Us form to schedule a tour or admissions consultation.`,
    needsVerification: true,
  },
  {
    id: 'apt-2',
    categoryId: 'appointments',
    question: 'Can I reschedule or cancel my appointment?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} as soon as possible for the most accurate and up-to-date scheduling, rescheduling, or cancellation assistance.`,
    needsVerification: true,
  },
  {
    id: 'apt-3',
    categoryId: 'appointments',
    question: 'What information should I bring to my appointment?',
    answer:
      'Please contact Napa Community Health Center directly for the most accurate and up-to-date list of identification, insurance cards, referral paperwork, or medication lists needed for your visit or admission.',
    needsVerification: true,
  },
  {
    id: 'apt-4',
    categoryId: 'appointments',
    question: 'How can I contact the healthcare team?',
    answer: `You can reach our facility team by phone at ${SITE_CONFIG.phoneDisplay}, by email at ${SITE_CONFIG.email}, or via the online inquiry form on our Contact Us section.`,
  },

  // 4. Insurance and Payment
  {
    id: 'ins-1',
    categoryId: 'insurance',
    question: 'Which health insurance plans do you accept?',
    answer: `Accepted insurance contracts vary by plan and level of care. Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} for the most accurate and up-to-date information on accepted health plans.`,
    needsVerification: true,
  },
  {
    id: 'ins-2',
    categoryId: 'insurance',
    question: 'Do you accept Medicare?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} to confirm current Medicare coverage eligibility and skilled nursing benefit verification.`,
    needsVerification: true,
  },
  {
    id: 'ins-3',
    categoryId: 'insurance',
    question: 'Do you accept private insurance?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} so our admissions staff can verify your specific private insurance plan and authorization requirements.`,
    needsVerification: true,
  },
  {
    id: 'ins-4',
    categoryId: 'insurance',
    question: 'How can I verify my insurance coverage?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} or email ${SITE_CONFIG.email} to request an insurance coverage check with our admissions team.`,
    needsVerification: true,
  },
  {
    id: 'ins-5',
    categoryId: 'insurance',
    question: 'Are payment options available?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} for the most accurate and up-to-date information regarding billing and available payment options.`,
    needsVerification: true,
  },

  // 5. Patient Information
  {
    id: 'pat-1',
    categoryId: 'patient-info',
    question: 'What should I expect during my first visit?',
    answer:
      'Please contact Napa Community Health Center directly for the most accurate and up-to-date information on arrival check-in, resident assessments, and what to expect during an initial visit or tour.',
    needsVerification: true,
  },
  {
    id: 'pat-2',
    categoryId: 'patient-info',
    question: 'How can I obtain information about my care?',
    answer:
      'Residents and authorized representatives can speak directly with our licensed nursing team and social services coordinators during scheduled care conferences or by contacting the facility.',
  },
  {
    id: 'pat-3',
    categoryId: 'patient-info',
    question: 'Can family members participate in care discussions?',
    answer:
      'With resident consent or appropriate legal authorization, family members are welcome to participate in care discussions and social services planning. Please contact our team for scheduling details.',
  },
  {
    id: 'pat-4',
    categoryId: 'patient-info',
    question: 'How can I request my medical records?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} or ${SITE_CONFIG.email} for the most accurate and up-to-date instructions and authorization forms required to request medical records.`,
    needsVerification: true,
  },

  // 6. Privacy and Records
  {
    id: 'prv-1',
    categoryId: 'privacy',
    question: 'How is my personal information protected?',
    answer:
      'Napa Community Health Center follows applicable federal and California patient privacy standards to safeguard resident health information. Please contact our Privacy Officer at the facility for our complete Notice of Privacy Practices.',
    needsVerification: true,
  },
  {
    id: 'prv-2',
    categoryId: 'privacy',
    question: 'Who can access my medical information?',
    answer:
      'Access to protected health information is limited to authorized clinical personnel involved in care, authorized representatives, and disclosures permitted by law. Please contact Napa Community Health Center directly for detailed policy information.',
    needsVerification: true,
  },
  {
    id: 'prv-3',
    categoryId: 'privacy',
    question: 'How can I request a copy of my records?',
    answer: `Please contact Napa Community Health Center directly at ${SITE_CONFIG.phoneDisplay} for verified records request procedures, identity verification requirements, and turnaround timelines.`,
    needsVerification: true,
  },

  // 7. Contact and Support
  {
    id: 'cnt-1',
    categoryId: 'contact',
    question: 'How can I contact Napa Community Health Center?',
    answer: `You can reach Napa Community Health Center by calling ${SITE_CONFIG.phoneDisplay}, emailing ${SITE_CONFIG.email}, or visiting us at ${SITE_CONFIG.address}.`,
  },
  {
    id: 'cnt-2',
    categoryId: 'contact',
    question: 'How can I ask a question about healthcare services?',
    answer: `Call ${SITE_CONFIG.phoneDisplay} or submit a message using our Contact Us inquiry form, selecting the care program you would like to ask about.`,
  },
  {
    id: 'cnt-3',
    categoryId: 'contact',
    question: 'Where can I send general inquiries?',
    answer: `General inquiries can be sent to ${SITE_CONFIG.email} or submitted online through our Contact Us form at any time.`,
  },
];
