import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const shippedProducts = [
  'StudioPage',
  'HelpNexus AI',
  'SimpleSchool ERP',
  'SSY Wellness App',
  'RENO FMS',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-zinc-800/80 overflow-hidden"
    >
      {/* Subtle architectural grid faded at edges */}
      <div
        className="absolute inset-0 bg-subtle-grid pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 35%, transparent 100%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/70 text-xs font-medium text-zinc-300 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for full-time roles &amp; freelance projects</span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.08] text-zinc-50">
            Building scalable web apps, mobile products &amp; clean interfaces.
          </h1>

          {/* Concise professional subtitle */}
          <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            I&apos;m <span className="text-zinc-100 font-medium">Ankit Mewada</span>, a Full-Stack  Engineer from Indore with{' '}
            <span className="text-zinc-100 font-medium">3+ years</span> of experience shipping production SaaS platforms, cloud ERP systems, and high-traffic backend APIs on AWS &amp; Docker.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors"
            >
              <span>View Selected Work</span>
              <FiArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/Ankit_Mewada_Resume.pdf"
              download="Ankit_Mewada_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-800 hover:border-zinc-600 bg-zinc-900/40 hover:bg-zinc-900 text-zinc-200 text-sm font-medium transition-colors"
            >
              <FiDownload className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-1 sm:ml-3">
              <a
                href="https://github.com/MewadaAnkit"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
                aria-label="GitHub"
                title="GitHub"
              >
                <FiGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-mewada47"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:ankitmewada1402@gmail.com"
                className="p-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
                aria-label="Email"
                title="ankitmewada1402@gmail.com"
              >
                <FiMail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Proof metrics row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-16 pt-10 border-t border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '3+ yrs', label: 'Production engineering' },
            { value: '3,000+', label: 'Active ERP students served' },
            { value: '~₹40L', label: 'Online fee payments handled' },
            { value: '1M+', label: 'Monthly API requests managed' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 font-mono">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Shipped products strip */}
        <div className="mt-10 pt-8 border-t border-zinc-900 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-500">
          <span className="uppercase tracking-widest font-medium text-zinc-600">
            Shipped Products
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-zinc-400 font-medium">
            {shippedProducts.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
