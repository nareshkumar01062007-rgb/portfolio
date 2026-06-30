import { motion } from "motion/react";
import { GraduationCap, Briefcase, Calendar, MapPin, Award, CheckCircle2 } from "lucide-react";
import { EXPERIENCE, EDUCATION, ACHIEVEMENTS } from "../data/portfolioData";

export default function ExperienceEducation() {
  return (
    <section id="experience-education" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-slate-900/60">
      {/* Background ambient orbs */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-indigo-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <GraduationCap size={13} />
            <span>My Background</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Education, Experience & Achievements
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            The professional milestones, academic rigor, and honors that drive my expertise.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Experience & Education Timelines (Left Column - 7/12) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Experience Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2.5 text-white">
                <div className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400">
                  <Briefcase size={16} />
                </div>
                <h3 className="font-display font-bold text-xl">Work Experience</h3>
              </div>

              <div className="space-y-6 pl-2">
                {EXPERIENCE.map((exp, index) => (
                  <div
                    key={index}
                    className="relative pl-6 border-l border-slate-800 space-y-3 last:border-0"
                  >
                    {/* Circle Node */}
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-slate-950" />
                    
                    <div>
                      <h4 className="font-display font-bold text-base sm:text-lg text-slate-100">
                        {exp.role}
                      </h4>
                      <p className="font-display font-medium text-sm text-blue-400">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{exp.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{exp.location}</span>
                      </span>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start space-x-2 text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                          <CheckCircle2 size={13} className="text-blue-500/80 mt-1 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2.5 text-white">
                <div className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400">
                  <GraduationCap size={16} />
                </div>
                <h3 className="font-display font-bold text-xl">Education</h3>
              </div>

              <div className="space-y-6 pl-2">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={index}
                    className="relative pl-6 border-l border-slate-800 space-y-3"
                  >
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-slate-950" />
                    
                    <div>
                      <h4 className="font-display font-bold text-base sm:text-lg text-slate-100">
                        {edu.degree}
                      </h4>
                      <p className="font-display font-medium text-sm text-blue-400">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{edu.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{edu.location}</span>
                      </span>
                    </div>

                    {edu.details && (
                      <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Achievements Grid (Right Column - 5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2.5 text-white mb-6">
              <div className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400">
                <Award size={16} />
              </div>
              <h3 className="font-display font-bold text-xl">Honors & Achievements</h3>
            </div>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-slate-900/40 border border-slate-900 hover:border-slate-800/80 group transition-all duration-300"
                >
                  <h4 className="font-display font-semibold text-slate-100 group-hover:text-blue-400 transition-colors duration-200 text-sm sm:text-base">
                    {ach.title}
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm font-sans mt-2 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
