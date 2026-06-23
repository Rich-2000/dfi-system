import { useState } from 'react';
import { MessageCircleMore, EyeOff, Search, Check } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const categories = ['Unsafe Workplace', 'Dangerous Machinery', 'Chemical Exposure', 'Occupational Health Issues', 'Child Labour Concerns', 'General Complaints'];

export default function ComplaintsPage() {
  const [mode, setMode] = useState<'new' | 'track'>('new');
  const [anonymous, setAnonymous] = useState(false);
  const [category, setCategory] = useState(categories[0]);
  const [submitted, setSubmitted] = useState(false);
  const [trackId, setTrackId] = useState('');
  const [trackResult, setTrackResult] = useState<string | null>(null);

  if (submitted) {
    const ref = `DFI-CPL-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
    return (
      <Layout>
        <PageHero breadcrumb="Home / Public Complaints Portal" title="Public Complaints Portal" subtitle="Submit a workplace safety complaint, anonymously if you choose." />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-6"><Check size={28} /></div>
          <h2 className="font-display font-extrabold text-navy-900 text-2xl mb-3">Complaint Received</h2>
          <p className="text-navy-700/75 text-[14.5px] mb-6">Keep this reference number to track the status of your complaint.</p>
          <div className="inline-block bg-navy-950 text-white font-mono font-bold text-lg px-6 py-3 rounded-xl mb-8">{ref}</div>
          <div><button onClick={() => setSubmitted(false)} className="text-green-700 font-bold text-[13.5px]">Submit another complaint →</button></div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero breadcrumb="Home / Public Complaints Portal" title="Public Complaints Portal" subtitle="Submit a workplace safety complaint, anonymously if you choose, and track its progress." />

      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="flex gap-2 bg-slate-100 rounded-full p-1.5 mb-9 w-fit mx-auto">
          {(['new', 'track'] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={`px-6 py-2.5 rounded-full text-[13px] font-bold transition-colors ${mode === m ? 'bg-navy-950 text-white' : 'text-navy-700/60'}`}>
              {m === 'new' ? 'Lodge a Complaint' : 'Track a Complaint'}
            </button>
          ))}
        </div>

        {mode === 'new' ? (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9 space-y-7">
            <div className="flex items-center justify-between bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <EyeOff size={18} className="text-navy-700" />
                <div>
                  <p className="font-semibold text-navy-900 text-[13.5px]">Submit Anonymously</p>
                  <p className="text-navy-700/55 text-[12px]">Your identity will not be recorded</p>
                </div>
              </div>
              <button type="button" onClick={() => setAnonymous(!anonymous)} className={`w-12 h-7 rounded-full relative transition-colors ${anonymous ? 'bg-green-600' : 'bg-navy-900/15'}`}>
                <span className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${anonymous ? 'translate-x-5' : ''}`} />
              </button>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-navy-900 mb-3">Complaint Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {categories.map((c) => (
                  <button type="button" key={c} onClick={() => setCategory(c)} className={`text-[12px] font-bold rounded-lg py-3 px-2 border-2 transition-colors ${category === c ? 'border-green-600 bg-green-600/5 text-green-700' : 'border-navy-900/10 text-navy-700/65'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {!anonymous && (
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] font-semibold text-navy-900 mb-2">Full Name</label>
                  <input className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-navy-900 mb-2">Phone or Email</label>
                  <input className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" placeholder="Contact details" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[13px] font-semibold text-navy-900 mb-2">Workplace / Location of Concern</label>
              <input className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" placeholder="Company name or location" />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-navy-900 mb-2">Details of Complaint</label>
              <textarea rows={4} className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" placeholder="Describe the concern in detail" />
            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-[14.5px] px-7 py-4 rounded-xl transition-colors">
              <MessageCircleMore size={17} /> Submit Complaint
            </button>
          </form>
        ) : (
          <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9">
            <label className="block text-[13px] font-semibold text-navy-900 mb-2">Complaint Reference Number</label>
            <div className="flex gap-3">
              <input value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="e.g. DFI-CPL-2026-00231" className="flex-1 rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
              <button onClick={() => setTrackResult(trackId ? 'Under Review by Legal, Enforcement & Prosecution Directorate' : null)} className="flex items-center gap-2 bg-navy-950 text-white font-bold text-[13.5px] px-6 py-3 rounded-xl">
                <Search size={15} /> Track
              </button>
            </div>
            {trackResult && (
              <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                <p className="font-bold text-amber-800 text-[13.5px] mb-1">Status: {trackResult}</p>
                <p className="text-amber-700/80 text-[12.5px]">Last updated 2 days ago. You will be notified of any status changes.</p>
              </div>
            )}
          </div>
        )}
      </section>
    </Layout>
  );
}
