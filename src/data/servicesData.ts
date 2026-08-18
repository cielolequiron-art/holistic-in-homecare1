import { CareService, SARegion } from '../types';

export const CARE_SERVICES: CareService[] = [
  // HOME CARE SERVICES
  {
    id: 'personal-support',
    title: 'Personal Support',
    category: 'home-care',
    tagline: 'One-on-one assistance with daily living activities',
    whyItMatters: 'Maintaining independence and dignity is crucial for wellbeing. Our personal support helps you or your loved ones stay comfortable and confident at home.',
    benefits: [
      'Assistance with bathing, dressing, and grooming',
      'Maintaining personal hygiene and dignity',
      'Support tailored to individual needs',
      'Trained, compassionate support workers'
    ],
    icon: 'Heart',
    popularFor: 'Daily Morning & Evening Routines',
    recommendedFrequency: 'Daily or 3x/week',
    sahCode: 'SaH-PS01'
  },
  {
    id: 'domestic-assistance',
    title: 'Domestic Assistance',
    category: 'home-care',
    tagline: 'Helping keep your home clean, safe, and comfortable',
    whyItMatters: 'A clean, organised home environment is essential for safety and peace of mind. We help you maintain a comfortable living space without physical strain.',
    benefits: [
      'Light housekeeping and vacuuming',
      'Laundry and ironing services',
      'Meal preparation and planning',
      'Shopping assistance and errands'
    ],
    icon: 'Home',
    popularFor: 'Weekly Housekeeping & Shopping',
    recommendedFrequency: '1-2x/week',
    sahCode: 'SaH-DA02'
  },
  {
    id: 'respite-care',
    title: 'Respite Care',
    category: 'home-care',
    tagline: 'Temporary relief for family caregivers',
    whyItMatters: 'Family caregivers need breaks to maintain their own health. Our respite care ensures your loved one receives quality care while you rest and recharge.',
    benefits: [
      'Short-term or regular breaks for caregivers',
      'Professional supervision and care',
      'Flexible scheduling options',
      'Peace of mind for families'
    ],
    icon: 'RefreshCw',
    popularFor: 'Overnight & Weekend Caregiver Relief',
    recommendedFrequency: 'As required or scheduled weekly',
    sahCode: 'SaH-RC03'
  },
  {
    id: 'transportation',
    title: 'Transportation',
    category: 'home-care',
    tagline: 'Safe, reliable transport to appointments and activities',
    whyItMatters: 'Staying connected to healthcare, community, and social activities prevents isolation and supports overall health.',
    benefits: [
      'Medical appointment transport',
      'Social outing assistance',
      'Shopping trips and errands',
      'Safe, comfortable vehicles with trained drivers'
    ],
    icon: 'Car',
    popularFor: 'Medical Visits & Community Trips',
    recommendedFrequency: 'Flexible booking',
    sahCode: 'SaH-TR04'
  },
  {
    id: 'companionship',
    title: 'Companionship',
    category: 'home-care',
    tagline: 'Friendly social support and engagement',
    whyItMatters: 'Social connection is vital for mental health and wellbeing. Loneliness can significantly impact health, especially for older adults.',
    benefits: [
      'Meaningful conversation and engagement',
      'Shared activities and hobbies',
      'Reduced feelings of isolation',
      'Accompaniment on short walks & local outings'
    ],
    icon: 'Users',
    popularFor: 'Social Visits & Activity Partners',
    recommendedFrequency: '2x/week',
    sahCode: 'SaH-CO05'
  },
  {
    id: 'home-maintenance',
    title: 'Home & Building Maintenance',
    category: 'home-care',
    tagline: 'Keeping your property safe and well-maintained',
    whyItMatters: 'A well-maintained home prevents accidents like falls. Regular maintenance issues can become safety hazards if not addressed promptly.',
    benefits: [
      'Minor repairs and maintenance',
      'Garden and yard care',
      'Safety modifications (ramps, handrails)',
      'Regular property safety checks'
    ],
    icon: 'Wrench',
    popularFor: 'Garden Upkeep & Fall Prevention Fixes',
    recommendedFrequency: 'Fortnightly or monthly',
    sahCode: 'SaH-HM06'
  },
  {
    id: 'hoarding-squalor',
    title: 'Hoarding/Squalor Clean',
    category: 'home-care',
    tagline: 'Sensitive, professional cleaning services',
    whyItMatters: 'Living conditions significantly impact health and safety. We approach these situations with dignity and understanding to restore safe, healthy living spaces.',
    benefits: [
      'Non-judgmental, respectful service',
      'Safe removal of accumulated items',
      'Deep cleaning and sanitisation',
      'Ongoing support available'
    ],
    icon: 'Archive',
    popularFor: 'Specialised Decluttering & Deep Sanitisation',
    recommendedFrequency: 'Custom Care Project',
    sahCode: 'SaH-HS07'
  },
  {
    id: 'hard-rubbish',
    title: 'Hard Rubbish Removal',
    category: 'home-care',
    tagline: 'Efficient removal of large unwanted items',
    whyItMatters: 'Accumulated items can create safety hazards and prevent proper home maintenance. Clear spaces improve safety and quality of life.',
    benefits: [
      'Removal of large items and furniture',
      'Proper disposal and recycling',
      'Clear, safer living spaces',
      'Improved home safety'
    ],
    icon: 'Trash2',
    popularFor: 'Clearance & Safety Hazard Removal',
    recommendedFrequency: 'On-demand service',
    sahCode: 'SaH-HR08'
  },

  // NURSING SERVICES
  {
    id: 'medication-administration',
    title: 'Medication Administration',
    category: 'nursing',
    tagline: 'Professional medication management and administration',
    whyItMatters: 'Proper medication management prevents harmful drug interactions and ensures treatments work effectively. This is critical for managing chronic conditions.',
    benefits: [
      'Accurate medication scheduling & Webster packing',
      'Monitoring for side effects',
      'Coordination with doctors and pharmacists',
      'Medication education for clients & families'
    ],
    icon: 'Pill',
    popularFor: 'Daily Medication Prompts & Administration',
    recommendedFrequency: 'Daily or 2x daily',
    sahCode: 'SaH-N01'
  },
  {
    id: 'clinical-reviews',
    title: 'Clinical Reviews & Assessments',
    category: 'nursing',
    tagline: 'Mental health assessments and clinical monitoring',
    whyItMatters: 'Regular clinical reviews detect changes early, allowing for timely interventions and better health outcomes.',
    benefits: [
      'Comprehensive health & clinical assessments',
      'Ongoing clinical monitoring by Registered Nurses',
      'Coordination with multidisciplinary healthcare team',
      'Early intervention support'
    ],
    icon: 'ClipboardCheck',
    popularFor: 'Post-Hospital Discharge & Monthly Reviews',
    recommendedFrequency: 'Fortnightly or monthly',
    sahCode: 'SaH-N02'
  },
  {
    id: 'wound-dressing',
    title: 'Wound Dressing',
    category: 'nursing',
    tagline: 'Professional wound care and management',
    whyItMatters: 'Proper wound care prevents infections and promotes faster healing. Professional assessment ensures the best treatment approach.',
    benefits: [
      'Sterile dressing changes by Registered Nurses',
      'Infection prevention protocols',
      'Healing progress monitoring and photography',
      'Pain management strategies'
    ],
    icon: 'Activity',
    popularFor: 'Surgical Recovery & Ulcer Care',
    recommendedFrequency: '2-3x/week as prescribed',
    sahCode: 'SaH-N03'
  },
  {
    id: 'diabetes-management',
    title: 'Diabetes Management',
    category: 'nursing',
    tagline: 'Comprehensive diabetes care and education',
    whyItMatters: 'Effective diabetes management prevents serious complications like nerve damage, vision loss, and heart disease. Education empowers self-management.',
    benefits: [
      'Blood glucose monitoring and tracking',
      'Insulin administration and training',
      'Diet and lifestyle education',
      'Complication prevention strategies'
    ],
    icon: 'Droplet',
    popularFor: 'Blood Sugar Tracking & Insulin Support',
    recommendedFrequency: 'Daily or weekly review',
    sahCode: 'SaH-N04'
  },
  {
    id: 'behaviour-support',
    title: 'Behaviour Support',
    category: 'nursing',
    tagline: 'Specialised support for challenging behaviours',
    whyItMatters: 'Understanding the reasons behind behaviours helps create better support strategies, improving quality of life for both individuals and caregivers.',
    benefits: [
      'Behaviour assessment and plan development',
      'Positive behavior support strategies',
      'Family and carer education',
      'Ongoing support and adjustments'
    ],
    icon: 'Brain',
    popularFor: 'Dementia Care & NDIS Behavioural Support',
    recommendedFrequency: 'Regular ongoing support',
    sahCode: 'SaH-N05'
  },

  // ALLIED HEALTH SERVICES
  {
    id: 'occupational-therapy',
    title: 'Occupational Therapy',
    category: 'allied-health',
    tagline: 'Helping clients maintain independence in daily activities',
    whyItMatters: 'Occupational therapy helps clients adapt to changes and continue doing the things they love. It is about maintaining independence and quality of life.',
    benefits: [
      'Home safety and hazard assessments',
      'Assistive equipment recommendations',
      'Skills retraining and mobility exercises',
      'Activity modification strategies'
    ],
    icon: 'UserCheck',
    popularFor: 'Home Safety Assessments & Mobility Equipment',
    recommendedFrequency: 'Initial assessment + monthly review',
    sahCode: 'SaH-AH01'
  },
  {
    id: 'speech-therapy',
    title: 'Speech Therapy',
    category: 'allied-health',
    tagline: 'Communication and swallowing support',
    whyItMatters: 'Communication difficulties can lead to isolation and frustration. Speech therapy helps maintain social connections and safe eating.',
    benefits: [
      'Communication strategies and devices',
      'Swallowing assessments (Dysphagia)',
      'Voice therapy exercises',
      'Cognitive-communication support'
    ],
    icon: 'MessageSquare',
    popularFor: 'Post-Stroke Recovery & Swallowing Safety',
    recommendedFrequency: 'Weekly therapy sessions',
    sahCode: 'SaH-AH02'
  }
];

export const SA_REGIONS: SARegion[] = [
  {
    id: 'metro-north',
    name: 'Metropolitan North',
    description: 'Providing dedicated home care across northern suburbs of Adelaide from Mawson Lakes to Gawler.',
    keySuburbs: ['Mawson Lakes', 'Elizabeth', 'Salisbury', 'Modbury', 'Gawler', 'Golden Grove', 'Prospect'],
    careWorkersCount: 38,
    avgResponseTime: '< 24 Hours',
    badge: 'High Coverage'
  },
  {
    id: 'metro-south',
    name: 'Metropolitan South',
    description: 'Comprehensive nursing and support services from Unley down to Noarlunga and Marion.',
    keySuburbs: ['Marion', 'Noarlunga', 'Unley', 'Mitcham', 'Hallett Cove', 'Brighton', 'Aldinga'],
    careWorkersCount: 42,
    avgResponseTime: '< 24 Hours',
    badge: 'Popular Region'
  },
  {
    id: 'metro-east',
    name: 'Metropolitan East',
    description: 'Quality nursing, allied health, and domestic care in eastern Adelaide and foothills.',
    keySuburbs: ['Burnside', 'Norwood', 'Campbelltown', 'Magill', 'Tea Tree Gully', 'Kensington'],
    careWorkersCount: 29,
    avgResponseTime: '< 24 Hours',
    badge: 'Dedicated Team'
  },
  {
    id: 'metro-west',
    name: 'Metropolitan West',
    description: 'Trusted in-home care services covering western suburbs, Port Adelaide, and coastal communities.',
    keySuburbs: ['Port Adelaide', 'Henley Beach', 'Woodville', 'Grange', 'West Lakes', 'Findon'],
    careWorkersCount: 35,
    avgResponseTime: '< 24 Hours',
    badge: 'Coastal Coverage'
  },
  {
    id: 'regional-sa',
    name: 'Regional South Australia',
    description: 'Extending compassionate care to regional hubs including Adelaide Hills, Fleurieu, and Barossa.',
    keySuburbs: ['Mount Barker', 'Goolwa', 'Victor Harbor', 'Tanunda', 'Murray Bridge'],
    careWorkersCount: 22,
    avgResponseTime: '< 48 Hours',
    badge: 'Regional Care Hub'
  }
];

export const INITIAL_CARE_PLAN = {
  id: 'cp-8921',
  clientName: 'Margaret Evans',
  age: 82,
  suburb: 'Mawson Lakes, SA',
  fundingType: 'Support at Home (SaH) Level 3',
  summaryTitle: 'Independent Mobility & Post-Discharge Nursing Plan',
  clientOverview: 'Margaret is an 82-year-old Mawson Lakes resident recovering from minor hip surgery. She requires morning wound care, medication oversight, and light domestic assistance to ensure safety and prevent falls.',
  recommendedServices: [
    {
      serviceName: 'Wound Dressing & Clinical Review',
      category: 'nursing' as const,
      weeklyHours: 3,
      frequency: '3x weekly (Mon, Wed, Fri morning)',
      rationale: 'Post-surgical wound inspection and sterile dressing change.'
    },
    {
      serviceName: 'Personal Support',
      category: 'home-care' as const,
      weeklyHours: 5,
      frequency: 'Daily (Mon-Fri 8:30am - 9:30am)',
      rationale: 'Assistance with showering, mobility, and morning dressing routine.'
    },
    {
      serviceName: 'Domestic Assistance & Shopping',
      category: 'home-care' as const,
      weeklyHours: 3,
      frequency: '1x weekly (Thursday afternoon)',
      rationale: 'Light vacuuming, meal preparation, and grocery errands.'
    },
    {
      serviceName: 'Occupational Therapy',
      category: 'allied-health' as const,
      weeklyHours: 1,
      frequency: 'Fortnightly check-in',
      rationale: 'Home fall-risk audit and bath rail equipment review.'
    }
  ],
  careGoals: [
    {
      id: 'g1',
      goal: 'Achieve complete wound healing post-surgery without infection',
      actionItems: ['Sterile dressing changes by RN', 'Observe redness or discharge daily', 'Document in clinical notes'],
      targetTimeline: '4 Weeks',
      progressPercent: 75
    },
    {
      id: 'g2',
      goal: 'Maintain safe independent unassisted transfers inside home',
      actionItems: ['Install shower handrails', 'Daily guided mobility exercises with Support Worker'],
      targetTimeline: '8 Weeks',
      progressPercent: 50
    },
    {
      id: 'g3',
      goal: 'Zero medication errors or missed doses',
      actionItems: ['Webster-pak delivery confirmation', 'RN medication audit every 2 weeks'],
      targetTimeline: 'Ongoing',
      progressPercent: 100
    }
  ],
  medicationAndClinicalNotes: 'Medication pre-packed in Webster-pak by Mawson Lakes Pharmacy. Blood pressure stable at 128/82. Surgical wound clean, healing well.',
  recommendedAlliedHealth: 'Occupational Therapy recommended shower chair and non-slip mats installed on 18th July.',
  estimatedBudgetMonthlySaH: '$1,850 / month (100% covered under SaH Plan Level 3)',
  lastUpdated: 'July 24, 2026',
  nextReviewDate: 'August 24, 2026',
  recentCareLogs: [
    {
      id: 'log-1',
      date: 'Jul 26, 2026 - 09:15 AM',
      author: 'RN Sarah Jenkins',
      role: 'Registered Nurse',
      note: 'Wound dressing changed. No signs of inflammation. Margaret expressed feeling much more steady on her feet today.',
      vitals: 'BP: 126/80 | Pulse: 72 bpm | Temp: 36.6°C'
    },
    {
      id: 'log-2',
      date: 'Jul 24, 2026 - 10:00 AM',
      author: 'David Chen',
      role: 'Personal Care Worker',
      note: 'Assisted with morning shower routine and prepared fresh lunch. Completed light kitchen tidying.',
    },
    {
      id: 'log-3',
      date: 'Jul 21, 2026 - 02:30 PM',
      author: 'Emily Taylor',
      role: 'Occupational Therapist',
      note: 'Completed OT home environment audit. Handrails placed securely in primary bathroom.',
    }
  ]
};
