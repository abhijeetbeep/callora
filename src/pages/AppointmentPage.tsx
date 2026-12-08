import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';
import { CALLORA_SERVICES } from '../data/calloraData';
import { validateAppointmentInput } from '../utils/sceneMath';

interface AppointmentRecord {
  id: string;
  fullName: string;
  email: string;
  company: string;
  service: string;
  date: string;
  timeSlot: string;
  notes: string;
  status: string;
  createdAt: string;
}

const TIME_SLOTS = [
  '09:00 AM UTC',
  '11:30 AM UTC',
  '02:00 PM UTC',
  '04:30 PM UTC',
  '06:00 PM UTC',
];

export function AppointmentPage({ initialService }: { initialService?: string }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(initialService || CALLORA_SERVICES[0].title);
  const [date, setDate] = useState('2026-12-10');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    fetch('/api/appointments')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.appointments) setAppointments(data.appointments);
      })
      .catch(() => {
        // Ignore initial fetch errors
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { fullName, email, company, service, date, timeSlot, notes };
    const validationErrors = validateAppointmentInput(payload);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || [data.error || 'Could not schedule appointment.']);
      } else {
        setConfirmed(data.appointment);
        setAppointments((prev) => [data.appointment, ...prev]);
        setFullName('');
        setEmail('');
        setCompany('');
        setNotes('');
      }
    } catch {
      setErrors(['Network error submitting consultation booking. Please try again.']);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6 space-y-10">
        <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF] p-8 sm:p-10">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
            ARCHITECTURE CONSULTATION
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Schedule a Callora Strategy Session
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#475569]">
            Meet directly with our operations and engineering leads to design your staff augmentation, AI automation, digital platform, or customer support roadmap.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.04)]">
            {confirmed && (
              <div
                role="status"
                className="mb-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 space-y-2"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#2563EB]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Consultation Confirmed ({confirmed.id})</span>
                </div>
                <p className="text-sm text-[#0F172A]">
                  Scheduled for <span className="font-semibold">{confirmed.fullName}</span> ({confirmed.company}) on{' '}
                  <span className="font-mono font-semibold">{confirmed.date}</span> at{' '}
                  <span className="font-mono font-semibold">{confirmed.timeSlot}</span> for{' '}
                  <span className="font-semibold">{confirmed.service}</span>.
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
                  <label htmlFor="appt-name" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="appt-email" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Work Email
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="appt-company" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    id="appt-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Operations"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="appt-service" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Primary Service Focus
                  </label>
                  <select
                    id="appt-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  >
                    {CALLORA_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="appt-date" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Preferred Date
                </label>
                <input
                  id="appt-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#0F172A] mb-2">
                  Select Time Slot
                </span>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        timeSlot === slot
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                          : 'border-[#E2E8F0] bg-[#F8FBFF] text-[#475569] hover:border-[#93C5FD]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="appt-notes" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Operational Goals (Optional)
                </label>
                <textarea
                  id="appt-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share team size, current workflow tools, or target timelines..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.22)] hover:bg-[#1D4ED8] disabled:opacity-50"
              >
                {submitting ? 'Confirming Session...' : 'Confirm Consultation'}
              </button>
            </form>
          </section>

          {/* Upcoming Bookings Panel */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Recent Scheduled Sessions
              </h2>
              {appointments.length === 0 ? (
                <p className="text-sm text-[#475569]">No sessions scheduled yet.</p>
              ) : (
                <div className="space-y-3">
                  {appointments.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-[#0F172A]">{item.company}</p>
                        <span className="text-xs font-semibold text-[#2563EB]">{item.status}</span>
                      </div>
                      <p className="text-xs text-[#475569]">{item.service}</p>
                      <div className="flex items-center gap-4 pt-1 text-xs text-[#475569] font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#06B6D4]" />
                          {item.timeSlot}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
