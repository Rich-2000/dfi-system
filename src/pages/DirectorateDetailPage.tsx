import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import { directorates } from '../data/directorates';
import { directorateIcons } from '../data/icons';

export default function DirectorateDetailPage() {
  const { slug } = useParams();
  const d = directorates.find((x) => x.slug === slug);
  if (!d) return <Navigate to="/directorates" replace />;
  const Icon = directorateIcons[d.icon];

  return (
    <Layout>
      <PageHero breadcrumb={`Home / Directorates / ${d.shortName}`} title={d.shortName} subtitle={d.summary} />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${d.accent}14`, color: d.accent }}>
              <Icon size={26} />
            </div>
            <div>
              <h2 className="font-display font-bold text-navy-900 text-xl mb-2">Mandate</h2>
              <p className="text-navy-700/85 leading-relaxed text-[15px]">{d.mandate}</p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-navy-900 text-xl mb-4">Core Functions</h2>
            <ul className="space-y-3">
              {d.functions.map((f) => (
                <li key={f} className="flex items-start gap-3 text-navy-700/85 text-[14.5px]">
                  <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {d.faqs.length > 0 && (
            <div>
              <h2 className="font-display font-bold text-navy-900 text-xl mb-4">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {d.faqs.map((f) => (
                  <details key={f.q} className="group bg-white border border-navy-900/[0.07] rounded-xl px-5 py-4">
                    <summary className="font-semibold text-navy-900 text-[14px] cursor-pointer flex items-center justify-between">
                      {f.q}
                      <span className="text-green-600 group-open:rotate-45 transition-transform text-lg">+</span>
                    </summary>
                    <p className="mt-3 text-navy-700/80 text-[13.5px] leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="bg-navy-950 rounded-2xl p-6 text-white">
            <h3 className="font-display font-bold mb-4">Directorate Leadership</h3>
            {d.leadership.map((l) => (
              <div key={l.name} className="flex items-center gap-3 mb-1">
                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center font-bold">{l.title[0]}</div>
                <div>
                  <p className="font-semibold text-[13.5px]">{l.name}</p>
                  <p className="text-white/60 text-[12px]">{l.title}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-navy-900/[0.07] rounded-2xl p-6">
            <h3 className="font-display font-bold text-navy-900 mb-4">Related Services</h3>
            <div className="space-y-2.5">
              {d.services.map((s) => (
                <Link key={s} to="/services" className="flex items-center justify-between text-[13.5px] font-semibold text-navy-800 hover:text-green-700 group">
                  {s}
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
          <Link to="/directorates" className="block text-center text-[13px] font-bold text-navy-700 hover:text-green-700">
            ← Back to all Directorates
          </Link>
        </aside>
      </section>
    </Layout>
  );
}
