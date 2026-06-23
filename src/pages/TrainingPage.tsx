import { useState, useEffect, useRef } from 'react';
import {
  CalendarDays, MonitorPlay, Users, Award, PlayCircle, FileCheck2, Check, ArrowRight,
  ChevronLeft, ChevronRight, MapPin, Monitor, X, CalendarRange,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const courses = [
  { id: 1, title: 'Statutory Examination & Plant Safety Workshop', mode: 'In-Person', location: 'Accra', date: 'Jul 02, 2026', price: 'GHS 450', level: 'Intermediate', modules: 6 },
  { id: 2, title: 'Occupational Health Fundamentals', mode: 'Virtual', location: 'Self-Paced E-Learning', date: 'Open enrolment', price: 'GHS 250', level: 'Beginner', modules: 8 },
  { id: 3, title: 'Industrial Hygiene Monitoring Certification', mode: 'In-Person', location: 'Kumasi', date: 'Aug 05, 2026', price: 'GHS 600', level: 'Advanced', modules: 10 },
  { id: 4, title: 'Workplace Risk Assessment Essentials', mode: 'Virtual', location: 'Live Webinar', date: 'Jul 21, 2026', price: 'GHS 180', level: 'Beginner', modules: 5 },
  { id: 5, title: 'Confined Space Entry & Permit-to-Work', mode: 'In-Person', location: 'Takoradi', date: 'Aug 14, 2026', price: 'GHS 500', level: 'Intermediate', modules: 7 },
  { id: 6, title: 'OSH Management Systems (ISO 45001 Aligned)', mode: 'Virtual', location: 'Self-Paced E-Learning', date: 'Open enrolment', price: 'GHS 700', level: 'Advanced', modules: 12 },
];

// Calendar events
const calendarEvents: Record<string, { title: string; mode: 'in-person' | 'virtual'; location: string }[]> = {
  '2026-07-03': [{ title: 'Statutory Examination & Plant Safety Workshop', mode: 'in-person', location: 'Accra' }],
  '2026-07-16': [{ title: 'Occupational Health Fundamentals (E-Learning)', mode: 'virtual', location: 'Online' }],
  '2026-07-22': [{ title: 'OSH for SMEs — Introductory Course', mode: 'in-person', location: 'Tema' }],
  '2026-08-07': [{ title: 'Industrial Hygiene Monitoring Certification', mode: 'in-person', location: 'Kumasi' }],
  '2026-08-14': [{ title: 'Construction Site Safety Inspection Course', mode: 'virtual', location: 'Online' }],
  '2026-08-21': [{ title: 'Construction Site Safety & Scaffolding Standards', mode: 'in-person', location: 'Takoradi' }],
  '2026-08-28': [{ title: 'First Aid & Emergency Response Certification', mode: 'in-person', location: 'Accra' }],
};

function CalendarDropdown({ onClose }: { onClose: () => void }) {
  const today = new Date(2026, 5, 23);
  const [viewDate, setViewDate] = useState(new Date(2026, 6, 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleString('default', { month: 'long' });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prev = () => setViewDate(new Date(year, month - 1, 1));
  const next = () => setViewDate(new Date(year, month + 1, 1));

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const upcoming = Object.entries(calendarEvents)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, 4);

  return (
    <div className="absolute right-0 top-full mt-2 w-[340px] bg-white rounded-2xl border border-navy-900/[0.09] shadow-card-hover z-50 overflow-hidden animate-in">
      {/* Header */}
      <div className="bg-navy-950 px-5 py-3.5 flex items-center justify-between">
        <div>
          <p className="text-gold-500 text-[10px] font-bold tracking-[0.18em] uppercase">Training Schedule</p>
          <p className="font-display font-bold text-white text-[14px]">{monthName} {year}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={prev} className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
            <ChevronLeft size={14} />
          </button>
          <button onClick={next} className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
            <ChevronRight size={14} />
          </button>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors ml-1">
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="p-4">
        {/* Day labels */}
        <div className="grid grid-cols-7 mb-1">
          {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
            <div key={d} className="text-center text-[10px] font-bold text-navy-700/40 py-1">{d}</div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-y-0.5">
          {cells.map((day, i) => {
            if (!day) return <div key={`empty-${i}`} />;
            const dateKey = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
            const events = calendarEvents[dateKey] || [];
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const hasEvent = events.length > 0;

            return (
              <div
                key={day}
                className={`relative rounded-lg p-0.5 transition-colors ${hasEvent ? 'cursor-pointer' : ''}`}
                title={hasEvent ? events[0].title : undefined}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold mx-auto
                  ${isToday ? 'bg-green-600 text-white' : hasEvent ? 'bg-navy-950 text-white' : 'text-navy-700/70'}`}>
                  {day}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-navy-900/[0.08]">
          <div className="flex items-center gap-1.5 text-[10.5px] text-navy-700/60">
            <span className="w-2.5 h-2.5 rounded bg-navy-900 inline-block" /> In-Person
          </div>
          <div className="flex items-center gap-1.5 text-[10.5px] text-navy-700/60">
            <span className="w-2.5 h-2.5 rounded bg-teal-700 inline-block" /> Virtual
          </div>
          <div className="flex items-center gap-1.5 text-[10.5px] text-navy-700/60">
            <span className="w-2.5 h-2.5 rounded bg-green-600 inline-block" /> Today
          </div>
        </div>
      </div>

      {/* Upcoming */}
      <div className="border-t border-navy-900/[0.07] px-4 pb-4 pt-3 bg-slate-50/60">
        <p className="text-[10px] font-bold text-navy-700/40 uppercase tracking-widest mb-2.5">Upcoming Events</p>
        <div className="space-y-2">
          {upcoming.map(([date, evs]) => {
            const d = new Date(date);
            const ev = evs[0];
            return (
              <div key={date} className="flex items-start gap-3">
                <div className="bg-navy-950 text-white rounded-xl w-9 h-9 flex flex-col items-center justify-center shrink-0 text-center">
                  <span className="text-[8px] font-bold text-white/60 uppercase leading-none">{d.toLocaleString('default',{month:'short'})}</span>
                  <span className="text-[13px] font-extrabold leading-tight">{d.getDate()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy-900 text-[12px] leading-snug line-clamp-1">{ev.title}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {ev.mode === 'in-person'
                      ? <><MapPin size={9} className="text-navy-700/40 shrink-0" /><span className="text-[10.5px] text-navy-700/50">{ev.location}</span></>
                      : <><Monitor size={9} className="text-teal-600 shrink-0" /><span className="text-[10.5px] text-teal-600">Virtual</span></>
                    }
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function TrainingPage() {
  const [filter, setFilter] = useState<'all' | 'In-Person' | 'Virtual'>('all');
  const [selected, setSelected] = useState<typeof courses[0] | null>(null);
  const [registered, setRegistered] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const calRef = useRef<HTMLDivElement>(null);

  const filtered = filter === 'all' ? courses : courses.filter((c) => c.mode === filter);

  // Close calendar on outside click
  useEffect(() => {
    if (!calOpen) return;
    const handler = (e: MouseEvent | TouchEvent) => {
      if (calRef.current && !calRef.current.contains(e.target as Node)) {
        setCalOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [calOpen]);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Training & Events" title="Training & Events" subtitle="Workshops, webinars, conferences, certification courses and self-paced e-learning programmes." />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          {[
            { icon: MonitorPlay, label: 'Virtual Learning Management System', text: 'Self-paced courses with video lessons, progress tracking and online assessments.' },
            { icon: Users, label: 'Instructor-Led Workshops', text: 'In-person and live virtual classes delivered by certified DFI trainers.' },
            { icon: Award, label: 'Verified Certification', text: 'Pass mark of 70%, up to 5 attempts, QR-verifiable digital certificates.' },
          ].map((f) => (
            <div key={f.label} className="bg-navy-950 text-white rounded-2xl p-6">
              <f.icon size={24} className="text-green-400 mb-3" />
              <p className="font-display font-bold text-[14.5px] mb-1.5">{f.label}</p>
              <p className="text-white/65 text-[12.5px] leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 mb-7">
          <h2 className="font-display font-bold text-navy-900 text-xl">Course Catalogue</h2>
          <div className="flex items-center gap-3">
            {/* Training Calendar dropdown icon */}
            <div className="relative" ref={calRef}>
              <button
                onClick={() => setCalOpen((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border font-bold text-[12.5px] transition-colors ${
                  calOpen
                    ? 'bg-navy-950 text-white border-navy-950'
                    : 'bg-white text-navy-800 border-navy-900/20 hover:border-navy-900/40'
                }`}
                aria-label="Training calendar"
              >
                <CalendarRange size={15} />
                <span className="hidden sm:inline">Calendar</span>
              </button>
              {calOpen && <CalendarDropdown onClose={() => setCalOpen(false)} />}
            </div>

            {/* Mode filter */}
            <div className="flex gap-2 bg-slate-100 rounded-full p-1.5">
              {(['all', 'In-Person', 'Virtual'] as const).map((m) => (
                <button key={m} onClick={() => setFilter(m)} className={`px-4 py-1.5 rounded-full text-[12.5px] font-bold transition-colors ${filter === m ? 'bg-navy-950 text-white' : 'text-navy-700/60'}`}>
                  {m === 'all' ? 'All' : m}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <div key={c.id} className="bg-white border border-navy-900/[0.07] rounded-2xl p-6 flex flex-col hover:shadow-card-hover transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[11px] font-bold uppercase px-3 py-1 rounded-full ${c.mode === 'Virtual' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{c.mode}</span>
                <span className="text-[11px] font-semibold text-navy-700/50">{c.level}</span>
              </div>
              <h3 className="font-display font-bold text-navy-900 text-[15px] leading-snug mb-3 flex-1">{c.title}</h3>
              <div className="flex items-center gap-2 text-[12.5px] text-navy-700/65 mb-1.5"><CalendarDays size={14} /> {c.date}</div>
              <div className="flex items-center gap-2 text-[12.5px] text-navy-700/65 mb-4"><MonitorPlay size={14} /> {c.location} &middot; {c.modules} modules</div>
              <div className="flex items-center justify-between pt-4 border-t border-navy-900/[0.06]">
                <span className="font-display font-bold text-navy-900 text-[15px]">{c.price}</span>
                <button onClick={() => { setSelected(c); setRegistered(false); }} className="flex items-center gap-1.5 bg-navy-950 hover:bg-green-600 text-white font-bold text-[12.5px] px-4 py-2.5 rounded-full transition-colors">
                  Register <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-md w-full p-7 sm:p-8 relative">
            {registered ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-5"><Check size={24} /></div>
                <h3 className="font-display font-bold text-navy-900 text-lg mb-2">Registration Confirmed</h3>
                <p className="text-navy-700/70 text-[13.5px] mb-6">You're enrolled in <strong>{selected.title}</strong>. Login details and payment instructions have been sent to your email.</p>
                <button onClick={() => setSelected(null)} className="bg-navy-950 text-white font-bold text-[13px] px-6 py-3 rounded-full">Done</button>
              </div>
            ) : (
              <>
                <h3 className="font-display font-bold text-navy-900 text-lg mb-1">{selected.title}</h3>
                <p className="text-navy-700/55 text-[12.5px] mb-6">{selected.mode} &middot; {selected.location} &middot; {selected.date}</p>
                <div className="space-y-4 mb-7">
                  <input placeholder="Full Name" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <input placeholder="Email Address" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <input placeholder="Phone Number" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                </div>
                <div className="flex items-center justify-between bg-slate-50 rounded-xl p-4 mb-6">
                  <span className="text-[13px] font-semibold text-navy-700">Course Fee</span>
                  <span className="font-display font-bold text-navy-900">{selected.price}</span>
                </div>
                <button onClick={() => setRegistered(true)} className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-[14px] py-3.5 rounded-xl transition-colors">
                  <FileCheck2 size={16} /> Confirm &amp; Pay
                </button>
                <button onClick={() => setSelected(null)} className="w-full text-center text-navy-700/60 text-[12.5px] mt-3 font-medium">Cancel</button>
              </>
            )}
          </div>
        </div>
      )}

      <section className="bg-slate-50 py-16">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <h2 className="font-display font-bold text-navy-900 text-xl mb-3">Continue an Existing Course</h2>
            <p className="text-navy-700/70 text-[14px] leading-relaxed">Already enrolled? Log in to the Learning Management System to resume video lessons, take assessments and download your certificate.</p>
          </div>
          <a href="#" className="flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-900 text-white font-bold text-[14px] px-7 py-4 rounded-full transition-colors">
            <PlayCircle size={18} /> Go to My Learning Portal
          </a>
        </div>
      </section>
    </Layout>
  );
}
