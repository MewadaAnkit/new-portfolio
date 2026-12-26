import React, { useState } from 'react';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCopy,
  FiCheck,
  FiMessageCircle,
  FiAlertCircle,
} from 'react-icons/fi';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const emailAddress = 'ankitmewada1402@gmail.com';
  const whatsappUrl =
    'https://wa.me/916263382707?text=Hi%20Ankit%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.';

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error || 'Submission failed');
      }

      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      setErrorMsg(
        message && message !== 'Submission failed'
          ? message
          : 'Could not send right now. Please email me directly at ankitmewada1402@gmail.com or message on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                Contact
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-50">
                Let&apos;s work together.
              </h2>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                Have a freelance project, product idea, or full-time engineering role? Send a message — I usually respond within 24 hours.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email copy */}
              <button
                type="button"
                onClick={copyEmail}
                className="w-full surface-card rounded-xl p-4 flex items-center gap-3.5 text-left cursor-pointer"
              >
                <FiMail className="w-4 h-4 text-zinc-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-zinc-500">Email</span>
                  <span className="block text-sm font-medium text-zinc-100 truncate">{emailAddress}</span>
                </div>
                {copied ? (
                  <FiCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <FiCopy className="w-4 h-4 text-zinc-500 shrink-0" />
                )}
              </button>

              {/* Phone */}
              <a
                href="tel:+916263382707"
                className="surface-card rounded-xl p-4 flex items-center gap-3.5"
              >
                <FiPhone className="w-4 h-4 text-zinc-400 shrink-0" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-zinc-500">Phone</span>
                  <span className="block text-sm font-medium text-zinc-100">+91 62633 82707</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-4 flex items-center gap-3.5 border border-emerald-900/60 bg-emerald-950/20 hover:bg-emerald-950/35 hover:border-emerald-700/70 transition-colors"
              >
                <FiMessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-emerald-400">WhatsApp</span>
                  <span className="block text-sm font-medium text-zinc-100">Quick chat on WhatsApp →</span>
                </div>
              </a>

              {/* Location */}
              <div className="surface-card rounded-xl p-4 flex items-center gap-3.5">
                <FiMapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-zinc-500">Location</span>
                  <span className="block text-sm font-medium text-zinc-100">Indore, Madhya Pradesh, India</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/ankit-mewada47"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 hover:border-zinc-600 text-xs font-medium text-zinc-300 hover:text-zinc-100 transition-colors"
              >
                <FiLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/MewadaAnkit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 hover:border-zinc-600 text-xs font-medium text-zinc-300 hover:text-zinc-100 transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-medium text-zinc-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-zinc-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    required
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-medium text-zinc-400">
                  Inquiry Type
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  placeholder="Freelance website, React Native app, full-time role..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-medium text-zinc-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Tell me about your project, timeline, or role..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
                />
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-rose-950/30 border border-rose-900/60 text-xs text-rose-300">
                  <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                ) : submitted ? (
                  <>
                    <FiCheck className="w-4 h-4" />
                    <span>Message sent — I&apos;ll reply soon</span>
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
