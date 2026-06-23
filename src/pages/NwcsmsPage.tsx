import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck, Globe,
  AlertCircle, KeyRound,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import dfiLogo from '../assets/dfi-logo.png';

function PasswordInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-700/35 pointer-events-none" />
      <input
        type={show ? 'text' : 'password'}
        placeholder="Enter your password"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded-xl border border-navy-900/15 pl-10 pr-11 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all bg-white"
        required
      />
      <button
        type="button"
        onClick={() => setShow(s => !s)}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-700/35 hover:text-navy-700 transition-colors"
        tabIndex={-1}
      >
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}

export default function NwcsmsPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgot, setForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // Simulate auth — in production the backend resolves the role internally
    setTimeout(() => {
      setLoading(false);
      setError('Invalid credentials. Please check your ID / email and password.');
    }, 1800);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForgotSent(true);
    }, 1500);
  };

  return (
    <Layout>
      <PageHero
        breadcrumb="Home / NWCSMS Portal"
        title="NWCSMS Portal"
        subtitle="National Workers Compliance Safety Management System — Secure Access"
      />

      <section className="py-14 px-4 bg-white min-h-[calc(100vh-320px)] flex items-start justify-center">
        <div className="w-full max-w-md">

          {/* Card */}
          <div className="bg-white rounded-2xl border border-navy-900/10 shadow-[0_4px_40px_rgba(6,19,49,0.10)] overflow-hidden">

            {/* Card header */}
            <div className="bg-gradient-to-r from-navy-950 to-navy-800 px-7 pt-8 pb-7 text-center">
              {/* Ghana flag accent */}
              <div className="flex w-full h-[3px] mb-6 rounded-full overflow-hidden">
                <div className="flex-1 bg-ghana-red" />
                <div className="flex-1 bg-ghana-gold" />
                <div className="flex-1 bg-ghana-green" />
              </div>

              <div className="w-16 h-16 rounded-full bg-white shadow-card mx-auto mb-4 overflow-hidden border-2 border-white/20">
                <img src={dfiLogo} alt="DFI" className="w-full h-full object-contain p-1" />
              </div>

              <p className="text-white/45 text-[10.5px] font-bold tracking-[0.18em] uppercase mb-1">
                Republic of Ghana
              </p>
              <h1 className="font-display font-extrabold text-white text-xl mb-1">
                NWCSMS Portal
              </h1>
              <p className="text-white/50 text-[12px]">
                National Workers Compliance Safety Management System
              </p>

              <div className="flex items-center justify-center gap-2 mt-4 bg-white/[0.07] border border-white/10 rounded-full px-4 py-1.5">
                <ShieldCheck size={13} className="text-green-400" />
                <span className="text-white/60 text-[11.5px]">Secure Government Portal — Encrypted Connection</span>
              </div>
            </div>

            {/* Form area */}
            <div className="px-7 py-8">
              {!forgot ? (
                <>
                  <h2 className="font-display font-bold text-navy-950 text-[16px] mb-1">Sign in</h2>
                  <p className="text-navy-700/50 text-[12.5px] mb-6">
                    Enter your registered credentials to access your account.
                  </p>

                  {error && (
                    <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5">
                      <AlertCircle size={15} className="text-red-500 shrink-0 mt-0.5" />
                      <p className="text-red-700 text-[12.5px] leading-relaxed">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Identifier */}
                    <div>
                      <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">
                        Username / Email / ID
                      </label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-700/35 pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Enter your username, email or system ID"
                          value={identifier}
                          onChange={e => setIdentifier(e.target.value)}
                          className="w-full rounded-xl border border-navy-900/15 pl-10 pr-4 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all bg-white"
                          required
                          autoComplete="username"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">
                        Password
                      </label>
                      <PasswordInput value={password} onChange={setPassword} />
                    </div>

                    {/* Options row */}
                    <div className="flex items-center justify-between pt-0.5">
                      <label className="flex items-center gap-2 text-[12.5px] text-navy-700/60 cursor-pointer select-none">
                        <input type="checkbox" className="w-3.5 h-3.5 accent-green-600" />
                        Keep me signed in
                      </label>
                      <button
                        type="button"
                        onClick={() => { setForgot(true); setError(''); }}
                        className="text-green-700 font-semibold text-[12.5px] hover:text-green-600 transition-colors"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-800 disabled:opacity-60 text-white font-bold text-[14px] py-3.5 rounded-xl transition-colors mt-1"
                    >
                      {loading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><ArrowRight size={16} /> Sign In to NWCSMS</>
                      )}
                    </button>
                  </form>

                  {/* Support note */}
                  <p className="text-navy-700/40 text-[11.5px] text-center mt-5 leading-relaxed">
                    Having trouble signing in?{' '}
                    <a href="mailto:it@dfi.gov.gh" className="text-green-700 hover:text-green-600 font-medium transition-colors">
                      Contact IT Support
                    </a>
                  </p>
                </>
              ) : (
                /* Forgot password flow */
                <>
                  <button
                    onClick={() => { setForgot(false); setForgotSent(false); setForgotEmail(''); }}
                    className="flex items-center gap-1.5 text-[12.5px] text-navy-700/50 hover:text-navy-700 transition-colors mb-5"
                  >
                    ← Back to sign in
                  </button>

                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center shrink-0">
                      <KeyRound size={18} className="text-green-700" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-navy-950 text-[15px]">Reset Password</h2>
                      <p className="text-navy-700/50 text-[12px]">We'll send a reset link to your registered address.</p>
                    </div>
                  </div>

                  {forgotSent ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-4 text-center">
                      <ShieldCheck size={22} className="text-green-600 mx-auto mb-2" />
                      <p className="text-green-800 font-semibold text-[13.5px] mb-1">Reset link sent</p>
                      <p className="text-green-700/70 text-[12px] leading-relaxed">
                        If that email or ID is registered in the system, you will receive a reset link within a few minutes. Check your inbox or contact IT support if the issue persists.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleForgot} className="space-y-4">
                      <div>
                        <label className="block text-[12.5px] font-semibold text-navy-800 mb-1.5">
                          Registered Email or System ID
                        </label>
                        <div className="relative">
                          <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-700/35 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="Enter your email or system ID"
                            value={forgotEmail}
                            onChange={e => setForgotEmail(e.target.value)}
                            className="w-full rounded-xl border border-navy-900/15 pl-10 pr-4 py-3 text-[13.5px] focus:border-green-600 focus:ring-2 focus:ring-green-600/10 outline-none transition-all bg-white"
                            required
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-800 disabled:opacity-60 text-white font-bold text-[14px] py-3.5 rounded-xl transition-colors"
                      >
                        {loading ? (
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          'Send Reset Link'
                        )}
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Footer links */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-navy-700/35">
            <Link to="/" className="hover:text-navy-700/70 flex items-center gap-1 transition-colors">
              <Globe size={11} /> DFI Website
            </Link>
            <span className="w-px h-3 bg-navy-900/10" />
            <Link to="/help" className="hover:text-navy-700/70 transition-colors">Help &amp; Support</Link>
            <span className="w-px h-3 bg-navy-900/10" />
            <a href="mailto:it@dfi.gov.gh" className="hover:text-navy-700/70 transition-colors">IT Support</a>
          </div>

          <p className="text-center text-[11px] text-navy-700/25 mt-4">
            © {new Date().getFullYear()} Department of Factories Inspectorate, Ghana. All rights reserved.
          </p>
        </div>
      </section>
    </Layout>
  );
}
