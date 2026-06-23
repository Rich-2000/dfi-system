import { useState } from 'react';
import { FileText, Download, Search, Filter } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import { downloadPdf } from '../utils/downloadPdf';

const publications = [
  { title: 'Annual Statistical Digest 2025', type: 'Statistical Report', year: '2026', industry: 'All Sectors', region: 'National' },
  { title: 'Manufacturing Sector OSH Compliance Study', type: 'Sector Study', year: '2025', industry: 'Manufacturing', region: 'Greater Accra' },
  { title: 'Policy Paper: Confined Space Regulation Reform', type: 'Policy Paper', year: '2025', industry: 'Construction', region: 'National' },
  { title: 'Workplace Accident Trends 2020–2025', type: 'Research Report', year: '2025', industry: 'All Sectors', region: 'National' },
  { title: 'Mining Sector Hygiene Monitoring Technical Bulletin', type: 'Technical Publication', year: '2024', industry: 'Mining', region: 'Ashanti' },
  { title: 'DFI Annual Report 2024', type: 'Annual Report', year: '2025', industry: 'All Sectors', region: 'National' },
];

const years = ['All Years', '2026', '2025', '2024'];
const industries = ['All Industries', 'Manufacturing', 'Construction', 'Mining', 'All Sectors'];

export default function PublicationsPage() {
  const [year, setYear] = useState('All Years');
  const [industry, setIndustry] = useState('All Industries');
  const [query, setQuery] = useState('');
  const [downloading, setDownloading] = useState<string | null>(null);

  const filtered = publications.filter((p) =>
    (year === 'All Years' || p.year === year) &&
    (industry === 'All Industries' || p.industry === industry) &&
    (p.title.toLowerCase().includes(query.toLowerCase()))
  );

  const handleDownload = (p: typeof publications[0]) => {
    setDownloading(p.title);
    downloadPdf({
      filename: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.pdf',
      title: p.title,
      subtitle: p.type,
      meta: `${p.industry} \xB7 ${p.region} \xB7 ${p.year}`,
    });
    setTimeout(() => setDownloading(null), 2500);
  };

  return (
    <Layout>
      <PageHero breadcrumb="Home / Research & Publications" title="Research & Publications" subtitle="Research reports, statistical reports, annual reports, sector studies and policy papers." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="bg-white border border-navy-900/[0.07] rounded-2xl p-5 sm:p-6 mb-9 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[220px] bg-slate-50 rounded-xl px-4 py-2.5">
            <Search size={16} className="text-navy-700/50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search publications…" className="bg-transparent outline-none text-[13.5px] w-full" />
          </div>
          <select value={year} onChange={(e) => setYear(e.target.value)} className="bg-slate-50 rounded-xl px-4 py-2.5 text-[13.5px] font-medium outline-none">
            {years.map((y) => <option key={y}>{y}</option>)}
          </select>
          <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="bg-slate-50 rounded-xl px-4 py-2.5 text-[13.5px] font-medium outline-none">
            {industries.map((i) => <option key={i}>{i}</option>)}
          </select>
          <span className="flex items-center gap-1.5 text-navy-700/50 text-[12.5px] font-semibold ml-auto"><Filter size={14} /> {filtered.length} results</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((p) => (
            <div key={p.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-6 flex items-start gap-4 hover:shadow-card-hover transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-navy-950/[0.06] text-navy-700 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-bold uppercase text-green-700 bg-green-600/10 px-2.5 py-0.5 rounded-full">{p.type}</span>
                <h3 className="font-display font-bold text-navy-900 text-[14.5px] mt-2 mb-1.5 leading-snug">{p.title}</h3>
                <p className="text-navy-700/55 text-[12px] mb-3">{p.industry} &middot; {p.region} &middot; {p.year}</p>
                <button
                  onClick={() => handleDownload(p)}
                  disabled={downloading === p.title}
                  className="flex items-center gap-1.5 text-green-700 hover:text-green-600 font-bold text-[12.5px] disabled:opacity-60 disabled:cursor-wait transition-colors"
                >
                  <Download size={14} className={downloading === p.title ? 'animate-bounce' : ''} />
                  {downloading === p.title ? 'Preparing PDF…' : 'Download PDF'}
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-navy-700/60 text-[14px] col-span-2 text-center py-10">No publications match your filters.</p>
          )}
        </div>
      </section>
    </Layout>
  );
}
