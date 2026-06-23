import { Link } from 'react-router-dom';
import {
  Building2, Settings2, SearchCheck, AlertTriangle, MessageCircleMore, BadgeCheck,
  UserCheck2, ShieldCheck, Siren, GraduationCap, Bot, ArrowRight, Clock, FileText,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const services = [
  { icon: Building2, title: 'Workplace Registration', desc: 'Register a new workplace or renew an existing registration certificate.', time: '10–15 working days', href: '/services/workplace-registration' },
  { icon: Settings2, title: 'Technical Services', desc: 'Statutory examination, industrial hygiene monitoring and occupational health services.', time: '5–10 working days', href: '/services/technical-services' },
  { icon: SearchCheck, title: 'Inspections & Compliance', desc: 'Request a workplace inspection and review compliance guidelines.', time: '3–7 working days', href: '/services/inspections' },
  { icon: BadgeCheck, title: 'Certificate Verification', desc: 'Verify the authenticity of DFI-issued compliance and training certificates.', time: 'Instant', href: '/certificate-verification' },
  { icon: UserCheck2, title: 'Verify Inspector / Officer', desc: 'Confirm the identity and authorisation status of DFI inspectors.', time: 'Instant', href: '/verify-officer' },
  { icon: ShieldCheck, title: 'Verify Service Provider', desc: 'Check whether a third-party technical service provider is DFI-approved.', time: 'Instant', href: '/verify-officer' },
  { icon: AlertTriangle, title: 'Accident Reporting', desc: 'Report workplace accidents, dangerous occurrences and occupational diseases.', time: 'Immediate', href: '/accident-reporting' },
  { icon: Siren, title: 'Emergency Reporting', desc: 'Report emergencies requiring immediate regulatory attention.', time: 'Immediate', href: '/emergency' },
  { icon: MessageCircleMore, title: 'Public Complaints', desc: 'Lodge a complaint on workplace safety, health or compliance concerns.', time: '2–5 working days', href: '/complaints' },
  { icon: GraduationCap, title: 'Training & Certification', desc: 'Register for DFI training programmes, workshops and e-learning courses.', time: 'Varies by course', href: '/training' },
  { icon: Bot, title: 'Ask DFI Assistant', desc: 'Get instant answers on compliance, inspections, registration and OSH matters.', time: 'Instant', href: '/assistant' },
  { icon: FileText, title: 'Online Payments', desc: 'Pay training fees, registration fees and renewals via mobile money, card or bank transfer.', time: 'Instant', href: '/payments' },
];

export default function ServicesPage() {
  return (
    <Layout>
      <PageHero breadcrumb="Home / Services" title="Our Services" subtitle="Statutory examination, industrial hygiene, occupational health, registration, training and consultancy — all available online." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link key={s.title} to={s.href} className="group bg-white border border-navy-900/[0.07] rounded-2xl p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-green-600/10 text-green-700 flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <s.icon size={22} />
              </div>
              <h3 className="font-display font-bold text-navy-900 text-[15.5px] mb-2">{s.title}</h3>
              <p className="text-navy-700/75 text-[13.5px] leading-relaxed mb-4 flex-1">{s.desc}</p>
              <div className="flex items-center justify-between pt-3 border-t border-navy-900/[0.06]">
                <span className="flex items-center gap-1.5 text-[12px] text-navy-700/55 font-medium"><Clock size={13} /> {s.time}</span>
                <ArrowRight size={15} className="text-green-700 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
