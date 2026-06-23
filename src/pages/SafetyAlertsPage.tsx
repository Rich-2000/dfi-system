import { useState } from 'react';
import { ShieldAlert, BellRing, Check } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const alerts = [
  { level: 'High', title: 'Confined Space Entry Risk — Manufacturing Sector', date: 'June 12, 2026', desc: 'Multiple incidents reported nationwide; immediate review of permit-to-work procedures advised.' },
  { level: 'Medium', title: 'Seasonal Heat Stress Advisory — Outdoor Workplaces', date: 'June 5, 2026', desc: 'Employers advised to review hydration and rest-break protocols during peak heat periods.' },
  { level: 'High', title: 'Chemical Storage Non-Compliance — Industrial Zone, Tema', date: 'May 29, 2026', desc: 'Inspection sweep identified hazardous storage violations; compliance notices issued.' },
  { level: 'Low', title: 'Regulatory Update — Revised Lifting Equipment Examination Intervals', date: 'May 20, 2026', desc: 'New statutory examination intervals take effect from July 1, 2026.' },
];

const levelColor: Record<string, string> = { High: 'bg-red-100 text-red-700', Medium: 'bg-amber-100 text-amber-700', Low: 'bg-blue-100 text-blue-700' };

export default function SafetyAlertsPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Safety Alerts" title="Safety Alerts & Early Warning System" subtitle="National safety alerts, high-risk industry alerts, hazard notifications and regulatory updates." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {alerts.map((a) => (
            <div key={a.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-6 flex items-start gap-4 hover:shadow-card-hover transition-shadow">
              <ShieldAlert size={22} className="text-ghana-red shrink-0 mt-1" />
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${levelColor[a.level]}`}>{a.level} Risk</span>
                  <span className="text-navy-700/50 text-[12px]">{a.date}</span>
                </div>
                <h3 className="font-display font-bold text-navy-900 text-[15px] mb-1.5">{a.title}</h3>
                <p className="text-navy-700/75 text-[13.5px] leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <aside>
          <div className="bg-navy-950 text-white rounded-2xl p-7 sticky top-24">
            <BellRing size={24} className="text-gold-500 mb-4" />
            <h3 className="font-display font-bold mb-2">Subscribe to Email Alerts</h3>
            <p className="text-white/65 text-[13px] leading-relaxed mb-5">Get notified immediately when DFI issues a new national safety alert.</p>
            {subscribed ? (
              <p className="flex items-center gap-2 text-green-400 font-bold text-[13.5px]"><Check size={16} /> Subscribed successfully</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }} className="space-y-3">
                <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder="you@company.com" className="w-full rounded-xl px-4 py-3 text-[13.5px] text-navy-900 outline-none" />
                <button type="submit" className="w-full bg-green-600 hover:bg-green-500 font-bold text-[13.5px] py-3 rounded-xl transition-colors">Subscribe</button>
              </form>
            )}
          </div>
        </aside>
      </section>
    </Layout>
  );
}
