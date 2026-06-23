import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Check, Headset, Clock } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import GoogleMap from '../components/GoogleMap';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'General Enquiry', message: '' });

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  return (
    <Layout>
      <PageHero
        breadcrumb="Home / Contact Us"
        title="Contact Us"
        subtitle="Reach our support team, regional offices, or the 24-hour emergency hotline."
      />

      <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid lg:grid-cols-3 gap-8">
        {/* Contact form */}
        <div className="lg:col-span-2 bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-6 sm:p-9">
          <h2 className="font-display font-bold text-navy-900 text-xl mb-6">Send Us a Message</h2>
          {sent ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-5">
                <Check size={24} />
              </div>
              <p className="font-bold text-navy-900 text-[15px] mb-2">Message Sent Successfully</p>
              <p className="text-navy-700/60 text-[13.5px] mb-6">Our support team will respond within 24 business hours.</p>
              <button onClick={() => setSent(false)} className="text-green-700 font-bold text-[13px]">Send another message →</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">Full Name *</label>
                  <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your full name" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">Email Address *</label>
                  <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">Subject</label>
                <select value={form.subject} onChange={e => set('subject', e.target.value)} className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[13.5px] focus:border-green-600 outline-none text-navy-700 bg-white">
                  <option>General Enquiry</option>
                  <option>Workplace Registration</option>
                  <option>Inspection Request</option>
                  <option>Technical Support</option>
                  <option>Complaint Submission</option>
                  <option>NWCSMS Portal Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">Message *</label>
                <textarea required rows={5} value={form.message} onChange={e => set('message', e.target.value)} placeholder="Describe your enquiry in detail..." className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all resize-none" />
              </div>
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold text-[14px] px-8 py-3.5 rounded-xl transition-colors w-full sm:w-auto">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact sidebar */}
        <div className="flex flex-col gap-4">
          {[
            { icon: Headset, title: 'Customer Support', sub: 'Mon – Fri, 8:00am – 5:00pm' },
            { icon: Phone, title: '+233 302 123 456', sub: 'General enquiries' },
            { icon: Mail, title: 'info@dfi.gov.gh', sub: 'Email support (24h response)' },
            { icon: MapPin, title: 'DFI Headquarters', sub: 'Ministries, Accra, Ghana' },
            { icon: Clock, title: 'Office Hours', sub: 'Monday to Friday, 8am – 5pm' },
          ].map((c) => (
            <div key={c.title} className="bg-white border border-navy-900/[0.07] rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-navy-950/[0.06] text-navy-700 flex items-center justify-center shrink-0">
                <c.icon size={18} />
              </div>
              <div>
                <p className="font-bold text-navy-900 text-[13px]">{c.title}</p>
                <p className="text-navy-700/55 text-[11.5px]">{c.sub}</p>
              </div>
            </div>
          ))}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <p className="font-bold text-red-700 text-[13px] mb-1">24-Hour Emergency Hotline</p>
            <a href="tel:+233240000000" className="text-red-600 font-display font-bold text-lg">+233 24 000 0000</a>
          </div>
          <a href="https://wa.me/233240000000" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-600 text-white font-bold text-[13.5px] py-3.5 rounded-xl hover:bg-green-700 transition-colors">
            <MessageSquare size={16} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Google Map */}
      <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pb-14">
        <h2 className="font-display font-bold text-navy-900 text-lg mb-4">Our Location</h2>
        <GoogleMap
          query="Department of Factories Inspectorate Ghana Ministries Accra"
          height="400px"
          zoom={16}
          title="DFI Headquarters, Accra"
        />
      </section>
    </Layout>
  );
}
