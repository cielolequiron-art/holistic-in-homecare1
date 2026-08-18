export interface PolicyItem {
  id: string;
  title: string;
  category: 'Policy Manual' | 'Employment Forms' | 'Regulatory & Compliance' | 'Position Descriptions';
  version: string;
  lastUpdated: string;
  author: string;
  summary: string;
  content: string[];
  mandatoryRead?: boolean;
  isForm?: boolean;
  formFields?: string[];
}

export const POLICIES_DATA: PolicyItem[] = [
  {
    id: 'doc-001',
    title: 'Staff Policy & Procedure Manual (Complete 33-Page Manual)',
    category: 'Policy Manual',
    version: 'v4.2',
    lastUpdated: '2026-08-01',
    author: 'Management & HR Team (Holistic In-Home Care)',
    summary: 'Comprehensive Staff Policy & Procedure Manual covering Code of Conduct, Dress Code, IT & Social Media, OH&S, EEO, Leave, Performance Management, and the Employee Sign-off Declaration.',
    content: [
      'WELCOME & COMPANY HISTORY: The philosophy of a Holistic approach to well-being is where the journey began for Holistic In-home Care (established 2015). Our objective is to maintain the best quality of life for clients.',
      'MISSION, VISION & VALUES: To maximise the potential of one’s health and well-being through our holistic approach to home care. Values: Integrity, Compassion, Respect, Honesty, Commitment, Innovation.',
      'CODE OF CONDUCT POLICY: All staff must treat clients and fellow staff with courtesy and sensitivity, provide appropriate assistance, maintain confidentiality, report unethical behaviour, and use resources efficiently.',
      'DRESS CODE POLICY: Support workers must project a professional image. Neat casual wear: pants covering legs, closed-toe non-slip shoes, collared t-shirts. No ripped clothing or open-toed shoes.',
      'IT, INTERNET & SOCIAL MEDIA: Company internet and email are for business use. Limited private use permitted if non-excessive. Strict ban on posting confidential client information on social media.',
      'RECRUITMENT, INDUCTION & PROBATION: 6-month probationary period. Formal induction checklist, training days, and performance appraisals.',
      'OCCUPATIONAL HEALTH & SAFETY (OH&S): Safe work environment, no-lift manual handling policy, incident reporting to service coordinator within 2 hours, zero tolerance for alcohol/drugs.',
      'EQUAL OPPORTUNITY (EEO) & ANTI-BULLYING: Zero tolerance for discrimination, sexual harassment, or workplace bullying under Victorian and Federal legislation.',
      'PREGNANCY, PARENTAL & FLEXIBLE WORK: Support for working parents, 52 weeks unpaid parental leave, right to request flexible work arrangements.',
      'LEAVE POLICIES: Casual staff leave provisions, carer’s leave, compassionate leave, long service leave, and jury duty.',
      'PERFORMANCE MANAGEMENT & GRIEVANCE: Ongoing review process, formal warning procedures, and step-by-step grievance resolution.',
      'CONFLICT OF INTEREST & IP: Mandatory disclosure of potential conflicts, intellectual property ownership, and client confidentiality.'
    ],
    mandatoryRead: true,
  },
  {
    id: 'doc-002',
    title: 'Letter of Appointment & Employment Contract (Casual Support Worker)',
    category: 'Employment Forms',
    version: 'v2.0',
    lastUpdated: '2026-08-01',
    author: 'Director - Quan Nguyen',
    summary: 'Official employment contract and schedule for Casual Support Workers governed by the Social, Community, Home Care and Disability Services Industry Award [MA000100] (SCHADS Award).',
    content: [
      '1. APPOINTMENT: Casual employment as Disability Support Worker based in community client homes and residential facilities.',
      '2. REMUNERATION: Base hourly rate plus casual loading (compensating for sick leave, annual leave, and public holidays not worked), paid fortnightly.',
      '3. SUPERANNUATION: Employer contributions in accordance with Superannuation Guarantee legislation (11.5% as of July 2024) into nominated complying fund or default fund.',
      '4. POLICIES & PROCEDURES: Employee agrees to comply with all company policies and procedures as amended from time to time.',
      '5. POLICE CHECK & SCREENING: Mandatory requirement for national police certificate, NDIS worker screening check, and Working with Children Check before commencement.',
      '6. USE OF PERSONAL VEHICLE: Current unrestricted driver\'s licence, roadworthy fully registered vehicle with third-party/comprehensive insurance, and SCHADS Award vehicle allowance for work-related kilometres.'
    ],
    mandatoryRead: true,
  },
  {
    id: 'doc-003',
    title: 'Employee Details & Banking Form',
    category: 'Employment Forms',
    version: 'v1.5',
    lastUpdated: '2026-08-01',
    author: 'HR & Accounts Department',
    summary: 'Required employee onboarding form capturing personal contact details, emergency contacts, banking details for fortnightly wage deposits, tax file number declarations, and disability care experience.',
    content: [
      'PERSONAL DETAILS: First name, last name, date of birth, residential address, phone, email, emergency contact and relationship.',
      'POSITION DETAILS: Position Title: Support Worker, Employment Status: Casual.',
      'BANKING & SUPERANNUATION: Bank name, branch, account name, BSB, account number, Tax File Number (TFN), tax-free threshold claim, and superannuation fund details.',
      'EXPERIENCE & SKILLS: Checkboxes for Disability, Elderly, Bowel Care, Personal Care, Hoisting, Wounds/Catheter Care, PEG Feed, Mental Illness, Dementia, Palliative Care, Autism, and Challenging Behaviour.',
      'LICENCES & CERTIFICATES: Driver\'s licence, Working with Children Check, Police Check, First Aid certificate and CPR expiry.'
    ],
    isForm: true,
    formFields: ['Full Name', 'Date of Birth', 'Address', 'Phone Number', 'Emergency Contact', 'Bank Name', 'BSB', 'Account Number', 'Tax File Number']
  },
  {
    id: 'doc-004',
    title: 'Declaration of Immunisations and Infectious Disease',
    category: 'Regulatory & Compliance',
    version: 'v2.1',
    lastUpdated: '2026-08-01',
    author: 'Clinical Quality & Compliance',
    summary: 'Mandatory health declaration for immunisation status (Measles, Mumps, Rubella, Chicken Pox, Pertussis, Tetanus, Diphtheria, Hepatitis B, Influenza, COVID-19) and blood-borne virus testing.',
    content: [
      '1. IMMUNISATION STATUS: Declaration of vaccination/immunity history for Measles, Mumps, Rubella, Varicella, Pertussis (whooping cough), Tetanus, Diphtheria, Hepatitis B, Annual Influenza, and COVID-19 (at least 2 doses).',
      '2. BLOOD-BORNE VIRUS STATUS: Mandatory testing acknowledgment for Hepatitis B, Hepatitis C, and HIV. Commitment not to engage in activities putting clients at risk.',
      '3. TUBERCULOSIS STATUS: Screening and history of tuberculosis infection.',
      '4. SUPPORTING DOCUMENTATION: Requirement to attach MyGov Immunisation Certificate or GP letter.'
    ],
    mandatoryRead: true,
  },
  {
    id: 'doc-005',
    title: 'Orientation and Induction Checklist',
    category: 'Regulatory & Compliance',
    version: 'v3.0',
    lastUpdated: '2026-08-01',
    author: 'Training & Induction Coordinator',
    summary: 'Comprehensive 8-page checklist covering 16 key learning outcomes including vision & mission, charter of rights, elder abuse, emergency procedures, OH&S, PPE, and manual handling.',
    content: [
      'LEARNING OUTCOMES & TICK LIST:',
      '- Explain vision, mission, values and Philosophy',
      '- Explain Charter of Rights and Responsibilities',
      '- Elder abuse and Mandatory Reporting procedures',
      '- Emergency procedures (000 & Service Coordinator notification)',
      '- Principles of Professionalism, privacy, dignity and confidentiality',
      '- Quality management, continuous improvement, and Incident reporting',
      '- Communication processes, rostering, and pay queries',
      '- OH&S responsibilities, Personal Protective Equipment (PPE)',
      '- Hazard identification, maintenance reporting, and no-lift manual handling'
    ],
    mandatoryRead: true,
  },
  {
    id: 'doc-006',
    title: 'Tax File Number (TFN) Declaration Form (ATO)',
    category: 'Employment Forms',
    version: 'v2016',
    lastUpdated: '2026-08-01',
    author: 'Australian Taxation Office (ATO)',
    summary: 'Official ATO Tax File Number Declaration form for payees to declare TFN, tax-free threshold status, and HELP/HECS student loan debt.',
    content: [
      'SECTION A (PAYEE): Personal details, TFN entry or exemption claim, residency status, tax-free threshold claim, senior tax offsets, zone/overseas forces offsets, and HELP/HECS loan debt status (Question 11).',
      'SECTION B (PAYER): Employer business name, ABN, and contact details.',
      'DECLARATION: Signed statement declaring information given is true and correct.'
    ],
    isForm: true,
    formFields: ['TFN', 'Full Name', 'Tax-Free Threshold (Yes/No)', 'HELP/HECS Debt (Yes/No)']
  },
  {
    id: 'doc-007',
    title: 'Statutory Declaration for Transport Services & Vehicle Compliance',
    category: 'Regulatory & Compliance',
    version: 'v1.2',
    lastUpdated: '2026-08-01',
    author: 'Legal & WHS Compliance',
    summary: 'Statutory Declaration under the Statutory Declarations Act 1959 confirming vehicle registration, CTP insurance, third-party property damage insurance, and valid driver licence.',
    content: [
      '1. VEHICLE REGISTRATION & INSURANCE: Confirms that the car used for transport services has valid state registration, CTP insurance, and third-party property damage or comprehensive insurance.',
      '2. DRIVER LICENCE: Confirms driver holds a full, valid driver\'s licence with no restrictions or suspensions.',
      '3. LEGAL ATTESTATION: Made before an authorised witness (Justice of the Peace, Police Officer, Legal Practitioner, etc.).'
    ],
    mandatoryRead: true,
  },
  {
    id: 'doc-008',
    title: 'Superannuation Standard Choice Form',
    category: 'Employment Forms',
    version: 'v2023',
    lastUpdated: '2026-08-01',
    author: 'Australian Taxation Office (ATO)',
    summary: 'Standard Choice Form enabling employees to nominate their existing superannuation fund, employer default fund, or self-managed super fund (SMSF).',
    content: [
      'SECTION A: Employee details and fund selection options.',
      'SECTION B: Existing super fund details (Name, ABN, USI, Member Account Number, Letter of Compliance).',
      'SECTION C: Employer default super fund.',
      'SECTION D: Private Self-Managed Super Fund (SMSF) details, ESA address, and ATO regulated fund compliance.'
    ],
    isForm: true,
    formFields: ['Super Fund Name', 'Fund ABN', 'Member Account Number', 'USI']
  },
  {
    id: 'doc-009',
    title: 'Support Worker Position Description',
    category: 'Position Descriptions',
    version: 'v3.0',
    lastUpdated: '2026-08-01',
    author: 'HR & Operations',
    summary: 'Detailed position description for Support Workers outlining principal accountabilities, personal outcomes responsibilities, health, safety & environment (HSE) duties, attributes, and qualifications.',
    content: [
      'POSITION TITLE: Support Worker (Community Based).',
      'PRINCIPAL ACCOUNTABILITIES: Work within philosophy of Holistic In-Home Care, support individuals to achieve goals, provide high quality independent living support, personal care (dressing, grooming, hygiene, showering), meal assistance, and written/verbal handovers.',
      'HEALTH, SAFETY & ENVIRONMENT (HSE): Comply with OH&S legislation, follow no-lift manual handling policies, complete incident reports, and maintain safe working environments.',
      'QUALIFICATIONS & ATTRIBUTES: Certificate III in Disability or related discipline preferred, First Aid & CPR mandatory, NDIS worker screening check, and current driver\'s licence.'
    ],
    mandatoryRead: true,
  }
];
