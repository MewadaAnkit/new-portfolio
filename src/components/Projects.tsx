import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiFolder,
  FiServer,
  FiLayers,
  FiAward,
  FiMessageSquare,
  FiSmartphone,
  FiGlobe,
  FiBookOpen,
  FiLayout,
} from 'react-icons/fi';

interface ProjectItem {
  title: string;
  category: 'production' | 'fullstack' | 'mobile-design';
  badge: string;
  role: string;
  icon: React.ReactNode;
  tech: string[];
  description: string;
  features: string[];
  demo?: string;
  demoLabel?: string;
  accentColor: string;
}

const projectCategories = [
  { id: 'all', name: 'All Work' },
  { id: 'production', name: 'Live & Production' },
  { id: 'fullstack', name: 'Full Stack' },
  { id: 'mobile-design', name: 'Mobile & Design' },
];

const projectsData: ProjectItem[] = [
  {
    title: 'StudioPage',
    category: 'production',
    badge: 'Live SaaS',
    role: 'Full Stack Developer',
    icon: <FiGlobe className="w-8 h-8 text-cyan-400" />,
    tech: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'UPI QR Billing', 'Responsive UI'],
    description:
      'A mobile-first SaaS platform built for local businesses to launch their own business website in minutes. Owners can showcase services and prices, accept bookings and orders, issue bills with UPI QR codes, and track daily earnings straight from their phone.',
    features: [
      'Instant business websites with shareable service & pricing catalogs.',
      'End-to-end bookings, order management, and daily earnings tracking.',
      'Integrated UPI QR billing workflow tailored for Indian local businesses.',
      'Mobile-first, fast-loading interface designed for effortless daily use.'
    ],
    demo: 'https://www.studiopage.in/',
    demoLabel: 'studiopage.in',
    accentColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30',
  },
  {
    title: 'SimpleSchool ERP',
    category: 'production',
    badge: 'Live ERP',
    role: 'Full Stack Developer',
    icon: <FiBookOpen className="w-8 h-8 text-emerald-400" />,
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'WhatsApp Alerts', 'QR Verification'],
    description:
      'A cloud-based School ERP & Result Management platform built for MP Board (MPBSE) and CBSE schools. Unifies school administrators, teachers, office staff, and parents under dedicated school subdomains.',
    features: [
      'Dedicated school subdomains (yourschool.simpleschool.in) & parent portal.',
      'Digital fee counter with UPI/cash tracking, A4/thermal receipts & WhatsApp alerts.',
      'Daily attendance logging with automated absence alerts for parents.',
      'Bilingual marksheets with QR verification, TC generation, Sankul TR exports & Excel imports.'
    ],
    demo: 'https://www.simpleschool.in/',
    demoLabel: 'simpleschool.in',
    accentColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30',
  },
  {
    title: 'SSY Wellness App',
    category: 'mobile-design',
    badge: 'React Native App',
    role: 'React Native Developer',
    icon: <FiSmartphone className="w-8 h-8 text-teal-400" />,
    tech: ['React Native', 'JavaScript', 'TypeScript', 'REST APIs', 'Mobile UI/UX'],
    description:
      'A cross-platform mobile wellness application built with React Native for the SSY (Siddha Samadhi Yoga) community. Focused on delivering a calm, responsive, and intuitive mobile experience for daily holistic wellness and meditation practices.',
    features: [
      'Built cross-platform mobile screens and reusable components using React Native.',
      'Smooth navigation and serene, wellness-focused mobile UI/UX design.',
      'API integration for dynamic programs, user flows, and content delivery.',
      'Optimized mobile performance for seamless Android & iOS usability.'
    ],
    accentColor: 'text-teal-400 bg-teal-950/40 border-teal-500/30',
  },
  {
    title: 'SSY — Science of Silence Yoga',
    category: 'mobile-design',
    badge: 'Designed & Built',
    role: 'UI/UX Designer & Frontend Developer',
    icon: <FiLayout className="w-8 h-8 text-amber-400" />,
    tech: ['React', 'Tailwind CSS', 'UI/UX Design', 'Framer Motion', 'Vercel', 'SEO'],
    description:
      'Designed and built the web experience for Science of Silence Yoga (SSY), showcasing ancient Brahmopadesam wisdom by Guruji Shri Rishi Prabhakar. Highlights meditation programs, Five Koshas Cleansing, AMC, BST, TTC, and holistic living with a serene visual identity.',
    features: [
      'Custom UI/UX design crafted for clarity, calm aesthetics, and visual storytelling.',
      'Fully responsive layout across mobile, tablet, and desktop screens.',
      'Structured presentation of SSY courses (AMC, BST, TTC) & Five Koshas Cleansing.',
      'Fast production deployment on Vercel with SEO metadata optimization.'
    ],
    demo: 'https://ssy-1.vercel.app/',
    demoLabel: 'ssy-1.vercel.app',
    accentColor: 'text-amber-400 bg-amber-950/40 border-amber-500/30',
  },
  {
    title: 'HelpNexus – AI SaaS Support Chatbot',
    category: 'production',
    badge: 'Live AI SaaS',
    role: 'Full Stack Developer',
    icon: <FiMessageSquare className="w-8 h-8 text-pink-400" />,
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'OpenAI API', 'Vector DB', 'PostgreSQL', 'Prisma', 'Stripe'],
    description:
      'An AI-powered customer support chatbot builder SaaS platform. Enables organizations to train custom chatbots on their own knowledge bases (websites, PDFs, documentation) and embed them seamlessly on any web platform.',
    features: [
      'Dynamically trains on websites, documents, and FAQs.',
      'Single-line script integration for custom website widgets.',
      'RAG implementation with OpenAI and semantic vector search.',
      'Analytics dashboard tracking customer queries and agent interactions.'
    ],
    demo: 'https://helpnexus.in/',
    demoLabel: 'helpnexus.in',
    accentColor: 'text-pink-400 bg-pink-950/40 border-pink-500/30',
  },
  {
    title: 'Fleet Management System',
    category: 'production',
    badge: 'Enterprise Backend',
    role: 'Backend Developer',
    icon: <FiServer className="w-8 h-8 text-cyan-400" />,
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'AWS', 'Samsara', 'Geotab', 'JWT'],
    description:
      'A production-level fleet tracking and management system. Integrated multiple third-party telematics platforms for real-time vehicle GPS data ingestion and processing, and optimized MongoDB schemas for high-volume telemetry.',
    features: [
      'Real-time vehicle and GPS tracking ingestion.',
      'Designed authorization and contract management microservices.',
      'Containerized services using Docker and deployed on AWS.'
    ],
    accentColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30',
  },
  {
    title: 'University ERP Portal',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiLayers className="w-8 h-8 text-purple-400" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Paytm API'],
    description:
      'A comprehensive educational ERP system automating academic administration. Built schemas for student, faculty, and admin roles, designed a responsive frontend dashboard, and integrated secure payment gateways.',
    features: [
      'Automated administrative workflows, saving 40% manual effort.',
      'Integrated Paytm Payment Gateway for online fee transactions.',
      'Designed responsive dashboard modules (admissions, academics, fees).'
    ],
    accentColor: 'text-purple-400 bg-purple-950/40 border-purple-500/30',
  },
  {
    title: 'Hospital Management System',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiLayers className="w-8 h-8 text-emerald-400" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    description:
      'A production-grade Hospital Management system with scalable backend APIs. Designed medical record modules and dynamic scheduling systems, securing pages with custom Role-Based Access Control (RBAC).',
    features: [
      'Role-based dashboard views (Admin, Doctor, Support Staff).',
      'Secure appointment scheduling and registration workflows.',
      'Optimized backend schema architectures and custom state handlers.'
    ],
    accentColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30',
  },
  {
    title: 'Claims Nidan',
    category: 'production',
    badge: 'Backend Platform',
    role: 'Backend Developer',
    icon: <FiFolder className="w-8 h-8 text-yellow-400" />,
    tech: ['Node.js', 'JWT', 'MongoDB', 'Express', 'GitHub'],
    description:
      'A claims management and tracking platform focused on streamlining medical insurance escalations. Designed complete relational MongoDB schemas for file submissions, status changes, and activity logging.',
    features: [
      'Complete backend design and database relation building.',
      'Robust audit logs capturing file and action tracking.',
      'Secure escalations workflows with JWT identity claims.'
    ],
    accentColor: 'text-yellow-400 bg-yellow-950/40 border-yellow-500/30',
  },
  {
    title: 'CBSE Result Management System',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiAward className="w-8 h-8 text-amber-400" />,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'ExcelJS', 'PDFKit'],
    description:
      'A comprehensive academic results manager for CBSE-affiliated schools. Automates scholastic and co-scholastic marks calculations, grading logic rules, and generates official student report cards.',
    features: [
      'Automated CBSE grading engine calculating grade points and CGPA.',
      'Bulk marks uploading via validated Excel sheet parser.',
      'Premium print-ready PDF report card generation.',
      'Analytics dashboards visualizing section and class performance.'
    ],
    accentColor: 'text-amber-400 bg-amber-950/40 border-amber-500/30',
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
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto pt-2">
            Live SaaS products, cloud ERP systems, React Native mobile apps, and custom-designed web experiences built for real users.
          </p>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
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
                  <div className="flex justify-between items-start gap-4 mb-6">
                    <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 group-hover:border-cyan-500/20 shadow-inner shrink-0">
                      {project.icon}
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full border ${project.accentColor}`}>
                        {project.badge}
                      </span>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-cyan-500 text-slate-200 hover:text-slate-950 border border-slate-700 hover:border-cyan-400 rounded-xl text-xs font-bold transition-all duration-300"
                          title={`Open ${project.title} live`}
                        >
                          <span>{project.demoLabel || 'Live Site'}</span>
                          <FiExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title, Role & Description */}
                  <div className="mb-3">
                    <h3 className="text-2xl font-extrabold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-semibold text-purple-300/90 mt-1">
                      Role: {project.role}
                    </p>
                  </div>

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
