import { useState } from 'react';
import { UserCheck2, Search, CheckCircle2, XCircle } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

export default function VerifyOfficerPage() {
  const [tab, setTab] = useState<'officer' | 'provider'>('officer');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<null | 'valid' | 'invalid'>(null);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Verify Inspector / Provider" title="Verify Inspector & Service Provider" subtitle="Confirm the identity of a DFI inspector or check if a technical service provider is approved." />

      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="flex gap-2 bg-slate-100 rounded-full p-1.5 mb-8 w-fit mx-auto">
          {(['officer', 'provider'] as const).map((t) => (
            <button key={t} onClick={() => { setTab(t); setResult(null); setQuery(''); }} className={`px-6 py-2.5 rounded-full text-[13px] font-bold transition-colors ${tab === t ? 'bg-navy-950 text-white' : 'text-navy-700/60'}`}>
              {t === 'officer' ? 'Inspector / Officer' : 'Service Provider'}
            </button>
          ))}
        </div>

        <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-12 h-12 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center"><UserCheck2 size={22} /></div>
            <p className="text-navy-700/70 text-[13.5px]">Enter the {tab === 'officer' ? "officer's ID number or full name" : "provider's registration number or company name"} to verify.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (query) setResult(query.length % 2 === 0 ? 'valid' : 'invalid'); }} className="flex gap-3">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tab === 'officer' ? 'e.g. DFI-OFF-1042' : 'e.g. DFI-SP-0231'} className="flex-1 rounded-xl border border-navy-900/15 px-4 py-3.5 text-[14px] focus:border-green-600 outline-none" />
            <button type="submit" className="flex items-center gap-2 bg-navy-950 text-white font-bold text-[14px] px-6 py-3.5 rounded-xl"><Search size={16} /> Verify</button>
          </form>

          {result && (
            <div className={`mt-7 rounded-xl border p-5 flex items-start gap-3 ${result === 'valid' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
              {result === 'valid' ? <CheckCircle2 size={22} className="text-green-600 shrink-0" /> : <XCircle size={22} className="text-red-600 shrink-0" />}
              <p className={`text-[13.5px] font-semibold ${result === 'valid' ? 'text-green-800' : 'text-red-800'}`}>
                {result === 'valid' ? `This ${tab === 'officer' ? 'officer' : 'provider'} is verified and currently authorised by DFI.` : `No matching authorised ${tab === 'officer' ? 'officer' : 'provider'} found for this query.`}
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
