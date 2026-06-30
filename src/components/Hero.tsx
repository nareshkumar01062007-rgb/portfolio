import { motion } from "motion/react";
import { ArrowDown, Mail, Github, Linkedin, MessageCircle, FileText, Send, Instagram } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { useState } from "react";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-neon-grid"
    >
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content (Left) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-950/40 border border-blue-900/40 text-blue-400 text-xs font-mono tracking-wider uppercase"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Available for Freelance & Internships</span>
            </motion.div>

            <div className="space-y-3">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-mono text-sm tracking-widest text-slate-400 uppercase"
              >
                Welcome to my digital space
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none"
              >
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                  {PERSONAL_INFO.name}
                </span>
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="font-display font-medium text-xl sm:text-2xl text-slate-300 tracking-wide"
              >
                {PERSONAL_INFO.title}
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              {PERSONAL_INFO.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={() => handleScrollTo("contact")}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-display font-semibold text-white text-sm shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-200 hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
                id="hero-hire-me"
              >
                <Send size={16} />
                <span>Hire Me</span>
              </button>

              <button
                onClick={() => handleScrollTo("projects")}
                className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 font-display font-semibold text-slate-300 hover:text-white text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                id="hero-view-projects"
              >
                View Projects
              </button>

              <a
                href="/resume.pdf"
                download="Naresh_Kumar_Resume.pdf"
                className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 font-display font-semibold text-slate-300 hover:text-white text-sm transition-all duration-200 hover:-translate-y-0.5 flex items-center space-x-2"
                id="hero-download-resume"
              >
                <FileText size={16} />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => handleScrollTo("contact")}
                className="px-6 py-3.5 rounded-xl bg-slate-950 border border-blue-900/40 text-blue-400 font-display font-semibold text-sm hover:bg-blue-950/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                id="hero-contact-me"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start space-x-5 pt-6"
            >
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white hover:scale-110 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 hover:scale-110 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={PERSONAL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-pink-500 hover:scale-110 transition-all"
                aria-label="Instagram Profile"
              >
                <Instagram size={20} />
              </a>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-green-400 hover:scale-110 transition-all"
                aria-label="WhatsApp Enquiries"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-slate-400 hover:text-red-400 hover:scale-110 transition-all"
                aria-label="Email Address"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </div>

          {/* Profile Photo Area (Right) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring", damping: 15 }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
            >
              {/* Outer Decorative Rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 animate-spin-slow opacity-15 blur-lg pointer-events-none" style={{ animationDuration: '15s' }} />
              <div className="hidden sm:block absolute -inset-4 rounded-3xl border border-blue-900/30 pointer-events-none" />
              <div className="hidden sm:block absolute -inset-8 rounded-3xl border border-indigo-950/20 pointer-events-none" />

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-blue-500 rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-blue-500 rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-blue-500 rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-br-xl" />

              {/* Profile Image Container */}
              <div className="absolute inset-4 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl group">
                {!imgError ? (
                  <img
                    src="/profile.jpg"
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  // Elegant vector illustration fallback matching the photo's appearance
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-center px-6 relative overflow-hidden">
                    {/* Glowing grid and accents inside placeholder */}
                    <div className="absolute inset-0 bg-neon-grid opacity-20" />
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-2xl" />
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-2xl" />
                    
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-display font-bold shadow-[0_0_30px_rgba(59,130,246,0.3)] mb-4 z-10 transition-transform group-hover:scale-105 duration-300">
                      NK
                    </div>
                    
                    <h3 className="font-display font-semibold text-lg text-white z-10">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="font-mono text-xs text-blue-400 mt-1 z-10">
                      {PERSONAL_INFO.title}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono mt-4 border border-slate-900 rounded-md px-3 py-1 z-10 bg-slate-900/40">
                      /public/profile.jpg
                    </p>
                  </div>
                )}

                {/* Floating interactive UI elements */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800/60 p-3 rounded-xl flex items-center justify-between shadow-xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div>
                    <span className="block text-xs font-semibold text-white">Naresh Kumar R J</span>
                    <span className="block text-[10px] text-blue-400 font-mono">B.Tech AIML Student</span>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center pt-16">
          <button
            onClick={() => handleScrollTo("about")}
            className="flex flex-col items-center space-y-2 text-slate-500 hover:text-blue-400 transition-colors duration-200 cursor-pointer"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">Explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </button>
        </div>
      </div>
    </section>
  );
}
