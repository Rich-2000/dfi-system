import { useState } from 'react';
import { SearchCheck, Check, ShieldCheck, HelpCircle } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const faqs = [
  { q: 'How often are workplaces inspected?', a: 'Frequency is risk-based, determined by industry classification and prior compliance history.' },
  { q: 'What happens if my workplace fails inspection?', a: 'A compliance notice is issued with a remediation timeline. Re-inspection follows once corrective action is confirmed.' },
  { q: 'Can I request an inspection myself?', a: 'Yes — use the request form on this page and a field inspector will be assigned within the published turnaround time.' },
];

export default function InspectionsPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Services / Inspections" title="Inspections & Compliance" subtitle="Request a workplace inspection, review compliance guidelines, and check your compliance status." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9">
            <h2 className="font-display font-bold text-navy-900 text-lg mb-6 flex items-center gap-2"><SearchCheck size={20} className="text-green-600" /> Request an Inspection</h2>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-4"><Check size={24} /></div>
                <p className="font-bold text-navy-900 text-[15px] mb-1">Inspection request submitted</p>
                <p className="text-navy-700/60 text-[13px]">A field inspector will be assigned within 3–7 working days.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input placeholder="Company / Workplace Name" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <input placeholder="Registration Number (if known)" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                </div>
                <input placeholder="Workplace Address" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                <textarea rows={3} placeholder="Reason for inspection request" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold text-[14px] px-7 py-3.5 rounded-xl transition-colors">Submit Request</button>
              </form>
            )}
          </div>

          <div>
            <h2 className="font-display font-bold text-navy-900 text-xl mb-5 flex items-center gap-2"><HelpCircle size={20} className="text-green-600" /> Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group bg-white border border-navy-900/[0.07] rounded-xl px-5 py-4">
                  <summary className="font-semibold text-navy-900 text-[14px] cursor-pointer flex items-center justify-between">{f.q}<span className="text-green-600 group-open:rotate-45 transition-transform text-lg">+</span></summary>
                  <p className="mt-3 text-navy-700/80 text-[13.5px] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <aside className="bg-navy-950 text-white rounded-2xl p-7 h-fit sticky top-24">
          <ShieldCheck size={24} className="text-gold-500 mb-4" />
          <h3 className="font-display font-bold mb-2">Compliance Guidelines</h3>
          <p className="text-white/65 text-[13px] leading-relaxed mb-5">Review the published compliance checklist before your inspection to avoid common non-conformities.</p>
          <button className="w-full bg-green-600 hover:bg-green-500 font-bold text-[13px] py-3 rounded-xl transition-colors">Download Checklist</button>
        </aside>
      </section>
    </Layout>
  );
}
