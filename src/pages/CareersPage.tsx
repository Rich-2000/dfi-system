import { useState } from 'react';
import { Briefcase, MapPin, Clock, Upload, ArrowRight, Check } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const vacancies = [
  { title: 'Field Inspector – Operations & Field Inspectorate', type: 'Full-Time', location: 'Greater Accra', deadline: 'Jul 10, 2026' },
  { title: 'Occupational Health Officer', type: 'Full-Time', location: 'Ashanti', deadline: 'Jul 15, 2026' },
  { title: 'Legal Officer – Enforcement & Prosecution', type: 'Full-Time', location: 'Greater Accra', deadline: 'Jul 20, 2026' },
  { title: 'IT Systems Intern – NWCSMS Platform', type: 'Internship', location: 'Greater Accra', deadline: 'Jul 5, 2026' },
  { title: 'National Service Personnel – Records Unit', type: 'National Service', location: 'Western Region', deadline: 'Jun 30, 2026' },
];

export default function CareersPage() {
  const [selected, setSelected] = useState<typeof vacancies[0] | null>(null);
  const [applied, setApplied] = useState(false);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Careers Portal" title="Careers at DFI" subtitle="Vacancies, internships, national service opportunities and recruitment announcements." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="space-y-4">
          {vacancies.map((v) => (
            <div key={v.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-card-hover transition-shadow">
              <div>
                <h3 className="font-display font-bold text-navy-900 text-[15px] mb-2">{v.title}</h3>
                <div className="flex items-center gap-4 text-[12.5px] text-navy-700/60 flex-wrap">
                  <span className="flex items-center gap-1.5"><Briefcase size={13} /> {v.type}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={13} /> {v.location}</span>
                  <span className="flex items-center gap-1.5"><Clock size={13} /> Apply by {v.deadline}</span>
                </div>
              </div>
              <button onClick={() => { setSelected(v); setApplied(false); }} className="flex items-center gap-2 bg-navy-950 hover:bg-green-600 text-white font-bold text-[13px] px-6 py-3 rounded-full transition-colors shrink-0">
                Apply Now <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-md w-full p-8">
            {applied ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-5"><Check size={24} /></div>
                <h3 className="font-display font-bold text-navy-900 text-lg mb-2">Application Submitted</h3>
                <p className="text-navy-700/70 text-[13.5px] mb-6">Your application for <strong>{selected.title}</strong> has been received. Track its status from your applicant dashboard.</p>
                <button onClick={() => setSelected(null)} className="bg-navy-950 text-white font-bold text-[13px] px-6 py-3 rounded-full">Done</button>
              </div>
            ) : (
              <>
                <h3 className="font-display font-bold text-navy-900 text-lg mb-1">{selected.title}</h3>
                <p className="text-navy-700/55 text-[12.5px] mb-6">{selected.type} &middot; {selected.location}</p>
                <div className="space-y-4 mb-6">
                  <input placeholder="Full Name" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <input placeholder="Email Address" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <label className="flex items-center justify-between border-2 border-dashed border-navy-900/15 rounded-xl px-5 py-4 cursor-pointer hover:border-green-600 transition-colors">
                    <span className="text-[13.5px] font-medium text-navy-800">Upload CV</span>
                    <span className="flex items-center gap-2 text-green-700 text-[12.5px] font-bold"><Upload size={15} />Upload<input type="file" className="hidden" /></span>
                  </label>
                </div>
                <button onClick={() => setApplied(true)} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-[14px] py-3.5 rounded-xl transition-colors">Submit Application</button>
              </>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}
