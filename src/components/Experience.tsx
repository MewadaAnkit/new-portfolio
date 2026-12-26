const experiences = [
  {
    period: '08/2025 – 10/2026',
    role: 'Backend Developer',
    company: 'Infinity Genesis Technology (IG Techso)',
    location: 'Indore, India',
    bullets: [
      'Developed scalable REST APIs and microservices using Node.js, Express.js, and TypeScript for RENO FMS, a production fleet management platform.',
      'Integrated 3 telematics platforms (Samsara, Geotab, Protab) for real-time GPS tracking and fleet data processing.',
      'Designed MongoDB schemas, indexes, and aggregation pipelines for high-volume vehicle tracking data.',
      'Implemented JWT authentication and RBAC; deployed Dockerized services on AWS EC2 and S3.',
    ],
  },
  {
    period: '10/2023 – 06/2025',
    role: 'Full Stack Developer',
    company: 'Sri Satya Sai University of Technology and Medical Science',
    location: 'Sehore, India',
    bullets: [
      'Developed a full-stack university ERP (MERN + MySQL) serving 3,000+ students.',
      'Built React.js interfaces and REST APIs for admissions, attendance, academics, and fee management workflows.',
      'Designed MongoDB and MySQL schemas with validation and transactions for student, faculty, and admin records.',
      'Integrated Paytm gateway handling approx. INR 40 lakh in online fee payments; performed API testing.',
    ],
  },
  {
    period: '07/2023 – 09/2023',
    role: 'Backend Developer Intern',
    company: 'Content Ketchup',
    location: 'Remote',
    bullets: [
      'Designed and developed REST APIs handling 1M+ requests per month.',
      'Implemented secure user authentication and authorization using JSON Web Tokens (JWT).',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Experience
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-50">
            Where I&apos;ve worked.
          </h2>
        </div>

        <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            >
              {/* Date & Location */}
              <div className="md:col-span-4 space-y-1">
                <div className="text-sm font-mono text-zinc-300">{exp.period}</div>
                <div className="text-xs text-zinc-500">{exp.location}</div>
              </div>

              {/* Role & Impact */}
              <div className="md:col-span-8">
                <h3 className="text-lg font-semibold text-zinc-100">{exp.role}</h3>
                <p className="text-sm text-zinc-400 mt-0.5">{exp.company}</p>
                <ul className="mt-4 space-y-2.5">
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="text-sm text-zinc-400 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-zinc-600"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
