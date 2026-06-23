export interface QuickAccessItem {
  label: string;
  description: string;
  href: string;
  icon: string;
}

export const quickAccessLinks: QuickAccessItem[] = [
  { label: 'Workplace Registration', description: 'Submit an application for the registration of a new workplace.', href: '/services/workplace-registration', icon: 'building' },
  { label: 'Technical Service Requests', description: 'Request statutory examination, hygiene monitoring or other technical services.', href: '/services/technical-services', icon: 'settings' },
  { label: 'Inspection Requests', description: 'Request a workplace inspection by DFI.', href: '/services/inspections', icon: 'search-check' },
  { label: 'Accident Reporting', description: 'Report workplace accidents, dangerous occurrences and fatalities.', href: '/accident-reporting', icon: 'alert-triangle' },
  { label: 'Complaints Portal', description: 'Submit complaints relating to workplace safety and compliance.', href: '/complaints', icon: 'message-circle' },
  { label: 'Certificate Verification', description: 'Verify the authenticity of DFI-issued certificates.', href: '/certificate-verification', icon: 'badge-check' },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'About DFI', href: '/about', children: [
      { label: 'History & Mandate', href: '/about#history' },
      { label: 'Vision & Mission', href: '/about#vision' },
      { label: "Chief Inspector's Profile", href: '/about#leadership' },
      { label: 'Organizational Structure', href: '/about#structure' },
      { label: 'Strategic Plan & Annual Reports', href: '/about#reports' },
    ],
  },
  { label: 'Directorates', href: '/directorates' },
  {
    label: 'Services', href: '/services', children: [
      { label: 'Workplace Registration', href: '/services/workplace-registration' },
      { label: 'Certificate Verification', href: '/certificate-verification' },
      { label: 'Inspections & Compliance', href: '/services/inspections' },
      { label: 'Accident Reporting', href: '/accident-reporting' },
      { label: 'Public Complaints Portal', href: '/complaints' },
    ],
  },
  { label: 'Training & Events', href: '/training' },
  {
    label: 'Publications', href: '/publications', children: [
      { label: 'Research & Publications', href: '/publications' },
      { label: 'OSH Knowledge Centre', href: '/knowledge-centre' },
      { label: 'News & Media Centre', href: '/news' },
      { label: 'Legislation & Regulations', href: '/legislation' },
      { label: 'Safety Alerts', href: '/safety-alerts' },
    ],
  },
  { label: 'Contact Us', href: '/contact' },
];
