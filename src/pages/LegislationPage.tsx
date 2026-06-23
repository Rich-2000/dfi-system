import { useState } from 'react';
import { Scale, Download, ExternalLink, FileText } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import { downloadPdf } from '../utils/downloadPdf';

const docs = [
  { title: 'Factories, Offices and Shops Act, 1970 (Act 328)', type: 'Primary Legislation' },
  { title: 'Labour Act, 2003 (Act 651)', type: 'Labour Law' },
  { title: 'Factories (Lifting Appliances) Regulations', type: 'Regulation' },
  { title: 'Workplace Registration Guidelines', type: 'Guideline' },
  { title: 'Industrial Hygiene Standards Manual', type: 'Standard' },
  { title: 'Legal Notice LI 2345 — Amendment to Act 328', type: 'Legal Notice' },
];

export default function LegislationPage() {
  const [downloading, setDownloading] = useState<string | null>(null);

  const handleDownload = (d: typeof docs[0]) => {
    setDownloading(d.title);
    downloadPdf({
      filename: d.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.pdf',
      title: d.title,
      subtitle: d.type,
      body: `This is an official document issued under the authority of the Department of Factories Inspectorate (DFI), Republic of Ghana. The document "${d.title}" forms part of Ghana's occupational health and safety legislative framework.\n\nFor the authoritative and complete text of this legislation or regulation, please refer to the Ghana Legal Information Institute at lawsghana.com or contact the DFI Legal Unit at legal@dfi.gov.gh.`,
    });
    setTimeout(() => setDownloading(null), 2500);
  };

  return (
    <Layout>
      <PageHero breadcrumb="Home / Legislation & Regulations" title="Legislation & Regulations" subtitle="Factories, Offices and Shops Act, labour laws, regulations, guidelines, standards and legal notices." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {docs.map((d) => (
            <div key={d.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-5 flex items-center gap-4 hover:shadow-card-hover transition-shadow">
              <div className="w-11 h-11 rounded-xl bg-navy-950/[0.06] text-navy-700 flex items-center justify-center shrink-0"><Scale size={19} /></div>
              <div className="flex-1">
                <span className="text-[10.5px] font-bold uppercase text-green-700">{d.type}</span>
                <p className="font-semibold text-navy-900 text-[14px] mt-0.5">{d.title}</p>
              </div>
              <button
                onClick={() => handleDownload(d)}
                disabled={downloading === d.title}
                className="flex items-center gap-1.5 text-green-700 hover:text-green-600 font-bold text-[12.5px] shrink-0 disabled:opacity-60 disabled:cursor-wait transition-colors"
              >
                <Download size={14} className={downloading === d.title ? 'animate-bounce' : ''} />
                {downloading === d.title ? 'PDF…' : 'PDF'}
              </button>
            </div>
          ))}
        </div>
        <aside className="space-y-5">
          <div className="bg-navy-950 text-white rounded-2xl p-7">
            <FileText size={24} className="text-gold-500 mb-4" />
            <h3 className="font-display font-bold mb-2">Searchable Legal Database</h3>
            <p className="text-white/70 text-[13px] leading-relaxed mb-5">Search the full text of Ghanaian laws and regulations on our partner legal database.</p>
            <a href="https://lawsghana.com/" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-[13px] py-3 rounded-xl transition-colors">
              Open LawsGhana.com <ExternalLink size={14} />
            </a>
          </div>
        </aside>
      </section>
    </Layout>
  );
}
