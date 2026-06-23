import { useState } from 'react';
import { Check, ArrowRight, ArrowLeft, Building2, FileText, Upload, PartyPopper } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const steps = [
  { label: 'Company Details', icon: Building2 },
  { label: 'Workplace Information', icon: FileText },
  { label: 'Documents', icon: Upload },
  { label: 'Review & Submit', icon: Check },
];

export default function WorkplaceRegistrationPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    companyName: '', tin: '', industry: '', region: '', address: '', employees: '', file: '',
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  if (submitted) {
    const ref = `DFI-WR-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
    return (
      <Layout>
        <PageHero breadcrumb="Home / Services / Workplace Registration" title="Workplace Registration Portal" subtitle="New workplace registration, renewal and certificate management." />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-6">
            <PartyPopper size={28} />
          </div>
          <h2 className="font-display font-extrabold text-navy-900 text-2xl mb-3">Application Submitted</h2>
          <p className="text-navy-700/75 text-[14.5px] mb-6 leading-relaxed">
            Your workplace registration application has been received and assigned reference
            number below. This submission initiates the review process &mdash; registration is
            not automatically granted and is subject to DFI inspection and approval.
          </p>
          <div className="inline-block bg-navy-950 text-white font-mono font-bold text-lg px-6 py-3 rounded-xl mb-8">{ref}</div>
          <div>
            <button onClick={() => { setSubmitted(false); setStep(0); }} className="text-green-700 font-bold text-[13.5px]">Submit another application →</button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero breadcrumb="Home / Services / Workplace Registration" title="Workplace Registration Portal" subtitle="Register a new workplace, renew an existing certificate, or track your application status." />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold transition-colors ${i < step ? 'bg-green-600 text-white' : i === step ? 'bg-navy-950 text-white' : 'bg-navy-900/[0.07] text-navy-700/50'}`}>
                  {i < step ? <Check size={18} /> : <s.icon size={17} />}
                </div>
                <span className={`text-[11px] font-semibold text-center w-20 ${i === step ? 'text-navy-900' : 'text-navy-700/50'}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className={`h-0.5 flex-1 mx-2 ${i < step ? 'bg-green-600' : 'bg-navy-900/10'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9">
          {step === 0 && (
            <div className="space-y-5">
              <Field label="Company Name" value={form.companyName} onChange={(v) => update('companyName', v)} placeholder="e.g. Accra Steelworks Ltd." />
              <Field label="Taxpayer Identification Number (TIN)" value={form.tin} onChange={(v) => update('tin', v)} placeholder="e.g. C0012345678" />
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Industry Sector" value={form.industry} onChange={(v) => update('industry', v)} placeholder="e.g. Manufacturing" />
                <Field label="Region" value={form.region} onChange={(v) => update('region', v)} placeholder="e.g. Greater Accra" />
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-5">
              <Field label="Workplace Address" value={form.address} onChange={(v) => update('address', v)} placeholder="Plot / street / locality" />
              <Field label="Number of Employees" value={form.employees} onChange={(v) => update('employees', v)} placeholder="e.g. 48" />
              <div>
                <label className="block text-[13px] font-semibold text-navy-900 mb-2">Nature of Operations</label>
                <textarea rows={3} className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" placeholder="Briefly describe activities carried out at this workplace" />
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-[13.5px] text-navy-700/70 mb-2">Upload supporting documents (business registration, site plan, safety policy).</p>
              {['Business Registration Certificate', 'Site Layout Plan', 'Workplace Safety Policy'].map((doc) => (
                <label key={doc} className="flex items-center justify-between border-2 border-dashed border-navy-900/15 rounded-xl px-5 py-4 cursor-pointer hover:border-green-600 transition-colors">
                  <span className="text-[13.5px] font-medium text-navy-800">{doc}</span>
                  <span className="flex items-center gap-2 text-green-700 text-[12.5px] font-bold"><Upload size={15} /> Upload<input type="file" className="hidden" /></span>
                </label>
              ))}
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-[13.5px] text-navy-700/70 mb-3">Please review your details before submitting.</p>
              {Object.entries({ 'Company Name': form.companyName, TIN: form.tin, Industry: form.industry, Region: form.region, Address: form.address, Employees: form.employees }).map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-navy-900/[0.06] py-2.5 text-[13.5px]">
                  <span className="text-navy-700/60 font-medium">{k}</span>
                  <span className="font-semibold text-navy-900">{v || '—'}</span>
                </div>
              ))}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 text-[12.5px] mt-4">
                Submission initiates an application only. Registration is subject to DFI review, inspection and approval.
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-9">
            <button onClick={back} disabled={step === 0} className="flex items-center gap-2 text-navy-700 font-bold text-[13.5px] disabled:opacity-30">
              <ArrowLeft size={15} /> Back
            </button>
            {step < steps.length - 1 ? (
              <button onClick={next} className="flex items-center gap-2 bg-navy-950 hover:bg-navy-900 text-white font-bold text-[13.5px] px-7 py-3 rounded-full transition-colors">
                Continue <ArrowRight size={15} />
              </button>
            ) : (
              <button onClick={() => setSubmitted(true)} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-[13.5px] px-7 py-3 rounded-full transition-colors">
                Submit Application <Check size={15} />
              </button>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-navy-900 mb-2">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none transition-colors" />
    </div>
  );
}
