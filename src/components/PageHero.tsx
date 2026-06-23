import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import heroImg from '../assets/hero-building.png';

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumb?: string;
}

export default function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  const crumbs = breadcrumb ? breadcrumb.split(' / ') : [];

  return (
    <section className="relative w-full h-[220px] sm:h-[260px] overflow-hidden bg-navy-950">
      {/* Full-bleed background image — no side gaps */}
      <img
        src={heroImg}
        alt="DFI headquarters"
        className="absolute inset-0 w-full h-full object-cover object-top"
        style={{ display: 'block' }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/65 to-navy-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
      {/* Top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-green-500 via-gold-500 to-green-600" />

      {/* Content — pinned to bottom */}
      <div className="absolute inset-0 flex flex-col justify-end">
        <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pb-8 pt-6">
          {crumbs.length > 0 && (
            <nav className="flex items-center flex-wrap gap-1 mb-3" aria-label="breadcrumb">
              {crumbs.map((c, i) => (
                <span key={i} className="flex items-center gap-1">
                  {i === 0 ? (
                    <Link to="/" className="flex items-center gap-1 text-white/50 hover:text-white/80 transition-colors">
                      <Home size={10} />
                      <span className="text-[11px] font-medium">{c}</span>
                    </Link>
                  ) : (
                    <>
                      <ChevronRight size={10} className="text-white/30" />
                      <span className={`text-[11px] font-medium ${i === crumbs.length - 1 ? 'text-white/80' : 'text-white/45'}`}>
                        {c}
                      </span>
                    </>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="font-display font-extrabold text-white text-xl sm:text-2xl lg:text-3xl leading-tight mb-2">
            {title}
          </h1>
          <div className="flex items-start gap-3">
            <span className="block w-8 h-[3px] bg-green-500 rounded-full shrink-0 mt-2" />
            <p className="text-white/60 text-[12.5px] sm:text-[13.5px] leading-relaxed max-w-2xl">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
