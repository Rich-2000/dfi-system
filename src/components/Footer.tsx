import { Link } from 'react-router-dom';
import { Headset, Phone, Mail, MapPin, ShieldAlert } from 'lucide-react';
import { FacebookIcon, TwitterIcon, LinkedinIcon, YoutubeIcon } from './icons/SocialIcons';
import dfiLogo from '../assets/dfi-logo.png';

const contactStrip = [
  { icon: Headset, title: 'Need Assistance?', subtitle: 'Contact our support team', href: '/contact' },
  { icon: Phone, title: 'Call Us', subtitle: '+233 302 123 456', href: '/contact' },
  { icon: Mail, title: 'Email Us', subtitle: 'info@dfi.gov.gh', href: '/contact' },
  { icon: MapPin, title: 'Visit Us', subtitle: 'Regional Offices', href: '/regional-offices' },
];

const footerCols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'About DFI',
    links: [
      { label: 'History & Mandate', href: '/about' },
      { label: 'Vision & Mission', href: '/about' },
      { label: "Chief Inspector's Profile", href: '/about' },
      { label: 'Strategic Plan', href: '/about' },
      { label: 'Regional Offices', href: '/regional-offices' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Workplace Registration', href: '/services/workplace-registration' },
      { label: 'Certificate Verification', href: '/certificate-verification' },
      { label: 'Inspections & Compliance', href: '/services/inspections' },
      { label: 'Technical Services', href: '/services/technical-services' },
      { label: 'Online Payments', href: '/payments' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'OSH Knowledge Centre', href: '/knowledge-centre' },
      { label: 'Research & Publications', href: '/publications' },
      { label: 'Legislation & Regulations', href: '/legislation' },
      { label: 'Training & Events', href: '/training' },
      { label: 'News & Media Centre', href: '/news' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Careers Portal', href: '/careers' },
      { label: 'Lodge a Complaint', href: '/complaints' },
      { label: 'Report Unsafe Workplace', href: '/report-unsafe-workplace' },
      { label: 'Ask DFI Assistant', href: '/assistant' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer>
      <div className="bg-navy-950 text-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-5 items-center py-4">
          {contactStrip.map((c) => (
            <Link to={c.href} key={c.title} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center shrink-0">
                <c.icon size={17} />
              </div>
              <div className="leading-tight">
                <p className="font-semibold text-[13.5px]">{c.title}</p>
                <p className="text-white/60 text-[12px]">{c.subtitle}</p>
              </div>
            </Link>
          ))}
          <Link
            to="/report-unsafe-workplace"
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 transition-colors rounded-full px-5 py-3 font-bold text-[13.5px] col-span-2 md:col-span-1"
          >
            <ShieldAlert size={17} /> Report Unsafe Workplace
          </Link>
        </div>
      </div>

      <div className="bg-navy-900 text-white">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-white shadow-sm border border-white/20">
                <img src={dfiLogo} alt="DFI Logo" className="w-full h-full object-contain p-0.5" />
              </div>
              <div className="leading-tight">
                <p className="font-display font-bold text-[12.5px] tracking-wide text-white">DEPARTMENT OF</p>
                <p className="font-display font-extrabold text-[15px] tracking-wide text-white -mt-0.5">FACTORIES INSPECTORATE</p>
                <p className="text-green-400 font-semibold text-[11px] -mt-0.5">Occupational Health and Safety</p>
              </div>
            </div>
            <p className="text-white/60 text-[13px] leading-relaxed mb-5">
              The national regulator for occupational health and safety, promoting safe,
              healthy and productive working environments across all industries in Ghana.
            </p>
            <div className="flex items-center gap-3">
              {[FacebookIcon, TwitterIcon, LinkedinIcon, YoutubeIcon].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <p className="font-display font-semibold text-[13.5px] uppercase tracking-wide text-gold-500 mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-white/65 text-[13px] hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/50">
            <p>© {new Date().getFullYear()} Department of Factories Inspectorate, Republic of Ghana. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
              <a href="#" className="hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
