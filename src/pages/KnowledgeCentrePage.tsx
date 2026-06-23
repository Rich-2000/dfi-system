import { useState } from 'react';
import { BookOpen, Search, FileText, Download } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const resources = [
  { title: 'Code of Practice: Lifting Equipment Safety', category: 'Codes of Practice', hazard: 'Mechanical', industry: 'Manufacturing' },
  { title: 'Guideline: Confined Space Entry Procedures', category: 'Safety Guidelines', hazard: 'Confined Space', industry: 'Construction' },
  { title: 'Technical Bulletin: Noise Exposure Limits', category: 'Technical Bulletins', hazard: 'Noise', industry: 'Manufacturing' },
  { title: 'Toolkit: Chemical Hazard Communication', category: 'Toolkits', hazard: 'Chemical', industry: 'All Sectors' },
  { title: 'Poster: Personal Protective Equipment Guide', category: 'Posters', hazard: 'General', industry: 'All Sectors' },
  { title: 'Industry Standard: Pressure Vessel Inspection', category: 'Industry Standards', hazard: 'Mechanical', industry: 'Oil & Gas' },
];

const categories = ['All', 'Codes of Practice', 'Safety Guidelines', 'Technical Bulletins', 'Toolkits', 'Posters', 'Industry Standards'];

export default function KnowledgeCentrePage() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = resources.filter((r) => (cat === 'All' || r.category === cat) && r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <Layout>
      <PageHero breadcrumb="Home / OSH Knowledge Centre" title="OSH Knowledge Centre" subtitle="Safety guidelines, codes of practice, technical bulletins, toolkits and training materials." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex items-center gap-2 bg-white border border-navy-900/[0.08] rounded-xl px-4 py-3 mb-8 max-w-lg">
          <Search size={17} className="text-navy-700/50" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guidelines, bulletins, toolkits…" className="outline-none text-[14px] w-full" />
        </div>

        <div className="flex flex-wrap gap-2.5 mb-9">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-[12.5px] font-bold transition-colors ${cat === c ? 'bg-green-600 text-white' : 'bg-slate-100 text-navy-700/65'}`}>{c}</button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r) => (
            <div key={r.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-6 hover:shadow-card-hover transition-shadow">
              <div className="w-11 h-11 rounded-xl bg-green-600/10 text-green-700 flex items-center justify-center mb-4">
                <FileText size={20} />
              </div>
              <span className="text-[10.5px] font-bold uppercase text-navy-700/50">{r.category}</span>
              <h3 className="font-display font-bold text-navy-900 text-[14.5px] mt-1.5 mb-3 leading-snug">{r.title}</h3>
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="text-[11px] bg-slate-100 text-navy-700/70 px-2.5 py-1 rounded-full">{r.hazard}</span>
                <span className="text-[11px] bg-slate-100 text-navy-700/70 px-2.5 py-1 rounded-full">{r.industry}</span>
              </div>
              <button className="flex items-center gap-1.5 text-green-700 font-bold text-[12.5px]"><Download size={14} /> Download</button>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BookOpen size={32} className="mx-auto text-navy-700/30 mb-3" />
            <p className="text-navy-700/60 text-[14px]">No resources match your search.</p>
          </div>
        )}
      </section>
    </Layout>
  );
}
