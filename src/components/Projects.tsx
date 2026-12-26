import { useState, useEffect } from 'react';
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
  FiX,
  FiMonitor,
  FiCheckCircle,
  FiArrowUpRight,
  FiEye,
} from 'react-icons/fi';

interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'production' | 'fullstack' | 'mobile-design';
  spotlight?: boolean;
  badge: string;
  role: string;
  icon: React.ReactNode;
  tech: string[];
  description: string;
  problem: string;
  solution: string;
  impact: string;
  features: string[];
  demo?: string;
  demoLabel?: string;
  image?: string;
  isMobileApp?: boolean;
}

const projectCategories = [
  { id: 'all', name: 'All' },
  { id: 'production', name: 'Production' },
  { id: 'fullstack', name: 'Full Stack' },
];

const projectsData: ProjectItem[] = [
  {
    id: 'studiopage',
    title: 'StudioPage',
    tagline: 'Business websites, bookings, orders & UPI QR billing',
    category: 'production',
    spotlight: true,
    badge: 'Live SaaS',
    role: 'Full Stack Developer',
    icon: <FiGlobe className="w-4 h-4 text-zinc-300" />,
    tech: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'UPI QR'],
    description:
      'A mobile-first SaaS platform for local businesses to launch instant websites, share pricing, accept bookings and orders, issue bills with UPI QR codes, and track daily earnings from their phone.',
    problem:
      'Local businesses relied on scattered WhatsApp chats, paper bills, and manual notebooks to share prices, manage bookings, and track daily revenue.',
    solution:
      'Built an all-in-one storefront & billing platform where owners launch a shareable page, manage orders/bookings, generate UPI QR invoices, and monitor earnings on mobile.',
    impact:
      'Live production SaaS helping business owners run their digital presence and billing from one simple phone interface.',
    features: [
      'Instant business websites with shareable service & pricing catalogs.',
      'End-to-end bookings, order management, and daily earnings tracking.',
      'Integrated UPI QR billing workflow tailored for Indian businesses.',
    ],
    demo: 'https://www.studiopage.in/',
    demoLabel: 'studiopage.in',
    image: '/projects/studiopage.png',
  },
  {
    id: 'helpnexus',
    title: 'HelpNexus',
    tagline: 'Multi-tenant AI customer support chatbot SaaS',
    category: 'production',
    spotlight: true,
    badge: 'Live AI SaaS',
    role: 'Full Stack Developer',
    icon: <FiMessageSquare className="w-4 h-4 text-zinc-300" />,
    tech: ['React', 'Node.js', 'TypeScript', 'OpenAI', 'Qdrant', 'Socket.io', 'Redis', 'Stripe'],
    description:
      'An AI-powered support SaaS where organizations train custom RAG chatbots on websites & docs, automate customer queries with Socket.io human-agent handoff, and embed via one script tag.',
    problem:
      'Support teams spent hours answering repetitive customer questions without a unified AI assistant trained on their own knowledge base.',
    solution:
      'Built a multi-tenant MERN SaaS with OpenAI + Qdrant RAG retrieval, Redis jobs, Stripe billing, JWT/OAuth 2.0/2FA security, and real-time agent handoff.',
    impact:
      'Live production AI SaaS deployed with Docker & CI/CD on AWS, powering embeddable support widgets across websites.',
    features: [
      'RAG knowledge retrieval powered by OpenAI & Qdrant vector database.',
      'Single-line embeddable widget script for any external website.',
      'Real-time chat & human-agent handoff via Socket.io.',
    ],
    demo: 'https://helpnexus.in/',
    demoLabel: 'helpnexus.in',
    image: '/projects/helpnexus.png',
  },
  {
    id: 'ssy-app',
    title: 'SSY Wellness App',
    tagline: 'Cross-platform meditation & holistic wellness app',
    category: 'mobile-design',
    spotlight: true,
    badge: 'React Native',
    role: 'React Native Developer',
    icon: <FiSmartphone className="w-4 h-4 text-zinc-300" />,
    tech: ['React Native', 'JavaScript', 'TypeScript', 'REST APIs', 'Mobile UI'],
    description:
      'A cross-platform React Native mobile application crafted for the SSY (Siddha Samadhi Yoga) community — delivering a serene, distraction-free experience for daily sadhana and guided wellness sessions.',
    problem:
      'Community members needed a calm, intuitive mobile app to stay connected with daily wellness practices, meditation routines, and program schedules.',
    solution:
      'Engineered reusable React Native components, smooth multi-screen navigation, and peaceful mobile UI/UX connected to backend APIs.',
    impact:
      'Cross-platform Android & iOS mobile codebase built for fluid navigation, responsiveness, and everyday usability.',
    features: [
      'Reusable React Native screens & components for Android and iOS.',
      'Serene, wellness-focused mobile UI/UX with intuitive navigation.',
      'REST API integration for programs, sessions, and dynamic flows.',
    ],
    image: '/projects/ssy-app.jpg',
    isMobileApp: true,
  },
  {
    id: 'simpleschool',
    title: 'SimpleSchool ERP',
    tagline: 'Cloud school management & QR marksheet platform',
    category: 'production',
    spotlight: true,
    badge: 'Live ERP',
    role: 'Full Stack Developer',
    icon: <FiBookOpen className="w-4 h-4 text-zinc-300" />,
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'WhatsApp API'],
    description:
      'Cloud-based School ERP & Result Management software built for MP Board (MPBSE) and CBSE schools — uniting admins, teachers, staff, and parents under dedicated school subdomains.',
    problem:
      'Schools struggled with manual fee registers, slow marksheet preparation, scattered attendance records, and poor parent communication.',
    solution:
      'Built a unified cloud ERP with dedicated subdomains, digital fee counters with UPI/cash receipts & WhatsApp alerts, Excel imports, and QR-verified bilingual marksheets.',
    impact:
      'Live production ERP streamlining school administration, TC generation, and Sankul TR exports.',
    features: [
      'Dedicated school subdomains (yourschool.simpleschool.in) & parent portal.',
      'Digital fee counter with UPI/cash receipts & WhatsApp parent alerts.',
      'Bilingual marksheets with QR verification, TC & Sankul TR exports.',
    ],
    demo: 'https://www.simpleschool.in/',
    demoLabel: 'simpleschool.in',
    image: '/projects/simpleschool.png',
  },
  {
    id: 'ssy-web',
    title: 'SSY — Science of Silence Yoga',
    tagline: 'Custom UI/UX design & responsive web experience',
    category: 'mobile-design',
    spotlight: true,
    badge: 'UI Design',
    role: 'UI/UX Designer & Frontend Developer',
    icon: <FiLayout className="w-4 h-4 text-zinc-300" />,
    tech: ['React', 'Tailwind CSS', 'UI/UX Design', 'Framer Motion', 'Vercel', 'SEO'],
    description:
      'Designed and built the website for Science of Silence Yoga (SSY) — showcasing ancient Brahmopadesam wisdom by Guruji Shri Rishi Prabhakar, Five Koshas Cleansing, AMC, BST, TTC, and holistic living.',
    problem:
      'The teachings and programs needed a serene, modern, and well-structured web presence reflecting the calmness and authenticity of SSY.',
    solution:
      'Crafted the complete visual layout, typography, spacing, and responsive frontend from scratch — structuring courses and holistic wisdom clearly.',
    impact:
      'Live on Vercel with fast loading speed, full mobile responsiveness, and SEO metadata for better discoverability.',
    features: [
      'Custom UI/UX design crafted for clarity, calm aesthetics, and storytelling.',
      'Fully responsive layout across mobile, tablet, and desktop screens.',
      'Structured presentation of SSY courses (AMC, BST, TTC) & Five Koshas.',
    ],
    demo: 'https://ssy-1.vercel.app/',
    demoLabel: 'ssy-1.vercel.app',
    image: '/projects/ssy-web.png',
  },
  {
    id: 'fleet',
    title: 'RENO FMS – Fleet Management',
    tagline: 'Real-time IoT vehicle telematics backend',
    category: 'production',
    badge: 'Backend',
    role: 'Backend Developer',
    icon: <FiServer className="w-4 h-4 text-zinc-300" />,
    tech: ['Node.js', 'TypeScript', 'MongoDB', 'Docker', 'AWS', 'Samsara', 'Geotab'],
    description:
      'Production fleet management backend integrating 3 telematics platforms (Samsara, Geotab, Protab) for real-time GPS ingestion with optimized MongoDB indexes & aggregation pipelines.',
    problem: 'High-volume GPS streams from multiple IoT vendors needed unified ingestion and fast querying.',
    solution: 'Built containerized Node.js/TypeScript microservices integrating Samsara, Geotab & Protab.',
    impact: 'Reliable real-time vehicle tracking APIs deployed on AWS EC2 & S3 with Docker.',
    features: [
      'Real-time GPS & telemetry ingestion across 3 IoT platforms.',
      'Optimized MongoDB schemas, indexes, and aggregation pipelines.',
      'JWT auth, RBAC, and Dockerized AWS EC2/S3 deployment.',
    ],
  },
  {
    id: 'university-erp',
    title: 'University ERP Portal',
    tagline: 'Full-stack ERP serving 3,000+ students',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiLayers className="w-4 h-4 text-zinc-300" />,
    tech: ['MongoDB', 'MySQL', 'Express.js', 'React.js', 'Node.js', 'Paytm API'],
    description:
      'Educational ERP automating admissions, attendance, academics, and fee management for 3,000+ students with Paytm gateway handling approx. INR 40 lakh in online fee payments.',
    problem: 'Manual university admissions, academics, and fee collection slowed operations significantly.',
    solution: 'Built MERN + MySQL ERP modules with transactions, validation, and Paytm payment integration.',
    impact: 'Served 3,000+ students and processed ~INR 40 lakh in online fee payments.',
    features: [
      'Automated admissions, attendance, academics & fee workflows.',
      'Paytm gateway handling approx. INR 40 lakh in online fees.',
      'MongoDB + MySQL schemas with validation and transactions.',
    ],
  },
  {
    id: 'hospital',
    title: 'Hospital Management System',
    tagline: 'Role-based clinical administration suite',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiLayers className="w-4 h-4 text-zinc-300" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    description:
      'Hospital management system with scalable backend APIs, medical records, dynamic scheduling, and custom Role-Based Access Control (RBAC).',
    problem: 'Hospitals needed secure, role-separated access for doctors, admins, and support staff.',
    solution: 'Engineered custom JWT/RBAC authorization with appointment scheduling and medical record modules.',
    impact: 'Streamlined patient registration and secure internal clinical workflows.',
    features: [
      'Role-based dashboard views (Admin, Doctor, Support Staff).',
      'Secure appointment scheduling and registration workflows.',
      'Optimized backend schema architectures and custom state handlers.',
    ],
  },
  {
    id: 'claims-nidan',
    title: 'Claims Nidan',
    tagline: 'Medical insurance claims escalation backend',
    category: 'production',
    badge: 'Backend',
    role: 'Backend Developer',
    icon: <FiFolder className="w-4 h-4 text-zinc-300" />,
    tech: ['Node.js', 'JWT', 'MongoDB', 'Express'],
    description:
      'Claims management & tracking platform streamlining medical insurance escalations with relational MongoDB schemas, audit logs, and JWT identity claims.',
    problem: 'Insurance claim escalations lacked transparent audit trails and structured file tracking.',
    solution: 'Designed complete backend relations, JWT identity claims, and granular audit logs.',
    impact: 'Clear end-to-end accountability across every medical claim status change.',
    features: [
      'Complete backend design and database relation building.',
      'Robust audit logs capturing file and action tracking.',
      'Secure escalations workflows with JWT identity claims.',
    ],
  },
  {
    id: 'cbse-result',
    title: 'CBSE Result Management',
    tagline: 'Automated marksheets & Excel bulk import',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiAward className="w-4 h-4 text-zinc-300" />,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'ExcelJS', 'PDFKit'],
    description:
      'Academic results manager for CBSE schools automating scholastic marks, grading logic, Excel bulk uploads, and print-ready PDF report cards.',
    problem: 'Preparing error-free CBSE report cards for hundreds of students took days of manual work.',
    solution: 'Automated CCE grading rules, validated Excel bulk uploads, and PDFKit report card generation.',
    impact: 'Instant print-ready report cards with class and section analytics.',
    features: [
      'Automated CBSE grading engine calculating grade points and CGPA.',
      'Bulk marks uploading via validated Excel sheet parser.',
      'Premium print-ready PDF report card generation.',
    ],
  },
];

/* Real Screenshot Device Frames */
function ProjectScreenshot({ project }: { project: ProjectItem }) {
  if (project.isMobileApp && project.image) {
    return (
      <div className="relative h-[380px] sm:h-[430px] w-full rounded-xl bg-gradient-to-br from-[#0e1513] via-zinc-950 to-[#141714] border border-zinc-800 overflow-hidden flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(45,106,79,0.22),transparent_65%)] pointer-events-none" />

        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-[10px] font-mono text-zinc-300 absolute top-4 left-4 z-10">
          <FiSmartphone className="w-3 h-3 text-emerald-400" />
          React Native App
        </span>

        {/* Real Phone Frame showing the actual SSY Wellness App screenshot */}
        <div className="relative h-full max-h-[380px] aspect-[9/19.5] rounded-[28px] bg-zinc-950 p-[6px] border border-zinc-700/80 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] group-hover:-translate-y-1.5 transition-transform duration-300">
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-zinc-950 z-10 border border-zinc-800/60" />
          <div className="w-full h-full rounded-[22px] overflow-hidden bg-white">
            <img
              src={project.image}
              alt={`${project.title} mobile app screenshot`}
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>

        {/* Subtle feature tags flanking phone on desktop */}
        <div className="hidden md:flex flex-col gap-2 absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-400">
          <span className="px-2.5 py-1 rounded-md bg-zinc-900/85 border border-zinc-800">Daily Sadhana</span>
          <span className="px-2.5 py-1 rounded-md bg-zinc-900/85 border border-zinc-800">Health Meter</span>
          <span className="px-2.5 py-1 rounded-md bg-zinc-900/85 border border-zinc-800">Sacred Seva</span>
          <span className="px-2.5 py-1 rounded-md bg-zinc-900/85 border border-zinc-800">iOS &amp; Android</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden flex flex-col shadow-xl group-hover:border-zinc-700 transition-colors">
      {/* Minimal Browser Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="text-[11px] font-mono text-zinc-400 truncate max-w-[200px]">
          {project.demoLabel}
        </span>
        <span className="text-[10px] font-medium text-emerald-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Live
        </span>
      </div>

      {/* Actual Website Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
        <img
          src={project.image}
          alt={`${project.title} live website screenshot`}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'live'>('overview');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  const spotlightProjects = projectsData.filter((p) => p.spotlight);
  const otherProjects = projectsData.filter((p) => !p.spotlight);

  const filteredOtherProjects =
    activeCategory === 'all'
      ? otherProjects
      : otherProjects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const openModal = (project: ProjectItem, tab: 'overview' | 'live' = 'overview') => {
    setSelectedProject(project);
    setModalTab(tab);
    setViewport('desktop');
  };

  return (
    <section id="projects" className="py-24 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Selected Work
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-50">
            Products &amp; interfaces built for real users.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Click any project to inspect the full case study, architecture highlights, or open a live desktop &amp; mobile preview.
          </p>
        </div>

        {/* Flagship Alternating Showcase */}
        <div className="space-y-16 md:space-y-24 mb-24">
          {spotlightProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45 }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Mockup Frame */}
                <div
                  onClick={() => openModal(project, 'overview')}
                  className={`lg:col-span-7 cursor-pointer ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ProjectScreenshot project={project} />
                </div>

                {/* Editorial Details */}
                <div className={`lg:col-span-5 space-y-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="font-mono text-zinc-600">0{idx + 1}</span>
                    <span className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium">
                      {project.badge}
                    </span>
                    <span className="text-zinc-500">{project.role}</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-300 font-medium mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-zinc-900/80 border border-zinc-800 text-[11px] font-mono text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      onClick={() => openModal(project, 'overview')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <FiEye className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                    </button>

                    {project.demo && (
                      <>
                        <button
                          onClick={() => openModal(project, 'live')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                        >
                          <FiMonitor className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
                        >
                          <span>{project.demoLabel}</span>
                          <FiExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Other Engineering Work */}
        <div className="pt-16 border-t border-zinc-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-50">
                More Engineering Work
              </h3>
              <p className="text-sm text-zinc-500 mt-1">
                Production backends, ERP platforms, and automation systems.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-900 border border-zinc-800 w-fit">
              {projectCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === category.id
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredOtherProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  key={project.id}
                  className="surface-card rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                        {project.icon}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                        {project.badge}
                      </span>
                    </div>
                    <h4 className="text-base font-semibold text-zinc-100">
                      {project.title}
                    </h4>
                    <p className="text-xs text-zinc-500 mt-0.5 mb-3">
                      {project.tagline}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-zinc-800/70">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => openModal(project, 'overview')}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>View details</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Case Study & Live Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] bg-[#0f0f12] border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-start justify-between gap-4 p-6 border-b border-zinc-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-zinc-50">
                      {selectedProject.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                      {selectedProject.badge}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">
                    Role: {selectedProject.role}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              {selectedProject.demo && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b border-zinc-800 bg-zinc-950/60">
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-900 border border-zinc-800">
                    <button
                      onClick={() => setModalTab('overview')}
                      className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                        modalTab === 'overview' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      Case Study
                    </button>
                    <button
                      onClick={() => setModalTab('live')}
                      className={`px-3 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                        modalTab === 'live' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      <FiMonitor className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </button>
                  </div>

                  {modalTab === 'live' && (
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-900 border border-zinc-800">
                      <button
                        onClick={() => setViewport('desktop')}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer ${
                          viewport === 'desktop' ? 'bg-zinc-700 text-white' : 'text-zinc-400'
                        }`}
                      >
                        <FiMonitor className="w-3 h-3" /> Desktop
                      </button>
                      <button
                        onClick={() => setViewport('mobile')}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer ${
                          viewport === 'mobile' ? 'bg-zinc-700 text-white' : 'text-zinc-400'
                        }`}
                      >
                        <FiSmartphone className="w-3 h-3" /> Mobile
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {modalTab === 'live' && selectedProject.demo ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                      <span>
                        Previewing <strong className="text-zinc-100">{selectedProject.demoLabel}</strong>
                        {' '}(if embedding is blocked by the site, open it directly).
                      </span>
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-100 hover:underline font-medium"
                      >
                        Open in New Tab <FiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="w-full flex justify-center bg-zinc-950 rounded-xl border border-zinc-800 p-3">
                      <iframe
                        src={selectedProject.demo}
                        title={`${selectedProject.title} Live Preview`}
                        className={`rounded-lg bg-white border border-zinc-700 transition-all duration-300 ${
                          viewport === 'mobile' ? 'w-[375px] h-[520px]' : 'w-full h-[500px]'
                        }`}
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    {selectedProject.image && !selectedProject.isMobileApp && (
                      <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
                        <img
                          src={selectedProject.image}
                          alt={`${selectedProject.title} screenshot`}
                          className="w-full h-auto max-h-[340px] object-cover object-top"
                        />
                      </div>
                    )}
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Problem</span>
                        <p className="text-xs text-zinc-300 leading-relaxed">{selectedProject.problem}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Solution</span>
                        <p className="text-xs text-zinc-300 leading-relaxed">{selectedProject.solution}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Impact</span>
                        <p className="text-xs text-zinc-300 leading-relaxed">{selectedProject.impact}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                        Key Highlights
                      </h4>
                      <ul className="space-y-2">
                        {selectedProject.features.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300"
                          >
                            <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-t border-zinc-800 bg-zinc-950/60">
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  Want something similar? Let&apos;s talk →
                </a>
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors"
                  >
                    <span>Visit {selectedProject.demoLabel || 'Live Site'}</span>
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
