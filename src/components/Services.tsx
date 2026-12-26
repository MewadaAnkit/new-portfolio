import { motion } from 'framer-motion';
import {
  FiGlobe,
  FiSmartphone,
  FiLayout,
  FiServer,
  FiArrowRight,
  FiCompass,
  FiPenTool,
  FiCode,
  FiSend,
} from 'react-icons/fi';

const services = [
  {
    icon: <FiGlobe className="w-7 h-7 text-cyan-400" />,
    title: 'Full-Stack SaaS & ERP Systems',
    description:
      'End-to-end web platforms built for scale — billing, role-based dashboards, UPI/payment integrations, WhatsApp alerts, and automated workflows.',
    examples: ['StudioPage', 'SimpleSchool ERP', 'HelpNexus'],
    borderHover: 'hover:border-cyan-500/40',
    tagColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-900/40',
  },
  {
    icon: <FiSmartphone className="w-7 h-7 text-teal-400" />,
    title: 'React Native Mobile Apps',
    description:
      'Cross-platform Android & iOS applications with smooth navigation, clean mobile UI/UX, REST API integrations, and production-ready performance.',
    examples: ['SSY Wellness App'],
    borderHover: 'hover:border-teal-500/40',
    tagColor: 'text-teal-400 bg-teal-950/40 border-teal-900/40',
  },
  {
    icon: <FiLayout className="w-7 h-7 text-amber-400" />,
    title: 'Custom UI/UX & Website Design',
    description:
      'Modern, responsive landing pages and brand websites crafted to convert visitors into clients — fast-loading, SEO-ready, and visually memorable.',
    examples: ['SSY Website', 'StudioPage'],
    borderHover: 'hover:border-amber-500/40',
    tagColor: 'text-amber-400 bg-amber-950/40 border-amber-900/40',
  },
  {
    icon: <FiServer className="w-7 h-7 text-purple-400" />,
    title: 'Backend APIs, Docker & AWS',
    description:
      'High-traffic Node.js & Express APIs, MongoDB/PostgreSQL schema design, JWT/RBAC security, real-time telemetry, containerization, and cloud deployment.',
    examples: ['Fleet Management', 'Claims Nidan'],
    borderHover: 'hover:border-purple-500/40',
    tagColor: 'text-purple-400 bg-purple-950/40 border-purple-900/40',
  },
];

const processSteps = [
  {
    step: '01',
    icon: <FiCompass className="w-5 h-5 text-cyan-400" />,
    title: 'Discovery',
    desc: 'Understand your goals, users, scope, and timeline clearly.',
  },
  {
    step: '02',
    icon: <FiPenTool className="w-5 h-5 text-amber-400" />,
    title: 'Design',
    desc: 'Clean, mobile-first UI/UX tailored to your brand identity.',
  },
  {
    step: '03',
    icon: <FiCode className="w-5 h-5 text-purple-400" />,
    title: 'Build',
    desc: 'Scalable frontend, backend APIs, or React Native app development.',
  },
  {
    step: '04',
    icon: <FiSend className="w-5 h-5 text-emerald-400" />,
    title: 'Launch',
    desc: 'Testing, SEO, cloud deployment, and reliable post-launch support.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-900/80">
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Freelance & Consulting
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            What I Can <span className="text-purple-400">Build For You</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto pt-2">
            Available for freelance projects, product MVPs, and full-time engineering roles across web, mobile, and scalable backend systems.
          </p>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`p-7 rounded-2xl glass-card flex flex-col justify-between gap-6 border border-slate-800/80 transition-all duration-300 ${service.borderHover}`}
            >
              <div className="space-y-4">
                <div className="p-3.5 w-fit rounded-2xl bg-slate-900/90 border border-slate-800">
                  {service.icon}
                </div>
                <h3 className="text-xl font-extrabold text-white tracking-wide">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-900">
                <div className="flex flex-wrap gap-2">
                  {service.examples.map((ex) => (
                    <span
                      key={ex}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border ${service.tagColor}`}
                    >
                      {ex}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <span>Start a Project</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Work Process Strip */}
        <div className="rounded-2xl glass-card p-6 md:p-8 border border-slate-800/80">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-purple-400">
                How I Work
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                From Idea to Live Product
              </h3>
            </div>
            <a
              href="#contact"
              className="w-fit px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 text-xs font-bold uppercase tracking-wider transition-all"
            >
              Discuss Your Project
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-850 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    {item.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    {item.step}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
