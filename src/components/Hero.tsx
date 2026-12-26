import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowRight, FiLayers, FiDownload } from 'react-icons/fi';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background Neon Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse duration-[8000ms]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Text details */}
        <div className="flex-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/40 border border-cyan-800/40">
              Open to Full-Time & Freelance Work
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight"
          >
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 text-glow-cyan">
              Ankit Mewada
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl text-slate-400 font-medium h-[40px]"
          >
            I am a{' '}
            <span className="text-white border-b-2 border-purple-500 pb-1 font-semibold">
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',
                  1500,
                  'React Native Developer',
                  1500,
                  'MERN & Backend Specialist',
                  1500,
                  'UI/UX & Web Designer',
                  1500,
                  'Docker & AWS Engineer',
                  1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-slate-400 max-w-xl text-base sm:text-lg leading-relaxed mx-auto md:mx-0"
          >
            Building live SaaS products, cloud ERP systems, React Native mobile apps, and custom-designed websites.
            Currently engineering real-time IoT vehicle telematics APIs at IG Techso.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] active:translate-y-0"
            >
              <span>View Projects</span>
              <FiArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/Ankit_Mewada_Resume.pdf"
              download="Ankit_Mewada_Resume.pdf"
              className="w-full sm:w-auto px-7 py-4 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-purple-500/50 text-slate-100 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
            >
              <FiDownload className="w-5 h-5 text-purple-400" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-7 py-4 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/50 text-slate-100 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
            >
              <span>Get in Touch</span>
              <FiLayers className="w-5 h-5 text-cyan-400" />
            </a>
          </motion.div>
        </div>

        {/* Right side animated floating UI representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 flex justify-center items-center w-full max-w-[400px] md:max-w-none"
        >
          <div className="relative w-full aspect-square max-w-[400px] flex items-center justify-center">
            {/* Pulsing ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/20 animate-spin duration-[20s]" />
            <div className="absolute inset-8 rounded-full border border-purple-500/20 animate-spin duration-[15s] reverse" />

            {/* Glowing Center Graphic */}
            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-72 h-72 rounded-3xl bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 border border-slate-800 flex flex-col justify-between p-6 glass box-glow-cyan"
            >
              {/* Header */}
              <div className="flex justify-between items-center">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs text-slate-500 font-mono">portfolio.tsx</span>
              </div>

              {/* Code snippet style content */}
              <div className="font-mono text-left space-y-2 text-xs md:text-sm text-slate-300">
                <p className="text-purple-400">const <span className="text-cyan-400">developer</span> = &#123;</p>
                <p className="pl-4">name: <span className="text-emerald-400">"Ankit Mewada"</span>,</p>
                <p className="pl-4">role: <span className="text-emerald-400">"Full Stack"</span>,</p>
                <p className="pl-4">experience: <span className="text-yellow-500">"3+ Years"</span>,</p>
                <p className="pl-4">tech: [<span className="text-cyan-300">"MERN", "React Native", "AWS"</span>]</p>
                <p className="text-purple-400">&#125;;</p>
              </div>

              {/* Status bar */}
              <div className="flex justify-between items-center text-xs border-t border-slate-800 pt-3">
                <span className="text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Ready to code
                </span>
                <span className="text-slate-500 font-semibold uppercase">MERN Stack</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
        <a href="#about" className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors">
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll Down</span>
          <div className="w-[24px] h-[40px] rounded-full border-2 border-slate-600 flex justify-center p-1.5">
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
