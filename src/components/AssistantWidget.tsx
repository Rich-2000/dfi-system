import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

interface Msg { role: 'bot' | 'user'; text: string }

const quickPrompts = [
  'How do I register a workplace?',
  'How do I report an accident?',
  'What is the certificate verification process?',
];

const canned: Record<string, string> = {
  default: "I can help with workplace registration, compliance requirements, inspection procedures, accident reporting, training programmes and legal requirements. What would you like to know?",
  register: 'To register a workplace, go to Services → Workplace Registration. You will need your company TIN, workplace address and supporting documents such as your business registration certificate. Submission begins a review process and does not grant automatic approval.',
  accident: 'Workplace accidents and dangerous occurrences can be reported via the Accident Reporting Portal. For emergencies, also call the 24-hour hotline at +233 302 123 456.',
  certificate: 'You can verify any DFI-issued certificate instantly on the Certificate Verification page using the certificate number, a QR code scan, or the company name.',
};

function getAnswer(q: string): string {
  const l = q.toLowerCase();
  if (l.includes('register')) return canned.register;
  if (l.includes('accident') || l.includes('report')) return canned.accident;
  if (l.includes('certificate') || l.includes('verif')) return canned.certificate;
  return canned.default;
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: 'bot', text: "Hi, I'm the DFI Assistant. Ask me about registration, inspections, accident reporting, training or compliance." }]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTimeout(() => setMessages((m) => [...m, { role: 'bot', text: getAnswer(text) }]), 500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[200] w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-card-hover flex items-center justify-center transition-all hover:scale-105"
        aria-label="Open DFI Assistant"
      >
        {open ? <X size={24} /> : <Bot size={26} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[200] w-[92vw] max-w-sm h-[70vh] max-h-[560px] bg-white rounded-2xl shadow-card-hover border border-navy-900/10 flex flex-col overflow-hidden animate-in">
          <div className="bg-navy-950 text-white px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center"><Sparkles size={17} /></div>
            <div>
              <p className="font-display font-bold text-[14px]">Ask DFI Assistant</p>
              <p className="text-white/55 text-[11px]">AI-powered · Available 24/7</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${m.role === 'user' ? 'bg-green-600 text-white' : 'bg-white border border-navy-900/[0.07] text-navy-800'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-thin border-t border-navy-900/[0.06] bg-white">
            {quickPrompts.map((p) => (
              <button key={p} onClick={() => send(p)} className="shrink-0 text-[11.5px] font-semibold text-green-700 bg-green-600/10 px-3 py-1.5 rounded-full whitespace-nowrap">
                {p}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-3 flex gap-2 border-t border-navy-900/[0.06] bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              className="flex-1 rounded-xl border border-navy-900/15 px-4 py-2.5 text-[13.5px] outline-none focus:border-green-600"
            />
            <button type="submit" className="bg-navy-950 text-white rounded-xl px-4 flex items-center justify-center"><Send size={16} /></button>
          </form>
        </div>
      )}
    </>
  );
}
