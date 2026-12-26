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
  FiLayers as FiStack,
} from 'react-icons/fi';

interface ProjectItem {
  id: string;
  title: string;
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
  accentColor: string;
  previewType?: 'studiopage' | 'simpleschool' | 'ssy-app' | 'ssy-web';
}

const projectCategories = [
  { id: 'all', name: 'All Other Work' },
  { id: 'production', name: 'Production' },
  { id: 'fullstack', name: 'Full Stack' },
];

const projectsData: ProjectItem[] = [
  {
    id: 'studiopage',
    title: 'StudioPage',
    category: 'production',
    spotlight: true,
    badge: 'Live SaaS',
    role: 'Full Stack Developer',
    icon: <FiGlobe className="w-6 h-6 text-cyan-400" />,
    tech: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'UPI QR Billing', 'Mobile-First UI'],
    description:
      'A mobile-first SaaS platform built for local businesses to launch their own website, share prices, accept bookings & orders, issue bills with UPI QR codes, and track daily earnings straight from their phone.',
    problem:
      'Local businesses relied on scattered WhatsApp chats, paper bills, and manual notebooks to share prices, manage bookings, and track daily revenue.',
    solution:
      'Built an all-in-one business storefront & operations platform where owners launch a shareable page, manage orders/bookings, generate UPI QR invoices, and monitor earnings on mobile.',
    impact:
      'Live production SaaS helping business owners run their digital presence and billing from one simple phone interface.',
    features: [
      'Instant business websites with shareable service & pricing catalogs.',
      'End-to-end bookings, order management, and daily earnings tracking.',
      'Integrated UPI QR billing workflow tailored for Indian local businesses.',
      'Mobile-first, fast-loading interface designed for effortless daily use.',
    ],
    demo: 'https://www.studiopage.in/',
    demoLabel: 'studiopage.in',
    accentColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30',
    previewType: 'studiopage',
  },
  {
    id: 'simpleschool',
    title: 'SimpleSchool ERP',
    category: 'production',
    spotlight: true,
    badge: 'Live ERP',
    role: 'Full Stack Developer',
    icon: <FiBookOpen className="w-6 h-6 text-emerald-400" />,
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'WhatsApp Alerts', 'QR Verification'],
    description:
      'A cloud-based School ERP & Result Management software built for MP Board (MPBSE) and CBSE schools — uniting admins, teachers, staff, and parents under dedicated school subdomains.',
    problem:
      'Schools struggled with manual fee registers, slow marksheet preparation, scattered attendance records, and poor parent communication.',
    solution:
      'Built a unified cloud ERP with private school subdomains, digital fee counters with UPI/cash receipts & WhatsApp alerts, attendance tracking, Excel imports, and QR-verified bilingual marksheets.',
    impact:
      'Live production ERP serving real school administration workflows including TC generation and Sankul TR exports.',
    features: [
      'Dedicated school subdomains (yourschool.simpleschool.in) & parent portal.',
      'Digital fee counter with UPI/cash tracking, A4/thermal receipts & WhatsApp alerts.',
      'Daily attendance logging with automated absence alerts for parents.',
      'Bilingual marksheets with QR verification, TC generation & Sankul TR exports.',
    ],
    demo: 'https://www.simpleschool.in/',
    demoLabel: 'simpleschool.in',
    accentColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30',
    previewType: 'simpleschool',
  },
  {
    id: 'ssy-app',
    title: 'SSY Wellness App',
    category: 'mobile-design',
    spotlight: true,
    badge: 'React Native App',
    role: 'React Native Developer',
    icon: <FiSmartphone className="w-6 h-6 text-teal-400" />,
    tech: ['React Native', 'JavaScript', 'TypeScript', 'REST APIs', 'Mobile UI/UX'],
    description:
      'A cross-platform mobile wellness application built with React Native for the SSY (Siddha Samadhi Yoga) community, delivering a calm, intuitive experience for daily meditation and holistic wellness.',
    problem:
      'Community members needed a clean, distraction-free mobile app to stay connected with daily wellness practices, meditation routines, and program schedules.',
    solution:
      'Engineered reusable React Native components, smooth multi-screen navigation, and serene mobile UI/UX connected to backend APIs for dynamic content.',
    impact:
      'Cross-platform Android & iOS mobile codebase crafted for calm aesthetics, responsiveness, and everyday usability.',
    features: [
      'Built cross-platform mobile screens and reusable components using React Native.',
      'Smooth navigation and serene, wellness-focused mobile UI/UX design.',
      'API integration for dynamic programs, user flows, and content delivery.',
      'Optimized mobile performance for seamless Android & iOS usability.',
    ],
    accentColor: 'text-teal-400 bg-teal-950/40 border-teal-500/30',
    previewType: 'ssy-app',
  },
  {
    id: 'ssy-web',
    title: 'SSY — Science of Silence Yoga',
    category: 'mobile-design',
    spotlight: true,
    badge: 'Designed & Built',
    role: 'UI/UX Designer & Frontend Developer',
    icon: <FiLayout className="w-6 h-6 text-amber-400" />,
    tech: ['React', 'Tailwind CSS', 'UI/UX Design', 'Framer Motion', 'Vercel', 'SEO'],
    description:
      'Designed and built the website for Science of Silence Yoga (SSY) — showcasing ancient Brahmopadesam wisdom by Guruji Shri Rishi Prabhakar, meditation, Five Koshas Cleansing, AMC, BST, TTC, and holistic living.',
    problem:
      'The teachings and programs needed a serene, modern, and well-structured web presence that reflects the calmness and authenticity of SSY.',
    solution:
      'Designed the complete visual layout, typography, spacing, and responsive frontend from scratch — structuring courses (AMC, BST, TTC) and holistic wisdom cleanly.',
    impact:
      'Live on Vercel with fast loading speed, full mobile responsiveness, and SEO metadata for better discoverability.',
    features: [
      'Custom UI/UX design crafted for clarity, calm aesthetics, and visual storytelling.',
      'Fully responsive layout across mobile, tablet, and desktop screens.',
      'Structured presentation of SSY courses (AMC, BST, TTC) & Five Koshas Cleansing.',
      'Fast production deployment on Vercel with SEO metadata optimization.',
    ],
    demo: 'https://ssy-1.vercel.app/',
    demoLabel: 'ssy-1.vercel.app',
    accentColor: 'text-amber-400 bg-amber-950/40 border-amber-500/30',
    previewType: 'ssy-web',
  },
  {
    id: 'helpnexus',
    title: 'HelpNexus – AI SaaS Support Chatbot',
    category: 'production',
    badge: 'Live AI SaaS',
    role: 'Full Stack Developer',
    icon: <FiMessageSquare className="w-7 h-7 text-pink-400" />,
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'OpenAI API', 'Vector DB', 'PostgreSQL', 'Prisma', 'Stripe'],
    description:
      'An AI-powered customer support chatbot builder SaaS platform. Enables organizations to train custom chatbots on their own knowledge bases (websites, PDFs, documentation) and embed them seamlessly on any web platform.',
    problem: 'Businesses spend excessive support hours answering repetitive questions across websites and docs.',
    solution: 'Built a RAG-based SaaS platform with OpenAI & vector search that embeds via a single script tag.',
    impact: 'Live production AI SaaS with analytics dashboard and Stripe billing.',
    features: [
      'Dynamically trains on websites, documents, and FAQs.',
      'Single-line script integration for custom website widgets.',
      'RAG implementation with OpenAI and semantic vector search.',
      'Analytics dashboard tracking customer queries and agent interactions.',
    ],
    demo: 'https://helpnexus.in/',
    demoLabel: 'helpnexus.in',
    accentColor: 'text-pink-400 bg-pink-950/40 border-pink-500/30',
  },
  {
    id: 'fleet',
    title: 'Fleet Management System',
    category: 'production',
    badge: 'Enterprise Backend',
    role: 'Backend Developer',
    icon: <FiServer className="w-7 h-7 text-cyan-400" />,
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'AWS', 'Samsara', 'Geotab', 'JWT'],
    description:
      'A production-level fleet tracking and management system. Integrated multiple third-party telematics platforms for real-time vehicle GPS data ingestion and processing, and optimized MongoDB schemas for high-volume telemetry.',
    problem: 'High-volume real-time GPS streams from multiple IoT vendors needed unified ingestion and fast querying.',
    solution: 'Built containerized Node.js microservices integrating Samsara & Geotab with optimized MongoDB telemetry schemas.',
    impact: 'Reliable real-time vehicle tracking APIs deployed on AWS with Docker.',
    features: [
      'Real-time vehicle and GPS tracking ingestion.',
      'Designed authorization and contract management microservices.',
      'Containerized services using Docker and deployed on AWS.',
    ],
    accentColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30',
  },
  {
    id: 'university-erp',
    title: 'University ERP Portal',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiLayers className="w-7 h-7 text-purple-400" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Paytm API'],
    description:
      'A comprehensive educational ERP system automating academic administration. Built schemas for student, faculty, and admin roles, designed a responsive frontend dashboard, and integrated secure payment gateways.',
    problem: 'Manual university admissions, academics, and fee collection slowed operations significantly.',
    solution: 'Built full-stack ERP modules with Paytm payment gateway integration and role-based dashboards.',
    impact: 'Saved 40% manual administrative effort across student and faculty workflows.',
    features: [
      'Automated administrative workflows, saving 40% manual effort.',
      'Integrated Paytm Payment Gateway for online fee transactions.',
      'Designed responsive dashboard modules (admissions, academics, fees).',
    ],
    accentColor: 'text-purple-400 bg-purple-950/40 border-purple-500/30',
  },
  {
    id: 'hospital',
    title: 'Hospital Management System',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiLayers className="w-7 h-7 text-emerald-400" />,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    description:
      'A production-grade Hospital Management system with scalable backend APIs. Designed medical record modules and dynamic scheduling systems, securing pages with custom Role-Based Access Control (RBAC).',
    problem: 'Hospitals needed secure, role-separated access for doctors, admins, and support staff.',
    solution: 'Engineered custom JWT/RBAC authorization with appointment scheduling and medical record modules.',
    impact: 'Streamlined patient registration and secure internal clinical workflows.',
    features: [
      'Role-based dashboard views (Admin, Doctor, Support Staff).',
      'Secure appointment scheduling and registration workflows.',
      'Optimized backend schema architectures and custom state handlers.',
    ],
    accentColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30',
  },
  {
    id: 'claims-nidan',
    title: 'Claims Nidan',
    category: 'production',
    badge: 'Backend Platform',
    role: 'Backend Developer',
    icon: <FiFolder className="w-7 h-7 text-yellow-400" />,
    tech: ['Node.js', 'JWT', 'MongoDB', 'Express', 'GitHub'],
    description:
      'A claims management and tracking platform focused on streamlining medical insurance escalations. Designed complete relational MongoDB schemas for file submissions, status changes, and activity logging.',
    problem: 'Insurance claim escalations lacked transparent audit trails and structured file tracking.',
    solution: 'Designed complete backend relations, JWT identity claims, and granular audit logs.',
    impact: 'Clear end-to-end accountability across every medical claim status change.',
    features: [
      'Complete backend design and database relation building.',
      'Robust audit logs capturing file and action tracking.',
      'Secure escalations workflows with JWT identity claims.',
    ],
    accentColor: 'text-yellow-400 bg-yellow-950/40 border-yellow-500/30',
  },
  {
    id: 'cbse-result',
    title: 'CBSE Result Management System',
    category: 'fullstack',
    badge: 'Full Stack',
    role: 'Full Stack Developer',
    icon: <FiAward className="w-7 h-7 text-amber-400" />,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'ExcelJS', 'PDFKit'],
    description:
      'A comprehensive academic results manager for CBSE-affiliated schools. Automates scholastic and co-scholastic marks calculations, grading logic rules, and generates official student report cards.',
    problem: 'Preparing error-free CBSE report cards for hundreds of students took days of manual spreadsheet work.',
    solution: 'Automated CCE grading rules, validated Excel bulk uploads, and PDFKit report card generation.',
    impact: 'Instant print-ready report cards with class and section analytics.',
    features: [
      'Automated CBSE grading engine calculating grade points and CGPA.',
      'Bulk marks uploading via validated Excel sheet parser.',
      'Premium print-ready PDF report card generation.',
      'Analytics dashboards visualizing section and class performance.',
    ],
    accentColor: 'text-amber-400 bg-amber-950/40 border-amber-500/30',
  },
];

/* Stylish native UI Mockups so Spotlight cards look crisp and instant without broken images */
function ProjectPreviewMockup({ type, urlLabel }: { type: ProjectItem['previewType']; urlLabel?: string }) {
  if (type === 'ssy-app') {
    return (
      <div className="relative h-56 sm:h-64 w-full rounded-xl bg-gradient-to-br from-teal-950/80 via-slate-900 to-emerald-950/70 border border-teal-500/20 overflow-hidden flex items-center justify-center gap-4 px-4 pt-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(20,184,166,0.18),transparent_60%)]" />

        {/* Left Phone */}
        <div className="relative w-32 sm:w-36 h-48 sm:h-52 rounded-t-[24px] bg-slate-950 border-t-[5px] border-x-[5px] border-slate-800 shadow-2xl p-2.5 flex flex-col gap-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <div className="w-10 h-1 bg-slate-800 rounded-full mx-auto mb-1" />
          <div className="rounded-xl bg-gradient-to-br from-teal-500/25 to-emerald-500/15 border border-teal-400/20 p-2.5">
            <span className="text-[8px] font-bold uppercase tracking-wider text-teal-300 block">Daily Sadhana</span>
            <span className="text-[11px] font-extrabold text-white block mt-0.5">SSY Wellness</span>
            <div className="mt-2 h-1.5 w-full bg-slate-900/80 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-2">
              <div className="w-3 h-3 rounded-full bg-teal-400/30 mb-1" />
              <div className="h-1.5 w-10 bg-slate-700 rounded" />
              <div className="h-1 w-6 bg-slate-800 rounded mt-1" />
            </div>
            <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-2">
              <div className="w-3 h-3 rounded-full bg-amber-400/30 mb-1" />
              <div className="h-1.5 w-10 bg-slate-700 rounded" />
              <div className="h-1 w-6 bg-slate-800 rounded mt-1" />
            </div>
          </div>
          <div className="mt-auto rounded-lg bg-teal-500/15 border border-teal-500/25 py-1.5 text-center">
            <span className="text-[8px] font-bold text-teal-300">Start Session</span>
          </div>
        </div>

        {/* Right Phone */}
        <div className="relative w-32 sm:w-36 h-48 sm:h-52 rounded-t-[24px] bg-slate-950 border-t-[5px] border-x-[5px] border-slate-800 shadow-2xl p-2.5 flex flex-col gap-2 translate-y-6 group-hover:translate-y-2 transition-transform duration-500">
          <div className="w-10 h-1 bg-slate-800 rounded-full mx-auto mb-1" />
          <span className="text-[9px] font-bold text-slate-300">Five Koshas</span>
          <div className="space-y-1.5">
            {[
              { label: 'Breathwork', width: 'w-4/5', color: 'bg-teal-400' },
              { label: 'Meditation', width: 'w-3/5', color: 'bg-emerald-400' },
              { label: 'Pranayama', width: 'w-full', color: 'bg-amber-400' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-slate-900/90 border border-slate-800 p-1.5">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[8px] font-medium text-slate-300">{item.label}</span>
                  <span className="text-[7px] text-teal-400 font-mono">15m</span>
                </div>
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${item.width} ${item.color} rounded-full`} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto flex justify-around pt-1 border-t border-slate-900">
            <div className="w-3 h-3 rounded bg-teal-400/40" />
            <div className="w-3 h-3 rounded bg-slate-800" />
            <div className="w-3 h-3 rounded bg-slate-800" />
          </div>
        </div>

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 border border-teal-500/30 text-[10px] font-bold text-teal-300 flex items-center gap-1">
          <FiSmartphone className="w-3 h-3" />
          React Native · iOS & Android
        </span>
      </div>
    );
  }

  // Browser Mockup Frame for web projects
  return (
    <div className="relative h-56 sm:h-64 w-full rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col shadow-xl">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="px-3 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-400 truncate max-w-[180px]">
          {urlLabel}
        </div>
        <div className="w-8" />
      </div>

      {/* Browser Viewport UI */}
      <div className="flex-1 p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
        {type === 'studiopage' && (
          <div className="h-full flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.16),transparent_55%)] pointer-events-none" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-cyan-400">StudioPage</span>
                <h4 className="text-sm sm:text-base font-extrabold text-white leading-tight mt-0.5">
                  Websites, Bookings &<br />UPI QR Billing
                </h4>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-right">
                <span className="text-[8px] text-cyan-300 block uppercase">Today</span>
                <span className="text-xs font-extrabold text-white font-mono">₹12,450</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {[
                { label: 'Bookings', val: '24' },
                { label: 'Orders', val: '18' },
                { label: 'UPI Bills', val: '100%' },
              ].map((s) => (
                <div key={s.label} className="rounded-lg bg-slate-900/90 border border-slate-800 p-2">
                  <span className="text-[9px] text-slate-500 block">{s.label}</span>
                  <span className="text-xs font-extrabold text-cyan-300">{s.val}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/25 px-3 py-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-slate-200">Instant Storefront + QR Invoice</span>
              <span className="text-[9px] font-bold text-cyan-300 bg-slate-950/70 px-2 py-0.5 rounded">LIVE</span>
            </div>
          </div>
        )}

        {type === 'simpleschool' && (
          <div className="h-full flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.16),transparent_55%)] pointer-events-none" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">SimpleSchool ERP</span>
                <h4 className="text-sm sm:text-base font-extrabold text-white leading-tight mt-0.5">
                  MPBSE & CBSE Cloud<br />School Management
                </h4>
              </div>
              <div className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[9px] font-bold text-emerald-300">
                QR Verified
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {[
                { label: 'Fee Counter', detail: 'UPI / Cash + Receipt' },
                { label: 'Attendance', detail: 'WhatsApp Parent Alerts' },
                { label: 'Marksheets', detail: 'Bilingual + QR Code' },
                { label: 'Subdomains', detail: 'Private School Portal' },
              ].map((m) => (
                <div key={m.label} className="rounded-lg bg-slate-900/90 border border-slate-800 p-2">
                  <span className="text-[10px] font-bold text-white block">{m.label}</span>
                  <span className="text-[9px] text-emerald-400/90">{m.detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'ssy-web' && (
          <div className="h-full flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(245,158,11,0.2),transparent_60%)] pointer-events-none" />
            <div className="text-center pt-1">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[8px] font-bold uppercase tracking-widest text-amber-300">
                Siddha Samadhi Yog
              </span>
              <h4 className="text-base sm:text-lg font-extrabold text-white leading-tight mt-2">
                Science of Silence Yoga
              </h4>
              <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto">
                Ancient Brahmopadesam wisdom by Guruji Shri Rishi Prabhakar
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {['Five Koshas', 'AMC · BST', 'TTC Programs'].map((pill) => (
                <div
                  key={pill}
                  className="rounded-lg bg-slate-900/80 border border-amber-500/20 py-2 px-1 text-center text-[9px] font-bold text-amber-200"
                >
                  {pill}
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[9px] font-extrabold">
                Custom Designed UI
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-[9px] font-semibold">
                Deployed on Vercel
              </span>
            </div>
          </div>
        )}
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
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/60">
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto pt-2">
            Explore live SaaS products, cloud ERP systems, React Native mobile apps, and custom-designed websites — click any spotlight project for a full case study & live preview.
          </p>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* SPOTLIGHT SHOWCASE (TOP 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {spotlightProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 rounded-2xl glass-card relative group flex flex-col justify-between hover:border-cyan-500/35"
            >
              <div>
                {/* Visual Preview Mockup */}
                <div
                  onClick={() => openModal(project, 'overview')}
                  className="cursor-pointer mb-6"
                >
                  <ProjectPreviewMockup
                    type={project.previewType}
                    urlLabel={project.demoLabel}
                  />
                </div>

                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold text-purple-300/90">
                        {project.role}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full border ${project.accentColor}`}>
                    {project.badge}
                  </span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-md text-cyan-300 bg-cyan-950/40 border border-cyan-900/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-900">
                <button
                  onClick={() => openModal(project, 'overview')}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-xs font-bold text-white transition-all cursor-pointer"
                >
                  <FiEye className="w-4 h-4 text-cyan-400" />
                  <span>View Case Study</span>
                </button>

                {project.demo && (
                  <>
                    <button
                      onClick={() => openModal(project, 'live')}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-950/40 hover:bg-purple-600/30 border border-purple-500/30 text-xs font-bold text-purple-300 hover:text-white transition-all cursor-pointer"
                      title="Preview live inside modal"
                    >
                      <FiMonitor className="w-4 h-4" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 text-xs font-bold transition-all"
                      title={`Open ${project.demoLabel} in new tab`}
                    >
                      <span>Live</span>
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* OTHER PRODUCTION & FULL-STACK PROJECTS */}
        <div className="pt-8 border-t border-slate-900">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold tracking-widest text-purple-400 uppercase flex items-center gap-1.5">
                <FiStack className="w-3.5 h-3.5" />
                More Engineering Work
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
                Production & <span className="text-cyan-400">Full-Stack</span> Systems
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredOtherProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                  key={project.id}
                  className="p-6 rounded-2xl glass-card flex flex-col justify-between hover:border-cyan-500/30 group"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-4">
                      <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                        {project.icon}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${project.accentColor}`}>
                          {project.badge}
                        </span>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-slate-900 hover:bg-cyan-500 text-slate-300 hover:text-slate-950 rounded-lg border border-slate-800 transition-colors"
                            title={`Visit ${project.demoLabel}`}
                          >
                            <FiExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <h4 className="text-lg font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-[11px] font-semibold text-purple-300/90 mt-0.5 mb-3">
                      {project.role}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-slate-900">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[10px] font-mono rounded text-cyan-400 bg-cyan-950/40 border border-cyan-900/30"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-2 py-0.5 text-[10px] font-mono rounded text-slate-400 bg-slate-900 border border-slate-800">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => openModal(project, 'overview')}
                      className="text-xs font-bold text-slate-300 hover:text-cyan-400 inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Read Details</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* CASE STUDY & LIVE PREVIEW MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] bg-[#0b0f19] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-slate-800/80 bg-slate-950/70">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    {selectedProject.icon}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                        {selectedProject.title}
                      </h3>
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${selectedProject.accentColor}`}>
                        {selectedProject.badge}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-purple-300 mt-0.5">
                      Role: {selectedProject.role}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Tabs (when live demo exists) */}
              {selectedProject.demo && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b border-slate-800/80 bg-slate-950/40">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setModalTab('overview')}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        modalTab === 'overview'
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      Case Study
                    </button>
                    <button
                      onClick={() => setModalTab('live')}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                        modalTab === 'live'
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      <FiMonitor className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </button>
                  </div>

                  {modalTab === 'live' && (
                    <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
                      <button
                        onClick={() => setViewport('desktop')}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                          viewport === 'desktop' ? 'bg-slate-700 text-white' : 'text-slate-400'
                        }`}
                      >
                        <FiMonitor className="w-3 h-3" /> Desktop
                      </button>
                      <button
                        onClick={() => setViewport('mobile')}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                          viewport === 'mobile' ? 'bg-slate-700 text-white' : 'text-slate-400'
                        }`}
                      >
                        <FiSmartphone className="w-3 h-3" /> Mobile
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {modalTab === 'live' && selectedProject.demo ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <span>
                        Interactive preview of <strong className="text-cyan-400">{selectedProject.demoLabel}</strong>
                        {' '}(if a site restricts embedding, use the button to open it directly).
                      </span>
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:underline font-bold"
                      >
                        Open in New Tab <FiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="w-full flex justify-center bg-slate-950 rounded-xl border border-slate-800 p-2 sm:p-4">
                      <iframe
                        src={selectedProject.demo}
                        title={`${selectedProject.title} Live Preview`}
                        className={`rounded-lg bg-white border border-slate-700 transition-all duration-300 ${
                          viewport === 'mobile' ? 'w-[375px] h-[520px]' : 'w-full h-[500px]'
                        }`}
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400">The Problem</span>
                        <p className="text-xs text-slate-300 leading-relaxed">{selectedProject.problem}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">What I Built</span>
                        <p className="text-xs text-slate-300 leading-relaxed">{selectedProject.solution}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Impact</span>
                        <p className="text-xs text-slate-300 leading-relaxed">{selectedProject.impact}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Key Features & Highlights
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedProject.features.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-850 text-xs text-slate-200"
                          >
                            <FiCheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-xs font-mono font-semibold rounded-md text-cyan-300 bg-cyan-950/40 border border-cyan-900/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Modal Footer CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-t border-slate-800/80 bg-slate-950/70">
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white transition-all"
                >
                  Want something similar? Let&apos;s talk →
                </a>
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 text-xs font-bold transition-all"
                  >
                    <span>Visit {selectedProject.demoLabel || 'Live Site'}</span>
                    <FiExternalLink className="w-4 h-4" />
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
