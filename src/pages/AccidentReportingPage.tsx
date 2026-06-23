import { useState } from 'react';
import { AlertTriangle, Upload, Check, ShieldAlert } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const categories = [
  { id: 'accident', label: 'Workplace Accident' },
  { id: 'dangerous', label: 'Dangerous Occurrence' },
  { id: 'disease', label: 'Occupational Disease' },
  { id: 'nearmiss', label: 'Near Miss' },
];

export default function AccidentReportingPage() {
  const [category, setCategory] = useState('accident');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: '', location: '', date: '', time: '', description: '', injured: '', fatalities: '0',
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  if (submitted) {
    const ref = `DFI-INC-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
    return (
      <Layout>
        <PageHero breadcrumb="Home / Accident Reporting" title="Occupational Accident Reporting Portal" subtitle="Report workplace accidents, dangerous occurrences, occupational diseases and near misses." />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-6"><Check size={28} /></div>
          <h2 className="font-display font-extrabold text-navy-900 text-2xl mb-3">Report Submitted</h2>
          <p className="text-navy-700/75 text-[14.5px] mb-6 leading-relaxed">Your incident report has been logged and assigned to the Operations &amp; Field Inspectorate Directorate for review. A field officer may contact you for further details.</p>
          <div className="inline-block bg-navy-950 text-white font-mono font-bold text-lg px-6 py-3 rounded-xl mb-8">{ref}</div>
          <div><button onClick={() => setSubmitted(false)} className="text-green-700 font-bold text-[13.5px]">Submit another report →</button></div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero breadcrumb="Home / Accident Reporting" title="Occupational Accident Reporting Portal" subtitle="Report workplace accidents, dangerous occurrences, occupational diseases and near misses." />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 mb-8">
          <ShieldAlert size={20} className="text-ghana-red shrink-0 mt-0.5" />
          <p className="text-red-700 text-[13px] leading-relaxed">
            For fatalities, explosions, structural collapses or active emergencies, call the 24-hour
            emergency line on <strong>+233 302 123 456</strong> immediately in addition to filing this report.
          </p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9 space-y-7">
          <div>
            <label className="block text-[13px] font-semibold text-navy-900 mb-3">Incident Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {categories.map((c) => (
                <button type="button" key={c.id} onClick={() => setCategory(c.id)} className={`text-[12.5px] font-bold rounded-xl py-3 border-2 transition-colors ${category === c.id ? 'border-ghana-red bg-red-50 text-ghana-red' : 'border-navy-900/10 text-navy-700/70'}`}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Company / Workplace Name" value={form.company} onChange={(v) => update('company', v)} placeholder="e.g. Tema Heavy Industries Ltd." />
            <Field label="Incident Location" value={form.location} onChange={(v) => update('location', v)} placeholder="Site address or area" />
            <Field label="Date of Incident" type="date" value={form.date} onChange={(v) => update('date', v)} />
            <Field label="Time of Incident" type="time" value={form.time} onChange={(v) => update('time', v)} />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy-900 mb-2">Incident Description</label>
            <textarea rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe what happened, sequence of events and any immediate action taken" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Number of Injured Persons" value={form.injured} onChange={(v) => update('injured', v)} placeholder="0" />
            <Field label="Number of Fatalities" value={form.fatalities} onChange={(v) => update('fatalities', v)} placeholder="0" />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-navy-900 mb-2">Supporting Evidence (photos, statements)</label>
            <label className="flex items-center justify-between border-2 border-dashed border-navy-900/15 rounded-xl px-5 py-4 cursor-pointer hover:border-green-600 transition-colors">
              <span className="text-[13.5px] font-medium text-navy-800">Click to upload files</span>
              <span className="flex items-center gap-2 text-green-700 text-[12.5px] font-bold"><Upload size={15} />Upload<input type="file" multiple className="hidden" /></span>
            </label>
          </div>

          <button type="submit" className="w-full flex items-center justify-center gap-2 bg-ghana-red hover:bg-red-700 text-white font-bold text-[14.5px] px-7 py-4 rounded-xl transition-colors">
            <AlertTriangle size={17} /> Submit Incident Report
          </button>
        </form>
      </section>
    </Layout>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-navy-900 mb-2">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none transition-colors" />
    </div>
  );
}
