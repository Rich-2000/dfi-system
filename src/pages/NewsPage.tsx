import { useState } from 'react';
import { Newspaper, Image as ImageIcon, Video, Megaphone, ArrowRight } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import heroImg from '../assets/hero-building.png';

const tabs = [
  { id: 'news', label: 'News Articles', icon: Newspaper },
  { id: 'press', label: 'Press Releases', icon: Megaphone },
  { id: 'photo', label: 'Photo Gallery', icon: ImageIcon },
  { id: 'video', label: 'Video Gallery', icon: Video },
];

const articles = [
  { tag: 'Announcement', date: 'June 18, 2026', title: 'DFI Launches Updated Workplace Registration Portal', excerpt: 'A streamlined digital registration process now allows employers to apply, pay and track applications online.' },
  { tag: 'Safety Alert', date: 'June 12, 2026', title: 'High-Risk Advisory: Confined Space Entry in Manufacturing', excerpt: 'DFI issues updated guidance following a rise in confined-space related incidents nationwide.' },
  { tag: 'Press Release', date: 'June 3, 2026', title: 'DFI and Ghana Employers\u2019 Association Sign MOU on OSH Training', excerpt: 'The partnership will expand access to certified occupational safety training for SMEs.' },
  { tag: 'Event Coverage', date: 'May 28, 2026', title: 'World Day for Safety and Health at Work 2026 Commemoration', excerpt: 'DFI marked the international observance with a national symposium in Accra.' },
];

export default function NewsPage() {
  const [tab, setTab] = useState('news');
  return (
    <Layout>
      <PageHero breadcrumb="Home / News & Media Centre" title="News & Media Centre" subtitle="News articles, press releases, safety alerts, photo and video galleries." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex flex-wrap gap-3 mb-10">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-bold transition-colors ${tab === t.id ? 'bg-navy-950 text-white' : 'bg-slate-100 text-navy-700/70'}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        {(tab === 'news' || tab === 'press') && (
          <div className="grid sm:grid-cols-2 gap-5">
            {articles.map((n) => (
              <div key={n.title} className="bg-white rounded-2xl border border-navy-900/[0.06] p-6 hover:shadow-card-hover transition-shadow group cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wide bg-green-600/10 text-green-700 px-3 py-1 rounded-full">{n.tag}</span>
                  <span className="text-navy-700/50 text-[12.5px]">{n.date}</span>
                </div>
                <h3 className="font-display font-bold text-navy-900 text-[15.5px] mb-2 group-hover:text-green-700 transition-colors">{n.title}</h3>
                <p className="text-navy-700/75 text-[13.5px] leading-relaxed mb-3">{n.excerpt}</p>
                <span className="flex items-center gap-1.5 text-green-700 font-bold text-[12.5px]">Read More <ArrowRight size={13} /></span>
              </div>
            ))}
          </div>
        )}

        {tab === 'photo' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden">
                <img src={heroImg} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        )}

        {tab === 'video' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-navy-950 relative aspect-video group cursor-pointer">
                <img src={heroImg} alt="" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Video size={22} className="text-navy-900" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
