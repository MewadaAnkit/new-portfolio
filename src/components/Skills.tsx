import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SiJavascript, SiTypescript, SiPython,
  SiNodedotjs, SiExpress, SiSocketdotio,
  SiReact, SiRedux, SiMui, SiHtml5, SiTailwindcss,
  SiMongodb, SiMysql, SiPostgresql,
  SiDocker, SiGithub
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import { FiCpu, FiSmartphone, FiLayout } from 'react-icons/fi';

const skillCategories = [
  { id: 'all', name: 'All Skills' },
  { id: 'languages', name: 'Languages' },
  { id: 'backend', name: 'Backend' },
  { id: 'frontend', name: 'Frontend & Mobile' },
  { id: 'database', name: 'Databases' },
  { id: 'devops', name: 'DevOps & Tools' },
];

const skillsData = [
  // Languages
  { name: 'JavaScript', category: 'languages', icon: <SiJavascript className="text-yellow-400" />, level: 90 },
  { name: 'TypeScript', category: 'languages', icon: <SiTypescript className="text-blue-500" />, level: 85 },
  { name: 'Python', category: 'languages', icon: <SiPython className="text-teal-400" />, level: 75 },
  { name: 'Java', category: 'languages', icon: <FaJava className="text-red-500" />, level: 80 },

  // Backend
  { name: 'Node.js', category: 'backend', icon: <SiNodedotjs className="text-green-500" />, level: 92 },
  { name: 'Express.js', category: 'backend', icon: <SiExpress className="text-slate-300" />, level: 90 },
  { name: 'REST APIs', category: 'backend', icon: <FiCpu className="text-cyan-400" />, level: 95 },
  { name: 'WebSockets', category: 'backend', icon: <SiSocketdotio className="text-purple-400" />, level: 78 },

  // Frontend & Mobile
  { name: 'React.js', category: 'frontend', icon: <SiReact className="text-cyan-300" />, level: 88 },
  { name: 'React Native', category: 'frontend', icon: <FiSmartphone className="text-teal-400" />, level: 84 },
  { name: 'Tailwind CSS', category: 'frontend', icon: <SiTailwindcss className="text-sky-400" />, level: 88 },
  { name: 'UI/UX Web Design', category: 'frontend', icon: <FiLayout className="text-amber-400" />, level: 82 },
  { name: 'Redux', category: 'frontend', icon: <SiRedux className="text-purple-500" />, level: 80 },
  { name: 'Material UI', category: 'frontend', icon: <SiMui className="text-blue-450" />, level: 82 },
  { name: 'HTML5/CSS3', category: 'frontend', icon: <SiHtml5 className="text-orange-500" />, level: 90 },

  // Database
  { name: 'MongoDB', category: 'database', icon: <SiMongodb className="text-emerald-500" />, level: 90 },
  { name: 'MySQL', category: 'database', icon: <SiMysql className="text-blue-600" />, level: 80 },
  { name: 'PostgreSQL', category: 'database', icon: <SiPostgresql className="text-blue-400" />, level: 82 },

  // DevOps
  { name: 'AWS EC2/S3', category: 'devops', icon: <FaAws className="text-orange-400" />, level: 80 },
  { name: 'Docker', category: 'devops', icon: <SiDocker className="text-sky-500" />, level: 85 },
  { name: 'Git & GitHub', category: 'devops', icon: <SiGithub className="text-slate-200" />, level: 88 },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/60">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            My Toolbox
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Technical <span className="text-purple-400">Expertise</span>
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {skillCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="p-6 rounded-2xl glass-card flex flex-col justify-between hover:-translate-y-1 relative group overflow-hidden"
              >
                {/* Glow layer */}
                <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div className="text-3xl p-3 bg-slate-900/80 rounded-xl border border-slate-800 group-hover:border-cyan-500/30 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.1)] transition-all">
                    {skill.icon}
                  </div>
                  <h3 className="font-bold text-white tracking-wide text-base sm:text-lg group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Progress bar container */}
                <div className="space-y-1.5 relative z-10">
                  <div className="flex justify-between text-xs font-semibold text-slate-400">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                    />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
