import { motion } from 'framer-motion';
import { FiBriefcase, FiZap, FiCode, FiCompass } from 'react-icons/fi';

const stats = [
  {
    icon: <FiBriefcase className="w-6 h-6 text-cyan-400" />,
    value: '3+ Years',
    label: 'Industry Experience',
  },
  {
    icon: <FiZap className="w-6 h-6 text-purple-400" />,
    value: '40%',
    label: 'Manual Effort Saved (ERP)',
  },
  {
    icon: <FiCode className="w-6 h-6 text-emerald-400" />,
    value: '1M+',
    label: 'API Requests/Mo Managed',
  },
  {
    icon: <FiCompass className="w-6 h-6 text-yellow-400" />,
    value: '99.9%',
    label: 'Deployed Services Uptime',
  },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Driven by Scalability & <span className="text-cyan-400">Impact</span>
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
        </div>

        {/* Narrative & Stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-slate-300 text-base md:text-lg leading-relaxed"
          >
            <p>
              Hey there! I am a passionate <strong className="text-white">Full Stack / Backend Developer</strong>{' '}
              with a knack for architecting and optimizing data-heavy applications. Currently, I work at{' '}
              <strong className="text-cyan-400">IG Techso</strong> building high-performance modules for fleet monitoring dashboards, handling data ingestion from major telematics platforms like Samsara and Geotab.
            </p>
            <p>
              I thrive on challenges where performance, real-time data handling, and scale meet. From saving
              40% manual workload in a university student ERP system to managing servers processing over{' '}
              <strong className="text-purple-400">1 Million monthly requests</strong>, I believe in writing robust code and leaving systems better than I found them.
            </p>
            <p>
              Beyond enterprise backends, I build complete end-to-end products — from live SaaS & ERP platforms like{' '}
              <strong className="text-cyan-400">StudioPage</strong> and{' '}
              <strong className="text-emerald-400">SimpleSchool ERP</strong>, to cross-platform mobile apps with{' '}
              <strong className="text-white">React Native</strong> (SSY Wellness App) and custom-designed web experiences like{' '}
              <strong className="text-amber-400">SSY — Science of Silence Yoga</strong>. I am also experienced in containerizing backends with{' '}
              <strong className="text-white">Docker</strong> and deploying scalable architectures on{' '}
              <strong className="text-emerald-400">AWS (EC2, S3)</strong>.
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-6 rounded-2xl glass-card flex flex-col justify-between h-40 relative group overflow-hidden"
              >
                {/* Subtle gradient flash on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex justify-between items-center mb-4">
                  {stat.icon}
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-cyan-400 transition-colors" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </h3>
                  <p className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
