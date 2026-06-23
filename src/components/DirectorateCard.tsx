import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Directorate } from '../data/directorates';
import { directorateIcons } from '../data/icons';

export default function DirectorateCard({ d }: { d: Directorate }) {
  const Icon = directorateIcons[d.icon];
  return (
    <div className="group bg-white rounded-2xl border border-navy-900/[0.06] shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mb-5 transition-transform group-hover:scale-105"
        style={{ backgroundColor: `${d.accent}14`, color: d.accent }}
      >
        <Icon size={26} strokeWidth={2} />
      </div>
      <h3 className="font-display font-bold text-navy-900 text-[16px] leading-snug mb-2.5">{d.shortName} Directorate</h3>
      <p className="text-navy-700/80 text-[13.5px] leading-relaxed mb-5 flex-1">{d.summary}</p>
      <Link
        to={`/directorates/${d.slug}`}
        className="inline-flex items-center gap-2 self-start text-[13px] font-bold rounded-full px-4 py-2 border-2 transition-colors"
        style={{ borderColor: d.accent, color: d.accent }}
      >
        View More
        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}
