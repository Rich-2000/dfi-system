export interface Directorate {
  slug: string;
  name: string;
  shortName: string;
  icon: 'ops' | 'tech' | 'policy' | 'legal' | 'finance' | 'hr';
  accent: string;
  summary: string;
  mandate: string;
  functions: string[];
  leadership: { name: string; title: string }[];
  services: string[];
  faqs: { q: string; a: string }[];
}

export const directorates: Directorate[] = [
  {
    slug: 'operations-field-inspectorate',
    name: 'Operations & Field Inspectorate Directorate',
    shortName: 'Operations & Field Inspectorate',
    icon: 'ops',
    accent: '#2563eb',
    summary: 'Inspections, compliance monitoring, accident investigations and enforcement activities.',
    mandate: 'Leads on-the-ground inspection of registered workplaces, monitors compliance with the Factories, Offices and Shops Act, and investigates workplace accidents and dangerous occurrences across all ten regions.',
    functions: [
      'Routine and unannounced workplace inspections',
      'Compliance monitoring against registration conditions',
      'Investigation of accidents and dangerous occurrences',
      'Enforcement of statutory safety notices',
      'Coordination of regional field operations',
    ],
    leadership: [{ name: 'Director, Operations & Field Inspectorate', title: 'Director' }],
    services: ['Request an Inspection', 'Report an Accident', 'Report Unsafe Workplace'],
    faqs: [
      { q: 'How often are workplaces inspected?', a: 'Inspection frequency is risk-based and depends on the industry classification and prior compliance history of the workplace.' },
      { q: 'Can I request an unscheduled inspection?', a: 'Yes. Use the Request Inspection service and a field inspector will be assigned to your case.' },
    ],
  },
  {
    slug: 'technical-services',
    name: 'Technical Services Directorate',
    shortName: 'Technical Services',
    icon: 'tech',
    accent: '#0e9f6e',
    summary: 'Statutory examinations, industrial hygiene, occupational health, registration and training services.',
    mandate: 'Provides specialised technical services including statutory plant examinations, industrial hygiene monitoring and occupational health assessments to safeguard workers across all sectors.',
    functions: [
      'Statutory examination of lifting equipment and pressure vessels',
      'Industrial hygiene and exposure monitoring',
      'Occupational health screening services',
      'Technical review of workplace registration applications',
      'Training and certification support',
    ],
    leadership: [{ name: 'Director, Technical Services', title: 'Director' }],
    services: ['Request Technical Service', 'Apply for Workplace Registration', 'Apply for Training'],
    faqs: [
      { q: 'What equipment requires statutory examination?', a: 'Lifting equipment, pressure vessels, boilers and other prescribed plant require periodic statutory examination under the Act.' },
    ],
  },
  {
    slug: 'policy-research-performance',
    name: 'Policy, Research & Performance Directorate',
    shortName: 'Policy, Research & Performance',
    icon: 'policy',
    accent: '#7c3aed',
    summary: 'Policy development, research, standards, performance monitoring and statistical analysis.',
    mandate: 'Drives evidence-based policy making through research, statistical analysis and continuous performance monitoring of DFI programmes and national occupational safety outcomes.',
    functions: [
      'Development of OSH policy and standards',
      'Sector research and statistical reporting',
      'Performance monitoring of DFI directorates',
      'Publication of annual statistical digests',
    ],
    leadership: [{ name: 'Director, Policy, Research & Performance', title: 'Director' }],
    services: ['Research & Publications', 'OSH Knowledge Centre'],
    faqs: [
      { q: 'Where can I find DFI statistics?', a: 'Published research, statistical reports and sector studies are available in the Research & Publications section.' },
    ],
  },
  {
    slug: 'legal-enforcement-prosecution',
    name: 'Legal, Enforcement & Prosecution Directorate',
    shortName: 'Legal, Enforcement & Prosecution',
    icon: 'legal',
    accent: '#ea580c',
    summary: 'Legal advisory, enforcement actions, prosecution and regulatory compliance management.',
    mandate: 'Provides legal advisory services to DFI, manages enforcement and prosecution of breaches under the Factories, Offices and Shops Act and related legislation, and oversees regulatory compliance.',
    functions: [
      'Legal advisory to the Department',
      'Prosecution of regulatory offences',
      'Drafting and review of regulations and legal notices',
      'Compliance enforcement coordination',
    ],
    leadership: [{ name: 'Director, Legal, Enforcement & Prosecution', title: 'Director' }],
    services: ['Legislation & Regulations', 'Lodge a Complaint'],
    faqs: [
      { q: 'How do I report a legal breach?', a: 'Breaches can be reported through the Public Complaints Portal or directly to this Directorate.' },
    ],
  },
  {
    slug: 'finance-administration',
    name: 'Finance & Administration Directorate',
    shortName: 'Finance & Administration',
    icon: 'finance',
    accent: '#0891b2',
    summary: 'Financial management, procurement, asset management and administrative services.',
    mandate: 'Manages the financial resources, procurement, assets and general administration of the Department in line with public financial management regulations.',
    functions: [
      'Budgeting and financial management',
      'Procurement and supply chain management',
      'Asset and facilities management',
      'General administrative support services',
    ],
    leadership: [{ name: 'Director, Finance & Administration', title: 'Director' }],
    services: ['Online Payments', 'Contact Us'],
    faqs: [],
  },
  {
    slug: 'human-resource-corporate-affairs',
    name: 'Human Resource & Corporate Affairs Directorate',
    shortName: 'Human Resource & Corporate Affairs',
    icon: 'hr',
    accent: '#db2777',
    summary: 'Human resource management, stakeholder engagement, public relations and communications.',
    mandate: 'Manages human capital, stakeholder engagement, public relations and corporate communications to strengthen institutional reputation and staff capability.',
    functions: [
      'Recruitment, training and staff development',
      'Stakeholder and public relations management',
      'Corporate communications and media engagement',
      'Careers and recruitment administration',
    ],
    leadership: [{ name: 'Director, Human Resource & Corporate Affairs', title: 'Director' }],
    services: ['Careers Portal', 'News & Media Centre'],
    faqs: [],
  },
];
