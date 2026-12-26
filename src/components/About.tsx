import { FiAward, FiMapPin } from 'react-icons/fi';

export default function About() {
  return (
    <section id="about" className="py-24 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Label */}
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              About &amp; Education
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50">
              Engineering with product sense.
            </h2>
            <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-zinc-400">
              <FiMapPin className="w-4 h-4 text-zinc-500" />
              <span>Indore, Madhya Pradesh, India</span>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 text-zinc-400 text-[15px] leading-relaxed">
              <p>
                I focus on taking products from initial architecture and UI design all the way to scalable production deployment. My core stack spans{' '}
                <span className="text-zinc-200 font-medium">MongoDB, Express.js, React, Node.js, TypeScript, and React Native</span>, backed by cloud infrastructure on{' '}
                <span className="text-zinc-200 font-medium">AWS (EC2, S3, Lambda)</span> and <span className="text-zinc-200 font-medium">Docker</span>.
              </p>
              <p>
                Whether it&apos;s architecting real-time vehicle telematics pipelines (Samsara, Geotab, Protab), shipping a multi-tenant AI SaaS like{' '}
                <span className="text-zinc-200 font-medium">HelpNexus</span>, automating school ERPs with QR marksheets and WhatsApp alerts, or designing calm digital experiences for wellness brands, I care deeply about clean systems and fast, reliable user interfaces.
              </p>
            </div>

            {/* Education Card */}
            <div className="surface-card rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 shrink-0">
                  <FiAward className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    B.Tech in Computer Science &amp; Engineering
                  </h3>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    Rajiv Gandhi Proudyogiki Vishwavidyalaya · Bhopal, India
                  </p>
                </div>
              </div>
              <div className="sm:text-right shrink-0">
                <div className="text-sm font-mono font-semibold text-zinc-100">
                  CGPA: 7.93 / 10
                </div>
                <div className="text-xs font-mono text-zinc-500 mt-0.5">
                  2020 – 2024
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
