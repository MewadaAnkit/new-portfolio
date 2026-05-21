import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder, FiServer, FiLayers, FiAward, FiMessageSquare } from 'react-icons/fi';

const projectCategories = [
  { id: 'all', name: 'All Work' },
  { id: 'production', name: 'Production' },
  { id: 'fullstack', name: 'Full Stack' },
];

const projectsData = [
  {
    title: 'RENO FMS – Fleet Management System',
    category: 'production',
    icon: <FiServer className="w-8 h-8 text-cyan-400" />,
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'AWS', 'Samsara', 'Geotab', 'JWT'],
    description: 'A production-level fleet tracking and management system. Integrated multiple third-party telematics platforms for real-time vehicle GPS data ingestion and processing, and optimized MongoDB schemas for high-volume telemetry.',
    features: [
      'Real-time vehicle and GPS tracking ingestion.',
      'Designed authorization and contract management microservices.',
      'Containerized services using Docker and deployed on AWS.'
    ],
    github: 'https://github.com',
    demo: 'https://github.com',
  },
  {
    title: 'University ERP Portal',
    category: 'fullstack',
    icon: <FiLayers className="w-8 h-8 text-purple-400" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Paytm API'],
    description: 'A comprehensive educational ERP system automating academic administration. Built schemas for student, faculty, and admin roles, designed a responsive frontend dashboard, and integrated secure payment gateways.',
    features: [
      'Automated administrative workflows, saving 40% manual effort.',
      'Integrated Paytm Payment Gateway for online fee transactions.',
      'Designed responsive dashboard modules (admissions, academics, fees).'
    ],
    github: 'https://github.com',
    demo: 'https://github.com',
  },
  {
    title: 'Hospital Management System',
    category: 'fullstack',
    icon: <FiLayers className="w-8 h-8 text-emerald-400" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    description: 'A production-grade Hospital Management system with scalable backend APIs. Designed medical record modules and dynamic scheduling systems, securing pages with custom Role-Based Access Control (RBAC).',
    features: [
      'Role-based dashboard views (Admin, Doctor, Support Staff).',
      'Secure appointment scheduling and registration workflows.',
      'Optimized backend schema architectures and custom state handlers.'
    ],
    github: 'https://github.com',
    demo: 'https://github.com',
  },
  {
    title: 'Claims Nidan',
    category: 'production',
    icon: <FiFolder className="w-8 h-8 text-yellow-400" />,
    tech: ['Node.js', 'JWT', 'MongoDB', 'Express', 'GitHub'],
    description: 'A claims management and tracking platform focused on streamlining medical insurance escalations. Designed complete relational MongoDB schemas for file submissions, status changes, and activity logging.',
    features: [
      'Complete backend design and database relation building.',
      'Robust audit logs capturing file and action tracking.',
      'Secure escalations workflows with JWT identity claims.'
    ],
    github: 'https://github.com',
    demo: 'https://github.com',
  },
  {
    title: 'HelpNexus – AI SaaS Support Chatbot',
    category: 'production',
    icon: <FiMessageSquare className="w-8 h-8 text-pink-400" />,
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'OpenAI API', 'Vector DB', 'PostgreSQL', 'Prisma', 'Stripe'],
    description: 'An AI-powered customer support chatbot builder SaaS platform. Enables organizations to train custom chatbots on their own knowledge bases (websites, PDFs, documentation) and embed them seamlessly on any web platform.',
    features: [
      'Dynamically trains on websites, documents, and FAQs.',
      'Single-line script integration for custom website widgets.',
      'RAG implementation with OpenAI and semantic vector search.',
      'Analytics dashboard tracking customer queries and agent interactions.'
    ],
    github: 'https://github.com',
    demo: 'https://helpnexus.in/',
  },
  {
    title: 'CBSE Result Management System',
    category: 'fullstack',
    icon: <FiAward className="w-8 h-8 text-amber-400" />,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'ExcelJS', 'PDFKit'],
    description: 'A comprehensive academic results manager for CBSE-affiliated schools. Automates scholastic and co-scholastic marks calculations, grading logic rules, and generates official student report cards.',
    features: [
      'Automated CBSE grading engine calculating grade points and CGPA.',
      'Bulk marks uploading via validated Excel sheet parser.',
      'Premium print-ready PDF report card generation.',
      'Analytics dashboards visualizing section and class performance.'
    ],
    github: 'https://github.com',
    demo: 'https://github.com',
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/60">
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">

        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-3 mb-12">
          {projectCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                className="p-8 rounded-2xl glass-card relative group flex flex-col justify-between hover:border-cyan-500/30"
              >
                {/* Glow border background decoration */}
                <div className="absolute -inset-px bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Top Bar */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 group-hover:border-cyan-500/20 shadow-inner">
                      {project.icon}
                    </div>
                    {/* Action Links */}
                    <div className="flex space-x-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-850 rounded-xl transition-all"
                        title="View Source Code"
                      >
                        <FiGithub className="w-5 h-5" />
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-purple-400 border border-slate-850 rounded-xl transition-all"
                        title="View Project Demo"
                      >
                        <FiExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-extrabold text-white tracking-wide mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Highlights list */}
                  <div className="space-y-2 mb-6">
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-500">Key Highlights:</span>
                    <ul className="list-disc pl-5 space-y-1 text-slate-400 text-xs">
                      {project.features.map((feat, idx) => (
                        <li key={idx}><span className="text-slate-300 font-medium">{feat}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-900">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono font-semibold tracking-wider rounded-md text-cyan-400 bg-cyan-950/40 border border-cyan-900/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
