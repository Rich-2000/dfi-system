import { useState } from 'react';
import { Target, Eye, ScrollText, Building, Users2, FileBarChart2, ChevronDown, Award } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import heroImg from '../assets/hero-building.png';

const tabs = [
  { id: 'history', label: 'History & Mandate', icon: ScrollText },
  { id: 'vision', label: 'Vision & Mission', icon: Eye },
  { id: 'structure', label: 'Organizational Structure', icon: Building },
  { id: 'leadership', label: 'Leadership', icon: Users2 },
  { id: 'reports', label: 'Strategic Plan & Reports', icon: FileBarChart2 },
];

const managementTeam = [
  { name: 'Chief Inspector of Factories', title: 'Chief Executive', dept: 'Office of the Chief Inspector' },
  { name: 'Director', title: 'Operations & Field Inspectorate', dept: 'Directorate Head' },
  { name: 'Director', title: 'Technical Services', dept: 'Directorate Head' },
  { name: 'Director', title: 'Policy, Research & Performance', dept: 'Directorate Head' },
  { name: 'Director', title: 'Legal, Enforcement & Prosecution', dept: 'Directorate Head' },
  { name: 'Director', title: 'Finance & Administration', dept: 'Directorate Head' },
];

const reports = [
  { title: 'DFI Strategic Plan 2024 – 2028', type: 'Strategic Plan', date: '2024' },
  { title: 'Annual Report 2025', type: 'Annual Report', date: '2026' },
  { title: 'Annual Report 2024', type: 'Annual Report', date: '2025' },
  { title: 'OSH Compliance Digest 2025', type: 'Statistical Report', date: '2025' },
];

export default function AboutPage() {
  const [tab, setTab] = useState('history');

  return (
    <Layout>
      <PageHero breadcrumb="Home / About DFI" title="About the Department" subtitle="Learn about our history, legal mandate, vision, mission, leadership and organizational structure." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex flex-wrap gap-3 mb-10 border-b border-navy-900/10 pb-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-3 text-[13.5px] font-bold rounded-t-xl transition-colors border-b-2 ${tab === t.id ? 'border-green-600 text-green-700 bg-green-600/5' : 'border-transparent text-navy-700/60 hover:text-navy-900'}`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'history' && (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-display font-bold text-navy-900 text-2xl">Our History</h2>
              <p className="text-navy-700/85 leading-relaxed text-[15px]">
                The Department of Factories Inspectorate was established to administer the Factories,
                Offices and Shops Act, 1970 (Act 328), regulating the safety, health and welfare of
                persons employed in factories, offices, shops and other workplaces across Ghana.
                For over five decades, the Department has grown from a small inspectorate unit into a
                full national regulator with regional offices, technical laboratories and a modernised
                digital compliance platform.
              </p>
              <h2 className="font-display font-bold text-navy-900 text-2xl pt-4">Legal Mandate</h2>
              <p className="text-navy-700/85 leading-relaxed text-[15px]">
                DFI is mandated to register and inspect workplaces, enforce statutory safety and health
                standards, investigate accidents and dangerous occurrences, conduct statutory
                examinations of plant and machinery, and prosecute breaches of occupational safety and
                health legislation in Ghana.
              </p>
              <div className="bg-slate-50 border border-navy-900/[0.06] rounded-2xl p-6 mt-4">
                <p className="font-bold text-navy-900 text-[14px] mb-2 flex items-center gap-2"><Award size={17} className="text-green-600" /> Governing Legislation</p>
                <p className="text-navy-700/75 text-[13.5px]">Factories, Offices and Shops Act, 1970 (Act 328), and related labour and occupational safety regulations.</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card">
              <img src={heroImg} alt="DFI headquarters" className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        {tab === 'vision' && (
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-navy-950 text-white rounded-2xl p-8">
              <Eye size={26} className="text-gold-500 mb-4" />
              <h3 className="font-display font-bold text-xl mb-3">Our Vision</h3>
              <p className="text-white/75 leading-relaxed text-[14.5px]">
                A Ghana where every workplace is safe, healthy and productive, supporting sustainable
                national development.
              </p>
            </div>
            <div className="bg-green-700 text-white rounded-2xl p-8">
              <Target size={26} className="text-white mb-4" />
              <h3 className="font-display font-bold text-xl mb-3">Our Mission</h3>
              <p className="text-white/85 leading-relaxed text-[14.5px]">
                To regulate and promote occupational safety and health standards through effective
                registration, inspection, enforcement, technical services and public education.
              </p>
            </div>
            <div className="sm:col-span-2 bg-slate-50 border border-navy-900/[0.06] rounded-2xl p-8">
              <h3 className="font-display font-bold text-navy-900 text-lg mb-4">Core Functions</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {['Workplace registration and certification', 'Statutory inspections and compliance monitoring', 'Investigation of accidents and dangerous occurrences', 'Technical and occupational health services', 'Policy development and research', 'Training, public education and outreach'].map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-[13.5px] text-navy-700/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'structure' && (
          <div>
            <h2 className="font-display font-bold text-navy-900 text-2xl mb-8">Organizational Structure</h2>
            <div className="flex flex-col items-center gap-6">
              <div className="bg-navy-950 text-white rounded-xl px-7 py-4 font-bold text-[14px]">Chief Inspector of Factories</div>
              <div className="w-px h-8 bg-navy-900/20" />
              <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
                {['Operations & Field Inspectorate', 'Technical Services', 'Policy, Research & Performance', 'Legal, Enforcement & Prosecution', 'Finance & Administration', 'Human Resource & Corporate Affairs'].map((d) => (
                  <div key={d} className="bg-white border-2 border-green-600/30 rounded-xl px-4 py-4 text-center text-[12.5px] font-bold text-navy-900">{d}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'leadership' && (
          <div>
            <h2 className="font-display font-bold text-navy-900 text-2xl mb-8">Management Team</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {managementTeam.map((m) => (
                <div key={m.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-6 text-center hover:shadow-card-hover transition-shadow">
                  <div className="w-16 h-16 rounded-full bg-navy-950/[0.06] text-navy-700 font-display font-bold text-xl flex items-center justify-center mx-auto mb-4">
                    {m.title[0]}
                  </div>
                  <p className="font-display font-bold text-navy-900 text-[14.5px]">{m.name}</p>
                  <p className="text-green-700 font-semibold text-[12.5px] mb-1">{m.title}</p>
                  <p className="text-navy-700/55 text-[12px]">{m.dept}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'reports' && (
          <div>
            <h2 className="font-display font-bold text-navy-900 text-2xl mb-8">Strategic Plan &amp; Annual Reports</h2>
            <div className="space-y-3">
              {reports.map((r) => (
                <details key={r.title} className="group bg-white border border-navy-900/[0.07] rounded-xl px-5 py-4">
                  <summary className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileBarChart2 size={18} className="text-green-600" />
                      <div>
                        <p className="font-semibold text-navy-900 text-[14px]">{r.title}</p>
                        <p className="text-navy-700/50 text-[12px]">{r.type} &middot; {r.date}</p>
                      </div>
                    </div>
                    <ChevronDown size={16} className="text-navy-700/40 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="pt-3 pl-9 text-[13px] text-navy-700/70">
                    Full PDF available for download. <button className="text-green-700 font-bold">Download PDF →</button>
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
}
