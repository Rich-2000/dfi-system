import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  Building2, Users, Briefcase, FlaskConical, GraduationCap,
  Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck, ChevronLeft,
  IdCard, Hash, User, BookOpen, Globe,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import dfiLogo from '../assets/dfi-logo.png';

const roleConfig = {
  staff: {
    label: 'DFI Staff',
    desc: 'Internal officers, inspectors & administrators',
    icon: Users,
    color: 'from-navy-950 to-navy-800',
    iconBg: 'bg-navy-900',
    badge: 'Internal Portal',
    fields: [
      { name: 'staffId', label: 'Staff ID / Employee Number', placeholder: 'DFI-2024-XXXX', icon: IdCard, type: 'text' },
      { name: 'password', label: 'Password', placeholder: 'Enter your password', icon: Lock, type: 'password' },
    ],
    extra: null,
    forgotHint: 'Contact IT support at it@dfi.gov.gh',
    mfaNote: 'Two-factor authentication is required for all staff accounts.',
  },
  company: {
    label: 'Company / Employer',
    desc: 'Registered workplaces, factories & businesses',
    icon: Building2,
    color: 'from-green-700 to-green-600',
    iconBg: 'bg-green-700',
    badge: 'Employer Portal',
    fields: [
      { name: 'regNumber', label: 'Workplace Registration Number', placeholder: 'WP-XXXXX-YYYY', icon: Hash, type: 'text' },
      { name: 'email', label: 'Company Email Address', placeholder: 'company@example.com', icon: Mail, type: 'email' },
      { name: 'password', label: 'Password', placeholder: 'Enter your password', icon: Lock, type: 'password' },
    ],
    extra: { text: "Don't have an account?", link: '/services/workplace-registration', linkText: 'Register your workplace →' },
    forgotHint: 'Use your registered company email to reset your password.',
    mfaNote: null,
  },
  provider: {
    label: 'Third Party Provider',
    desc: 'Approved technical service & inspection providers',
    icon: Briefcase,
    color: 'from-amber-700 to-amber-600',
    iconBg: 'bg-amber-700',
    badge: 'Provider Portal',
    fields: [
      { name: 'providerCode', label: 'Provider Licence Code', placeholder: 'TSP-XXXX', icon: IdCard, type: 'text' },
      { name: 'email', label: 'Registered Email', placeholder: 'provider@example.com', icon: Mail, type: 'email' },
      { name: 'password', label: 'Password', placeholder: 'Enter your password', icon: Lock, type: 'password' },
    ],
    extra: null,
    forgotHint: 'Contact your DFI account officer to reset access.',
    mfaNote: 'Provider accounts require an active DFI approval licence.',
  },
  researcher: {
    label: 'Researcher',
    desc: 'Academic institutions & research organisations',
    icon: FlaskConical,
    color: 'from-purple-800 to-purple-700',
    iconBg: 'bg-purple-800',
    badge: 'Research Access',
    fields: [
      { name: 'institution', label: 'Institution / Organisation', placeholder: 'University of Ghana...', icon: BookOpen, type: 'text' },
      { name: 'email', label: 'Institutional Email', placeholder: 'researcher@institution.edu.gh', icon: Mail, type: 'email' },
      { name: 'password', label: 'Password', placeholder: 'Enter your password', icon: Lock, type: 'password' },
    ],
    extra: { text: 'Need research data access?', link: '/contact', linkText: 'Submit a data request →' },
    forgotHint: 'Research accounts are managed by the DFI Data Office.',
    mfaNote: 'Access is limited to approved datasets under your research agreement.',
  },
  trainee: {
    label: 'Training Participant',
    desc: 'Enrolled learners & certification candidates',
    icon: GraduationCap,
    color: 'from-teal-700 to-teal-600',
    iconBg: 'bg-teal-700',
    badge: 'Learning Portal',
    fields: [
      { name: 'enrollmentId', label: 'Enrolment ID / Candidate Number', placeholder: 'ENR-YYYY-XXXX', icon: User, type: 'text' },
      { name: 'email', label: 'Email Address', placeholder: 'your@email.com', icon: Mail, type: 'email' },
      { name: 'password', label: 'Password', placeholder: 'Enter your password', icon: Lock, type: 'password' },
    ],
    extra: { text: 'Not enrolled yet?', link: '/training', linkText: 'Browse training programmes →' },
    forgotHint: 'Use your enrolment email to reset your password.',
    mfaNote: null,
  },
} as const;

type RoleKey = keyof typeof roleConfig;

interface FieldDef { name: string; label: string; placeholder: string; icon: React.ElementType; type: string; }
function PasswordInput({ field, value, onChange }: { field: FieldDef, value: string, onChange: (v: string) => void }) {
  const [show, setShow] = useState(false);
  const Icon = field.icon;
  return (
    <div>
      <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">{field.label}</label>
      <div className="relative">
        <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-700/40 pointer-events-none" />
        <input
          type={show ? 'text' : 'password'}
          placeholder={field.placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full rounded-xl border border-navy-900/15 pl-10 pr-11 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all bg-white"
          required
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-700/40 hover:text-navy-700 transition-colors"
          tabIndex={-1}
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}

export default function NwcsmsLoginPage() {
  const { role } = useParams<{ role: string }>();
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  if (!role || !(role in roleConfig)) return <Navigate to="/nwcsms" replace />;
  const cfg = roleConfig[role as RoleKey];
  const Icon = cfg.icon;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex flex-col">
        {/* Top accents */}
        <div className="h-[3px] bg-gradient-to-r from-green-500 via-gold-500 to-green-600 w-full shrink-0" />
        <div className="flex w-full h-1 shrink-0">
          <div className="flex-1 bg-ghana-red" />
          <div className="flex-1 bg-ghana-gold" />
          <div className="flex-1 bg-ghana-green" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14">
          {/* Back link */}
          <div className="w-full max-w-md mb-6">
            <Link to="/nwcsms" className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 text-[12.5px] font-medium transition-colors">
              <ChevronLeft size={15} /> All Portals
            </Link>
          </div>

          {/* Card */}
          <div className="w-full max-w-md">
            {/* Card header */}
            <div className="bg-white/[0.04] border border-white/10 rounded-t-2xl px-6 pt-8 pb-6 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-card overflow-hidden border border-white/20">
                  <img src={dfiLogo} alt="DFI" className="w-full h-full object-contain p-1" />
                </div>
              </div>
              <div className={`inline-flex items-center gap-2 text-white px-3 py-1 rounded-full text-[11px] font-bold mb-3 bg-gradient-to-r ${cfg.color}`}>
                <Icon size={12} /> {cfg.badge}
              </div>
              <h1 className="font-display font-extrabold text-white text-xl mb-1">
                {cfg.label} Login
              </h1>
              <p className="text-white/45 text-[12.5px]">{cfg.desc}</p>
            </div>

            {/* Login form */}
            <div className="bg-white rounded-b-2xl shadow-[0_20px_60px_rgba(0,0,0,0.4)] px-6 sm:px-8 py-8">
              {cfg.mfaNote && (
                <div className="flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-xl p-3.5 mb-6">
                  <ShieldCheck size={15} className="text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-blue-700 text-[12px] leading-relaxed">{cfg.mfaNote}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {(cfg.fields as unknown as FieldDef[]).map((field) => {
                  const FIcon = field.icon;
                  if (field.type === 'password') {
                    return (
                      <PasswordInput
                        key={field.name}
                        field={field}
                        value={formData[field.name] || ''}
                        onChange={v => setFormData(p => ({ ...p, [field.name]: v }))}
                      />
                    );
                  }
                  return (
                    <div key={field.name}>
                      <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">{field.label}</label>
                      <div className="relative">
                        <FIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-700/40 pointer-events-none" />
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.name] || ''}
                          onChange={e => setFormData(p => ({ ...p, [field.name]: e.target.value }))}
                          className="w-full rounded-xl border border-navy-900/15 pl-10 pr-4 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all bg-white"
                          required
                        />
                      </div>
                    </div>
                  );
                })}

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-[12.5px] text-navy-700/70 cursor-pointer select-none">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-green-600" /> Keep me signed in
                  </label>
                  <button type="button" className="text-green-700 font-semibold text-[12.5px] hover:text-green-600 transition-colors">
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-900 disabled:opacity-60 text-white font-bold text-[14px] py-3.5 rounded-xl transition-colors mt-2"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><ArrowRight size={16} /> Sign In to NWCSMS</>
                  )}
                </button>
              </form>

              {/* Hint */}
              <p className="text-navy-700/45 text-[11.5px] text-center mt-4 leading-relaxed">{cfg.forgotHint}</p>

              {/* Extra link */}
              {cfg.extra && (
                <p className="text-center text-[12.5px] text-navy-700/60 mt-5 pt-5 border-t border-navy-900/8">
                  {cfg.extra.text}{' '}
                  <Link to={cfg.extra.link} className="text-green-700 font-bold hover:text-green-600 transition-colors">
                    {cfg.extra.linkText}
                  </Link>
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-white/30">
              <Link to="/" className="hover:text-white/60 flex items-center gap-1 transition-colors"><Globe size={11} /> DFI Website</Link>
              <Link to="/help" className="hover:text-white/60 transition-colors">Help</Link>
              <a href="mailto:it@dfi.gov.gh" className="hover:text-white/60 transition-colors">IT Support</a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
