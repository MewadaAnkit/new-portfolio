const skillGroups = [
  {
    title: 'MERN & Languages',
    items: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'Python'],
  },
  {
    title: 'Frontend & Mobile',
    items: ['React Native', 'Next.js', 'Redux', 'Vite', 'Tailwind CSS', 'HTML5 & CSS3', 'Responsive Web Design', 'UI/UX Design'],
  },
  {
    title: 'Backend & Real-Time',
    items: ['RESTful APIs', 'Microservices', 'MVC Architecture', 'Socket.io', 'WebSockets', 'Swagger / OpenAPI'],
  },
  {
    title: 'Databases & Caching',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL', 'Redis', 'Indexing', 'Aggregation Pipelines', 'Transactions'],
  },
  {
    title: 'Security & Auth',
    items: ['JWT', 'OAuth 2.0', 'RBAC', 'bcrypt', '2FA', 'Helmet', 'Rate Limiting'],
  },
  {
    title: 'Cloud, DevOps & Tools',
    items: ['AWS (EC2, S3, Lambda)', 'Docker', 'Nginx', 'PM2', 'GitHub Actions', 'CI/CD', 'Git', 'Stripe', 'Paytm', 'OpenAI API', 'Qdrant', 'Cloudinary', 'Electron.js'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Technical Skills
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-50">
            Tools &amp; technologies I ship with.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="surface-card rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-semibold text-zinc-100">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
