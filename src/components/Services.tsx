import { FiGlobe, FiSmartphone, FiLayout, FiServer, FiArrowUpRight } from 'react-icons/fi';

const services = [
  {
    index: '01',
    icon: <FiGlobe className="w-5 h-5" />,
    title: 'Full-Stack SaaS & ERP Development',
    description:
      'Production-ready web platforms with multi-tenant architecture, role-based dashboards, payment gateways (Stripe, Paytm, UPI QR), WhatsApp alerts, and automated workflows.',
    examples: ['StudioPage', 'HelpNexus', 'SimpleSchool ERP'],
  },
  {
    index: '02',
    icon: <FiSmartphone className="w-5 h-5" />,
    title: 'React Native Mobile Apps',
    description:
      'Cross-platform Android and iOS applications engineered with clean reusable components, smooth navigation, responsive layouts, and reliable REST API integrations.',
    examples: ['SSY Wellness App'],
  },
  {
    index: '03',
    icon: <FiLayout className="w-5 h-5" />,
    title: 'UI/UX & Website Design',
    description:
      'Clean, fast-loading business websites and landing pages designed for clarity, mobile responsiveness, SEO, and higher conversion for your brand or startup.',
    examples: ['SSY Website', 'StudioPage'],
  },
  {
    index: '04',
    icon: <FiServer className="w-5 h-5" />,
    title: 'Backend APIs, Docker & AWS',
    description:
      'Scalable Node.js & TypeScript microservices, MongoDB/MySQL/PostgreSQL schema design, JWT/RBAC/2FA security, real-time Socket.io systems, and CI/CD deployment on AWS.',
    examples: ['RENO FMS', 'Claims Nidan'],
  },
];

const steps = [
  { num: '01', title: 'Discovery', desc: 'Align on goals, scope, users, and timeline.' },
  { num: '02', title: 'Design', desc: 'Wireframes and crisp, responsive UI systems.' },
  { num: '03', title: 'Build', desc: 'Clean full-stack, mobile, or API engineering.' },
  { num: '04', title: 'Launch', desc: 'Testing, SEO, cloud deploy, and ongoing support.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Services
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-50">
              How I can help your team or product.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors w-fit"
          >
            <span>Start a conversation</span>
            <FiArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/20">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`p-8 flex flex-col justify-between gap-6 border-zinc-800/80 hover:bg-zinc-900/40 transition-colors ${
                i < 2 ? 'border-b' : ''
              } ${i % 2 === 0 ? 'md:border-r' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200">
                    {service.icon}
                  </div>
                  <span className="text-xs font-mono text-zinc-600">{service.index}</span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">{service.title}</h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/60">
                {service.examples.map((ex) => (
                  <span
                    key={ex}
                    className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 font-medium"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {steps.map((step) => (
            <div key={step.num} className="space-y-1.5">
              <span className="text-xs font-mono text-zinc-600">{step.num}</span>
              <h4 className="text-sm font-semibold text-zinc-200">{step.title}</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
