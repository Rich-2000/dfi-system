import { useState } from 'react';
import { Smartphone, Landmark, CreditCard, Check } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

const methods = [
  { id: 'momo', label: 'Mobile Money', icon: Smartphone },
  { id: 'bank', label: 'Bank Transfer', icon: Landmark },
  { id: 'card', label: 'Debit / Credit Card', icon: CreditCard },
];

export default function PaymentsPage() {
  const [method, setMethod] = useState('momo');
  const [paid, setPaid] = useState(false);

  return (
    <Layout>
      <PageHero breadcrumb="Home / Online Payments" title="Online Payments" subtitle="Pay training fees, registration fees and renewals securely online." />

      <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="bg-white border border-navy-900/[0.07] rounded-2xl shadow-card p-7 sm:p-9">
          {paid ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-green-600/10 text-green-700 flex items-center justify-center mx-auto mb-5"><Check size={24} /></div>
              <h2 className="font-display font-bold text-navy-900 text-lg mb-2">Payment Successful</h2>
              <p className="text-navy-700/65 text-[13.5px]">A receipt has been sent to your email address.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setPaid(true); }} className="space-y-6">
              <div>
                <label className="block text-[13px] font-semibold text-navy-900 mb-3">Payment Method</label>
                <div className="grid grid-cols-3 gap-3">
                  {methods.map((m) => (
                    <button type="button" key={m.id} onClick={() => setMethod(m.id)} className={`flex flex-col items-center gap-2 rounded-xl border-2 py-4 transition-colors ${method === m.id ? 'border-green-600 bg-green-600/5 text-green-700' : 'border-navy-900/10 text-navy-700/65'}`}>
                      <m.icon size={20} /><span className="text-[11.5px] font-bold text-center">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <input placeholder="Reference Number" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                <input placeholder="Amount (GHS)" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
              </div>
              {method === 'momo' && <input placeholder="Mobile Money Number" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />}
              {method === 'card' && (
                <div className="grid grid-cols-2 gap-5">
                  <input placeholder="Card Number" className="col-span-2 rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <input placeholder="MM/YY" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                  <input placeholder="CVV" className="rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />
                </div>
              )}
              {method === 'bank' && <input placeholder="Bank Name" className="w-full rounded-xl border border-navy-900/15 px-4 py-3 text-[14px] focus:border-green-600 outline-none" />}
              <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-[14.5px] py-3.5 rounded-xl transition-colors">Pay Now</button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
