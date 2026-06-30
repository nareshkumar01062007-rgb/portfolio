import { motion } from "motion/react";
import { BookOpen, ShieldCheck, Check } from "lucide-react";
import { SKILLS } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Background radial highlight */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <BookOpen size={13} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            My Toolbox & Skills
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Highly focused core web standards, artificial intelligence engineering, and team alignment methods.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skillGroup, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 shadow-md group transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display font-semibold text-white border-b border-slate-800 pb-3 mb-4 text-base tracking-wide text-blue-400 group-hover:text-blue-300 transition-colors duration-200">
                  {skillGroup.category}
                </h3>
                
                <ul className="space-y-3">
                  {skillGroup.items.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center space-x-2.5 text-slate-300 group/item">
                      <div className="w-5 h-5 rounded-full bg-blue-950/40 border border-blue-900/40 flex items-center justify-center text-blue-400 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors duration-200 shrink-0">
                        <Check size={12} />
                      </div>
                      <span className="font-sans text-sm tracking-wide text-slate-300 group-hover/item:text-white transition-colors duration-200">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick bottom line indicator */}
              <div className="mt-6 pt-3 border-t border-slate-900 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Verified</span>
                <ShieldCheck size={12} className="text-blue-500/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
