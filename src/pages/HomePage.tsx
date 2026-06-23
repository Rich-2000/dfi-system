import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, Settings2, SearchCheck, AlertTriangle, MessageCircleMore, BadgeCheck,
  UserCheck2, Siren, GraduationCap, Bot,
  Phone, Mail, ChevronDown,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import DirectorateCard from '../components/DirectorateCard';
import QuickLinks from '../components/QuickLinks';
import heroImg from '../assets/hero-building.png';
import { directorates } from '../data/directorates';

const quickAccessButtons = [
  { label: 'Register Workplace', icon: Building2, href: '/services/workplace-registration' },
  { label: 'Technical Service', icon: Settings2, href: '/services/technical-services' },
  { label: 'Request Inspection', icon: SearchCheck, href: '/services/inspections' },
  { label: 'Verify Certificate', icon: BadgeCheck, href: '/certificate-verification' },
  { label: 'Verify Inspector', icon: UserCheck2, href: '/verify-officer' },
  { label: 'Report Accident', icon: AlertTriangle, href: '/accident-reporting' },
  { label: 'Emergency Incident', icon: Siren, href: '/emergency' },
  { label: 'Lodge Complaint', icon: MessageCircleMore, href: '/complaints' },
  { label: 'Apply for Training', icon: GraduationCap, href: '/training' },
  { label: 'DFI Assistant', icon: Bot, href: '/assistant' },
];

const news = [
  {
    tag: 'Announcement', tagColor: 'bg-blue-600/10 text-blue-700',
    date: 'June 19, 2026',
    title: 'DFI Launches Nationwide OSH Compliance Drive for the Mining Sector',
    excerpt: 'In partnership with the Minerals Commission, DFI has deployed 45 inspectors to small-scale and large-scale mining operations in Western and Eastern regions.',
  },
  {
    tag: 'Safety Alert', tagColor: 'bg-red-600/10 text-red-700',
    date: 'June 12, 2026',
    title: 'High-Risk Advisory: Electrical Hazards in Informal Manufacturing',
    excerpt: 'DFI issues urgent guidance following a cluster of electrocution incidents in metal fabrication workshops in Greater Accra and Kumasi.',
  },
  {
    tag: 'Press Release', tagColor: 'bg-green-600/10 text-green-700',
    date: 'June 4, 2026',
    title: 'DFI and Ghana Employers\u2019 Association Sign MOU on OSH Capacity Building',
    excerpt: 'The 3-year partnership targets SME compliance training, aiming to certify over 10,000 safety officers nationwide by 2028.',
  },
];


export default function HomePage() {
  const [ticker, setTicker] = useState(0);
  const alerts = [
    'Safety Alert: Electrical hazard advisory issued for informal manufacturing — June 2026',
    'DFI now accepts online Workplace Registration applications via NWCSMS',
    'Upcoming: Industrial Hygiene Certification Training — Kumasi, Aug 7, 2026',
    'New MOU signed with Ghana Employers\u2019 Association for OSH capacity building',
  ];
  useEffect(() => {
    const t = setInterval(() => setTicker((x) => (x + 1) % alerts.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <Layout>
      {/* ── HERO SECTION — reduced height ── */}
      <section className="relative w-full h-[340px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-navy-950">
        <img
          src={heroImg}
          alt="Department of Factories Inspectorate headquarters"
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={{ objectPosition: 'center 20%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-green-500 via-gold-500 to-green-600" />

        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pb-7 sm:pb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 bg-green-500/15 border border-green-500/30 text-green-400 text-[11px] font-bold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full mb-3 sm:mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Republic of Ghana &middot; Occupational Health &amp; Safety
              </span>
              <h1 className="font-display font-extrabold text-white text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] leading-[1.1] mb-3">
                Protecting Ghana&rsquo;s{' '}
                <span className="text-green-400">Workforce,</span>
                <br className="hidden sm:block" /> Every Single Day.
              </h1>
              <p className="text-white/65 text-[13px] sm:text-[14px] leading-relaxed max-w-xl mb-5 hidden sm:block">
                The Department of Factories Inspectorate regulates workplace safety, conducts
                inspections and certifies compliance across all industries nationwide.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <Link to="/services/workplace-registration" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors shadow-card">
                  Register Workplace <ArrowRight size={14} />
                </Link>
                <Link to="/nwcsms" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors backdrop-blur-sm">
                  NWCSMS Portal <ArrowRight size={14} />
                </Link>
              </div>

            </div>
          </div>
        </div>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 text-white/25">
          <ChevronDown size={20} className="animate-bounce" />
        </div>
      </section>

      {/* ── LIVE TICKER ──────────────────────────────── */}
      <div className="bg-navy-950 border-b border-white/5 w-full">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center gap-4 h-9">
          <span className="text-gold-500 font-bold text-[10.5px] tracking-widest uppercase shrink-0">LIVE</span>
          <span className="w-px h-4 bg-white/15 shrink-0" />
          <p className="text-white/55 text-[12px] truncate">{alerts[ticker]}</p>
        </div>
      </div>

      {/* ── QUICK ACCESS SERVICES ────────────────────── */}
      <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-4">
        <div className="bg-white rounded-2xl shadow-card border border-navy-900/[0.05] px-5 sm:px-7 py-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-navy-900 text-base sm:text-lg">Quick Access Services</h2>
            <Link to="/services" className="text-green-700 text-[12.5px] font-bold flex items-center gap-1 hover:gap-2 transition-all shrink-0">
              All Services <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {quickAccessButtons.map((q) => (
              <Link
                key={q.label}
                to={q.href}
                className="group flex flex-col items-center text-center gap-2 p-2.5 sm:p-3 rounded-xl hover:bg-navy-950/[0.03] transition-colors"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-navy-950/[0.05] text-navy-800 group-hover:bg-green-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  <q.icon size={18} />
                </div>
                <span className="text-[10.5px] sm:text-[11.5px] font-semibold text-navy-800 leading-tight hidden sm:block">{q.label}</span>
              </Link>
            ))}
          </div>
          {/* Mobile labels row */}
          <div className="grid grid-cols-5 gap-2 mt-1 sm:hidden">
            {quickAccessButtons.map((q) => (
              <p key={q.label} className="text-[9.5px] font-semibold text-navy-700/70 text-center leading-tight px-0.5">{q.label}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIRECTORATES ─────────────────────────────── */}
      <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <p className="text-green-700 font-bold text-[11.5px] tracking-[0.18em] uppercase mb-2">Organisational Structure</p>
          <h2 className="font-display font-extrabold text-navy-900 text-2xl sm:text-3xl">Our Directorates</h2>
          <span className="inline-block w-12 h-1.5 bg-green-500 rounded-full mt-3" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {directorates.map((d) => <DirectorateCard key={d.slug} d={d} />)}
        </div>
      </section>

      {/* ── NEWS — full width (calendar removed) ─────── */}
      <section className="bg-slate-50 w-full py-14">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy-900 text-xl">Latest News &amp; Announcements</h2>
            <Link to="/news" className="text-green-700 text-[12.5px] font-bold flex items-center gap-1 shrink-0">View All <ArrowRight size={13} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {news.map((n) => (
              <Link key={n.title} to="/news" className="block bg-white rounded-2xl border border-navy-900/[0.06] p-5 sm:p-6 hover:shadow-card-hover transition-shadow group">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className={`text-[10.5px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${n.tagColor}`}>{n.tag}</span>
                  <span className="text-navy-700/45 text-[12px]">{n.date}</span>
                </div>
                <h3 className="font-display font-bold text-navy-900 text-[14.5px] sm:text-[15.5px] mb-2 group-hover:text-green-700 transition-colors leading-snug">{n.title}</h3>
                <p className="text-navy-700/70 text-[13px] leading-relaxed line-clamp-3">{n.excerpt}</p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ── QUICK LINKS ───────────────────────────────── */}
      <QuickLinks />

      {/* ── EMERGENCY BANNER ─────────────────────────── */}
      <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pb-14">
        <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-2xl p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex-1">
            <p className="text-gold-500 font-bold text-[11.5px] tracking-[0.18em] uppercase mb-2">24-Hour Emergency Line</p>
            <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl mb-2">In a Workplace Emergency?</h3>
            <p className="text-white/65 text-[13.5px] leading-relaxed">
              Report explosions, structural collapses, chemical releases, fires or fatalities for immediate regulatory attention.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end shrink-0">
            <a href="tel:+233302123456" className="flex items-center gap-2.5 text-white font-bold text-lg hover:text-green-400 transition-colors">
              <div className="w-9 h-9 rounded-full bg-green-600/20 flex items-center justify-center">
                <Phone size={16} className="text-green-400" />
              </div>
              +233 302 123 456
            </a>
            <a href="mailto:emergency@dfi.gov.gh" className="flex items-center gap-2.5 text-white/70 text-[13.5px] hover:text-white transition-colors">
              <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center">
                <Mail size={15} className="text-white/50" />
              </div>
              emergency@dfi.gov.gh
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
