import { Link } from 'react-router-dom';
import { Building2, Settings2, SearchCheck, AlertTriangle, MessageCircleMore, BadgeCheck, ArrowRight } from 'lucide-react';
import { quickAccessLinks } from '../data/nav';

const iconMap: Record<string, typeof Building2> = {
  building: Building2,
  settings: Settings2,
  'search-check': SearchCheck,
  'alert-triangle': AlertTriangle,
  'message-circle': MessageCircleMore,
  'badge-check': BadgeCheck,
};

export default function QuickLinks() {
  return (
    <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
      <div className="bg-white border border-navy-900/[0.06] rounded-2xl px-4 sm:px-6 py-3.5 flex items-center gap-2">
        {/* Label — desktop only */}
        <p className="text-[10.5px] font-bold text-navy-700/40 uppercase tracking-widest shrink-0 hidden lg:block">Quick Links</p>
        <span className="w-px h-4 bg-navy-900/[0.08] shrink-0 hidden lg:block" />

        {/* Scrollable links — takes all remaining space, never covers the button */}
        <div className="flex items-center gap-0.5 flex-1 overflow-x-auto scrollbar-thin min-w-0">
          {quickAccessLinks.map((q) => {
            const Icon = iconMap[q.icon];
            return (
              <Link
                key={q.label}
                to={q.href}
                className="group flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg hover:bg-navy-950/[0.04] transition-colors shrink-0 whitespace-nowrap"
              >
                <div className="w-6 h-6 rounded-md bg-navy-950/[0.05] flex items-center justify-center text-navy-700 group-hover:text-green-600 transition-colors shrink-0">
                  <Icon size={13} />
                </div>
                <span className="text-[11.5px] font-semibold text-navy-800 group-hover:text-green-700 transition-colors">
                  {q.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Divider + button — always anchored at the far end, never scrolls away */}
        <span className="w-px h-5 bg-navy-900/[0.08] shrink-0 mx-1" />
        <Link
          to="/services"
          className="flex items-center gap-1.5 bg-navy-950 hover:bg-navy-900 text-white font-bold text-[11.5px] px-4 py-2 rounded-full transition-colors shrink-0"
        >
          All Services <ArrowRight size={12} />
        </Link>
      </div>
    </section>
  );
}