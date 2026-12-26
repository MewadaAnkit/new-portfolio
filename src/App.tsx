import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import Experience from './components/Experience';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import ParticlesBg from './components/ParticlesBg';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-zinc-100 selection:text-zinc-950 overflow-x-hidden">
      <ParticlesBg />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Services />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Ankit Mewada. Designed &amp; built with React and TypeScript.</p>
          <div className="flex items-center gap-6">
            <a href="#projects" className="hover:text-zinc-100 transition-colors">Work</a>
            <a href="#services" className="hover:text-zinc-100 transition-colors">Services</a>
            <a href="#experience" className="hover:text-zinc-100 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-zinc-100 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
