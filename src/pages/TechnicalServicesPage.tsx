import { useState } from 'react';
import { Settings2, Check, FlaskConical, Stethoscope, ClipboardCheck, GraduationCap, Wrench } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const types = [
  { id: 'statutory', label: 'Statutory Examination', icon: ClipboardCheck },
  { id: 'hygiene', label: 'Industrial Hygiene Monitoring', icon: FlaskConical },
  { id: 'health', label: 'Occupational Health Services', icon: Stethoscope },
  { id: 'training', label: 'Training', icon: GraduationCap },
  { id: 'consultancy', label: 'Consultancy Support', icon: Wrench },
];

export default function TechnicalServicesPage() {
  const [type, setType] = useState('statutory');
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Services / Technical Services" title="Technical Service Requests" subtitle="Request statutory examination, industrial hygiene monitoring, occupational health services, training or consultancy support." />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        {submitted ? (
          <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-5"><Check size={24} /></div>
            <h2 className="font-display font-bold text-navy-900 text-xl mb-2">Request Submitted</h2>
            <p className="text-navy-700/65 text-[13.5px] mb-6">The Technical Services Directorate will respond within 5–10 working days.</p>
            <button onClick={() => setSubmitted(false)} className="text-green-700 font-bold text-[13.5px]">Submit another request →</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9 space-y-7">
            <div>
              <label className="block text-[13px] font-semibold text-navy-900 mb-3 flex items-center gap-2"><Settings2 size={16} /> Type of Technical Service</label>
              <div className="grid sm:grid-cols-2 gap-3">
                {types.map((t) => (
                  <button type="button" key={t.id} onClick={() => setType(t.id)} className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition-colors ${type === t.id ? 'border-green-600 bg-green-600/5' : 'border-navy-900/10'}`}>
                    <t.icon size={18} className={type === t.id ? 'text-green-700' : 'text-navy-700/60'} />
                    <span className="text-[13px] font-semibold text-navy-900">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <input placeholder="Company / Workplace Name" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
              <input placeholder="Contact Phone Number" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
            </div>
            <textarea rows={3} placeholder="Describe the equipment, scope or details of the service requested" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold text-[14px] px-7 py-3.5 rounded-xl transition-colors">Submit Request</button>
          </form>
        )}
      </section>
    </Layout>
  );
}
