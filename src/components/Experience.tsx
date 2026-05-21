import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const experiences = [
  {
    role: 'Backend Developer',
    company: 'Infinity Genesis Technology (IG Techso)',
    location: 'Indore, India',
    period: 'Aug 2025 – Present',
    description: [
      'Working as a Backend Developer on RENO FMS (Fleet Management System) for real-time fleet and vehicle tracking.',
      'Designed and developed scalable RESTful APIs using Node.js and Express.',
      'Integrated third-party telematics platforms Samsara, Geotab, and Protab for real-time GPS and vehicle tracking data processing.',
      'Worked on microservices-based architecture, managing high-volume tracking data with optimized MongoDB queries.',
      'Containerized backend services using Docker and implemented JWT-based authentication for secure APIs.'
    ],
    color: 'from-cyan-400 to-teal-400',
  },
  {
    role: 'Full Stack Developer',
    company: 'Sri Satya Sai University of Technology and Medical Science',
    location: 'Sehore, India',
    period: 'Oct 2023 – Jun 2025',
    description: [
      'Led backend development for a Student ERP system, saving 40% manual effort.',
      'Designed, developed, and deployed REST APIs on AWS, ensuring 99.9% uptime.',
      'Integrated user authentication and management using JWT, managing security roles for students, faculty, and administrators.'
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    role: 'Backend Developer Intern',
    company: 'Content Ketchup',
    location: 'Remote',
    period: 'Jul 2023 – Sep 2023',
    description: [
      'Designed and developed REST APIs, handling 1M+ requests/month.',
      'Integrated secure user authentication and management features using JSON Web Tokens (JWT).'
    ],
    color: 'from-emerald-400 to-cyan-400',
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Title */}
        <div className="text-center mb-20 space-y-2">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
            My Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Professional <span className="text-cyan-400">Experience</span>
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* Timeline container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical center bar */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-800/80 -translate-x-1/2" />

          {/* Timeline entries */}
          <div className="space-y-16">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row justify-between items-start md:items-center">
                  
                  {/* Anchor Point (Dot) */}
                  <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-slate-950 border-4 border-slate-800 -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div 
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${exp.color} box-glow-cyan`}
                    />
                  </div>

                  {/* Card wrapper */}
                  <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:mr-auto text-left' : 'md:ml-auto md:order-2 text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
                      className="p-6 rounded-2xl glass-card relative group hover:border-cyan-500/20"
                    >
                      {/* Subtle accent border at top of card */}
                      <div className={`absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl bg-gradient-to-r ${exp.color}`} />

                      {/* Header */}
                      <span className="text-xs font-semibold tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                        <FiCalendar className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.period}
                      </span>
                      
                      <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                        {exp.role}
                      </h3>

                      <h4 className="text-sm font-semibold text-slate-300 mt-1 flex items-center gap-1.5">
                        <FiBriefcase className="w-4 h-4 text-purple-400" />
                        {exp.company}
                      </h4>

                      <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-2 font-medium">
                        <FiMapPin className="w-3.5 h-3.5 text-slate-500" />
                        {exp.location}
                      </span>

                      {/* Details list */}
                      <ul className="mt-4 space-y-2.5 text-slate-400 text-sm leading-relaxed border-t border-slate-900 pt-4">
                        {exp.description.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <FiCheckCircle className="w-4 h-4 text-cyan-400/80 mt-0.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                    </motion.div>
                  </div>

                  {/* Date column for desktop (placed opposite to the card) */}
                  <div className={`hidden md:block md:w-[45%] text-slate-500 text-sm font-semibold tracking-wider ${isEven ? 'text-left pl-8' : 'text-right pr-8'}`}>
                    <span>{exp.period}</span>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
