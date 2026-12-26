import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCopy, FiCheck, FiMessageCircle, FiAlertCircle } from 'react-icons/fi';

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
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          subject: formState.subject,
          message: formState.message,
        }),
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
          : 'Could not send automatically right now. Please email me directly at ankitmewada1402@gmail.com or message on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">

        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Let's Build Something <span className="text-cyan-400">Great</span>
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-wide">
                Contact Information
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Whether you want to build a highly scalable microservice, discuss real-time GPS telemetry, or just say hello, drop me a message!
              </p>
            </div>

            {/* List links */}
            <div className="space-y-5">
              
              {/* Email Copier */}
              <div 
                onClick={copyEmail}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-850 hover:border-cyan-500/30 cursor-pointer transition-all group"
              >
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-cyan-400 group-hover:bg-cyan-950/20 group-hover:border-cyan-500/30 transition-all">
                  <FiMail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Email Me</span>
                  <span className="block text-sm sm:text-base font-semibold text-slate-300 truncate">{emailAddress}</span>
                </div>
                <div className="p-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-slate-400 group-hover:text-white transition-colors">
                  {copied ? <FiCheck className="w-4 h-4 text-emerald-400" /> : <FiCopy className="w-4 h-4" />}
                </div>
              </div>

              {/* Phone */}
              <a 
                href="tel:+916263382707"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-850 hover:border-cyan-500/30 cursor-pointer transition-all group"
              >
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-purple-400 group-hover:bg-purple-950/20 group-hover:border-purple-500/30 transition-all">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Call Me</span>
                  <span className="block text-sm sm:text-base font-semibold text-slate-300">+91 6263382707</span>
                </div>
              </a>

              {/* WhatsApp Quick Chat */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-400/60 hover:bg-emerald-950/50 cursor-pointer transition-all group"
              >
                <div className="p-3 bg-emerald-500/15 rounded-xl border border-emerald-500/30 text-emerald-400">
                  <FiMessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-emerald-400">Quick Freelance Chat</span>
                  <span className="block text-sm sm:text-base font-semibold text-white">Message on WhatsApp →</span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-850">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-emerald-400">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Location</span>
                  <span className="block text-sm sm:text-base font-semibold text-slate-300">Indore, Madhya Pradesh, India</span>
                </div>
              </div>

            </div>

            {/* Socials bar */}
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/ankit-mewada47"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-850 hover:border-cyan-500/30 rounded-xl transition-all"
                title="LinkedIn Profile"
              >
                <FiLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/MewadaAnkit"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-purple-400 border border-slate-850 hover:border-purple-500/30 rounded-xl transition-all"
                title="GitHub Profile"
              >
                <FiGithub className="w-6 h-6" />
              </a>
            </div>

          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 rounded-2xl glass-card relative h-full">
              {/* Glow accent */}
              <div className="absolute -inset-px bg-gradient-to-tr from-cyan-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-slate-950/80 border border-slate-850 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    required
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 bg-slate-950/80 border border-slate-850 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Project / Inquiry Type
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Freelance Website, React Native App, Full-Time Role"
                    className="w-full px-4 py-3 bg-slate-950/80 border border-slate-850 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formState.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Tell me about your project or role..."
                    className="w-full px-4 py-3 bg-slate-950/80 border border-slate-850 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-medium resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs text-rose-300">
                    <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : submitted ? (
                    <>
                      <FiCheck className="w-5 h-5" />
                      <span>Message Sent Successfully!</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
