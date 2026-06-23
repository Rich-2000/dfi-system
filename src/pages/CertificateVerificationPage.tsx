import { useState } from 'react';
import { BadgeCheck, QrCode, Building, Hash, Search, CheckCircle2, XCircle } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

type Method = 'number' | 'qr' | 'company';
type Result = { status: 'valid' | 'invalid'; company?: string; type?: string; issued?: string; expiry?: string } | null;

const methods: { id: Method; label: string; icon: typeof Hash }[] = [
  { id: 'number', label: 'Certificate Number', icon: Hash },
  { id: 'qr', label: 'QR Code Scan', icon: QrCode },
  { id: 'company', label: 'Company Name', icon: Building },
];

export default function CertificateVerificationPage() {
  const [method, setMethod] = useState<Method>('number');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<Result>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const isValid = query.trim().toUpperCase().startsWith('DFI') || method === 'company';
      setResult(
        isValid
          ? { status: 'valid', company: method === 'company' ? query : 'Accra Steelworks Ltd.', type: 'Workplace Registration Certificate', issued: '14 Jan 2026', expiry: '13 Jan 2027' }
          : { status: 'invalid' }
      );
      setLoading(false);
    }, 900);
  };

  return (
    <Layout>
      <PageHero
        breadcrumb="Home / Services / Certificate Verification"
        title="Certificate Verification System"
        subtitle="Verify the authenticity and validity of DFI-issued compliance and training certificates in seconds."
      />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-12 h-12 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center">
              <BadgeCheck size={22} />
            </div>
            <div>
              <h2 className="font-display font-bold text-navy-900 text-lg">Search Method</h2>
              <p className="text-navy-700/60 text-[13px]">Choose how you would like to verify a certificate</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-7">
            {methods.map((m) => (
              <button
                key={m.id}
                onClick={() => { setMethod(m.id); setResult(null); setQuery(''); }}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 py-4 transition-colors ${method === m.id ? 'border-green-600 bg-green-600/5 text-green-700' : 'border-navy-900/10 text-navy-700/70 hover:border-navy-900/20'}`}
              >
                <m.icon size={20} />
                <span className="text-[12px] font-semibold text-center">{m.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={method === 'number' ? 'e.g. DFI-WR-2026-00231' : method === 'company' ? 'e.g. Accra Steelworks Ltd.' : 'Scan or paste QR code data'}
              className="flex-1 rounded-xl border border-navy-900/15 px-4 py-3.5 text-[14px] focus:border-green-600 outline-none transition-colors"
            />
            <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-900 disabled:opacity-60 text-white font-bold text-[14px] px-7 py-3.5 rounded-xl transition-colors">
              {loading ? 'Verifying…' : <><Search size={16} /> Verify</>}
            </button>
          </form>

          {result && (
            <div className={`mt-7 rounded-xl border p-5 flex items-start gap-4 ${result.status === 'valid' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
              {result.status === 'valid' ? <CheckCircle2 size={24} className="text-green-600 shrink-0" /> : <XCircle size={24} className="text-red-600 shrink-0" />}
              {result.status === 'valid' ? (
                <div>
                  <p className="font-bold text-green-800 text-[14.5px] mb-2">Certificate is valid and active</p>
                  <dl className="grid grid-cols-2 gap-y-1.5 text-[13px] text-green-900/80">
                    <dt className="font-semibold">Company:</dt><dd>{result.company}</dd>
                    <dt className="font-semibold">Type:</dt><dd>{result.type}</dd>
                    <dt className="font-semibold">Issued:</dt><dd>{result.issued}</dd>
                    <dt className="font-semibold">Expiry:</dt><dd>{result.expiry}</dd>
                  </dl>
                </div>
              ) : (
                <div>
                  <p className="font-bold text-red-800 text-[14.5px] mb-1">No matching certificate found</p>
                  <p className="text-red-700/75 text-[13px]">Please check the details and try again, or contact DFI support for assistance.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
