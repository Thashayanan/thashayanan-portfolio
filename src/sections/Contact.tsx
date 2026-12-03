import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { profile } from '@/data/profile';
import { SectionTitle } from '@/components/SectionTitle';
import { Button } from '@/components/Button';

type FormState = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

const emptyForm: FormState = { name: '', email: '', subject: '', message: '' };

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (form.subject.trim().length < 2) errors.subject = 'Please enter a subject.';
  if (form.message.trim().length < 10)
    errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmit, setLastSubmit] = useState(0);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot !== '') return; // bot trap — silently drop

    const now = Date.now();
    if (now - lastSubmit < 5000) {
      setStatus('error');
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(emptyForm);
    setLastSubmit(now);
  };

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-ink-850 px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 transition-colors focus:outline-none ${
      hasError ? 'border-error/60' : 'border-ink-700/60 focus:border-accent/60'
    }`;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="08 · CONTACT"
          title="Get In Touch"
          description="Have a role, project or testing challenge in mind? Send me a message."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
              { icon: MapPin, label: 'Location', value: profile.location },
            ].map((item) => (
              <div key={item.label} className="card-surface flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <item.icon size={19} aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium hover:text-accent">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="card-surface flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Send size={19} aria-hidden />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">Profiles</p>
                <div className="mt-0.5 flex gap-3">
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-neutral-300 hover:text-accent">
                    <Github size={19} />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-neutral-300 hover:text-accent">
                    <Linkedin size={19} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="card-surface space-y-5 p-6 sm:p-8">
            {/* honeypot — hidden from humans, catches bots */}
            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                  Full name <span className="text-error" aria-hidden>*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={set('name')}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Jane Smith"
                  className={fieldClass(!!errors.name)}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-error">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                  Email <span className="text-error" aria-hidden>*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="jane@example.com"
                  className={fieldClass(!!errors.email)}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-error">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">
                Subject <span className="text-error" aria-hidden>*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={set('subject')}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="QA Engineer role opportunity"
                className={fieldClass(!!errors.subject)}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-error">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                Message <span className="text-error" aria-hidden>*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={set('message')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell me about the role or project…"
                className={`${fieldClass(!!errors.message)} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-error">{errors.message}</p>
              )}
            </div>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
                  <CheckCircle2 size={16} aria-hidden /> Message sent successfully. I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-error">
                  Something went wrong. Please wait a moment and try again.
                </p>
              )}
            </div>

            <Button type="submit" loading={status === 'sending'} className="w-full sm:w-auto">
              <Send size={16} aria-hidden /> Send message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
