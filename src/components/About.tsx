import { motion } from "motion/react";
import { User, ShieldCheck, Cpu, Laptop, Rocket } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function About() {
  const highlights = [
    {
      icon: Cpu,
      title: "AI & ML Driven",
      description: "Applying Machine Learning theories to craft smarter web platforms, automated interfaces, and interactive software modules."
    },
    {
      icon: Laptop,
      title: "Frontend Craftsmanship",
      description: "Expertise in structuring responsive, fast-loading, semantic layouts using modern web languages and design practices."
    },
    {
      icon: ShieldCheck,
      title: "Professional Standards",
      description: "Writing clean, modular, and maintainable code with diligent testing and timely milestone delivery."
    },
    {
      icon: Rocket,
      title: "Fast-Paced Learning",
      description: "Continuously assimilating modern framework changes, API standards, and developer tooling to stay at the cutting edge."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-slate-900/60">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <User size={13} />
            <span>About Me</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            My Journey & Mission
          </h2>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-slate-100 leading-snug">
              Bridging the gap between intelligent computing and clean web interfaces.
            </h3>
            
            <p className="text-slate-400 font-sans leading-relaxed text-sm sm:text-base">
              I am a specialized <strong>{PERSONAL_INFO.title}</strong> and a dedicated <strong>B.Tech Artificial Intelligence and Machine Learning</strong> student at <strong>Rajalakshmi Engineering College</strong>. My educational trajectory equips me with deep analytical modeling and algorithm design principles, which I apply directly to resolve development bottlenecks.
            </p>

            <p className="text-slate-400 font-sans leading-relaxed text-sm sm:text-base">
              During my recent professional internship as a <strong>Web Development Intern at Prodigy InfoTech</strong>, I successfully delivered multiple responsive frontend interfaces, applied targeted debugging patterns to layout glitches, and optimized user experience across three main customer-facing websites. My development philosophy focuses on performance-first clean design, cross-device layout consistency, and seamless client interactions.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                <span className="block text-3xl font-bold font-display text-blue-400">3+</span>
                <span className="block text-xs font-mono text-slate-500 uppercase mt-1">Responsive Projects</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                <span className="block text-3xl font-bold font-display text-blue-400">95.6%</span>
                <span className="block text-xs font-mono text-slate-500 uppercase mt-1">HSC board score</span>
              </div>
            </div>
          </div>

          {/* Highlights Grid Column */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 shadow-md flex flex-col justify-between group transition-all duration-300 hover:bg-slate-900/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-900/30 flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-200 group-hover:text-white transition-colors duration-200">
                      {item.title}
                    </h4>
                    <p className="text-slate-500 text-xs font-sans mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
