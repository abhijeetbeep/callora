import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { CALLORA_SERVICES } from '../data/calloraData';
import { validateContactInput } from '../utils/sceneMath';
import { CONTACT_EMAIL } from '../utils/whatsapp';
import { WhatsAppContactCard } from '../components/WhatsAppContactCard';

export function ContactPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(CALLORA_SERVICES[0].title);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [sentId, setSentId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name, email, company, topic, message };
    const validationErrors = validateContactInput(payload);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || [data.error || 'Unable to send inquiry.']);
      } else {
        setSentId(data.inquiry.id);
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch {
      setErrors(['Network error sending your message. Please try again.']);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6 space-y-10">
        <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF] p-8 sm:p-10">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
            CONNECT WITH CALLORA
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Start a Conversation with Our Team
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#475569]">
            Have questions about staff augmentation, AI integration, software engineering, BPO pods, or partnerships? Send us a direct inquiry below.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.04)]">
            {sentId && (
              <div
                role="status"
                className="mb-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#2563EB]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Inquiry Received ({sentId})</span>
                </div>
                <p className="text-sm text-[#0F172A]">
                  Thank you for reaching out. A Callora solutions lead will respond within one business day.
                </p>
              </div>
            )}

            {errors.length > 0 && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 space-y-1"
              >
                {errors.map((err) => (
                  <p key={err}>{err}</p>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Lee"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@company.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Company (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  >
                    {CALLORA_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="General Partnership">General Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your operational requirements or questions..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.22)] hover:bg-[#1D4ED8] disabled:opacity-50"
              >
                {submitting ? 'Sending Inquiry...' : 'Send Message'}
              </button>
            </form>
          </section>

          <aside className="lg:col-span-5 space-y-5">
            <WhatsAppContactCard />

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Direct Channels
              </h2>
              <div className="space-y-4 text-sm text-[#475569]">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-[#2563EB]" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Solutions Desk</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-[#2563EB]" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">24/7 Operations Bridge</p>
                    <p>Global Omnichannel Routing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#2563EB]" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Delivery Hubs</p>
                    <p>North America · EMEA · APAC</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4">
                <p className="text-xs text-[#475569] mb-3">
                  Need a dedicated 30-minute architecture review?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/appointment')}
                  className="w-full rounded-xl border border-[#BFDBFE] bg-white px-4 py-2.5 text-sm font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                >
                  Book Consultation Slot
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
