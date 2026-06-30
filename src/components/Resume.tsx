import { motion } from "motion/react";
import { FileText, Download, ExternalLink, Briefcase, GraduationCap, Award, Mail, Phone, MapPin } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCE, EDUCATION, ACHIEVEMENTS, SKILLS } from "../data/portfolioData";

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-slate-900/60">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[110px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <FileText size={13} />
            <span>Interactive CV</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Curriculum Vitae
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Quickly download or view my full professional background, credentials, and achievements.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        {/* Buttons and Resume Viewer Frame */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Action buttons */}
          <div className="flex flex-wrap justify-center items-center gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-display font-semibold text-white text-sm shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-200 hover:-translate-y-0.5 flex items-center space-x-2"
              id="resume-view-btn"
            >
              <ExternalLink size={16} />
              <span>View Resume PDF</span>
            </a>

            <a
              href="/resume.pdf"
              download="Naresh_Kumar_Resume.pdf"
              className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 font-display font-semibold text-slate-300 hover:text-white text-sm transition-all duration-200 hover:-translate-y-0.5 flex items-center space-x-2"
              id="resume-download-btn"
            >
              <Download size={16} />
              <span>Download Resume PDF</span>
            </a>
          </div>

          {/* Interactive Resume Card (Realistic Visual Resume) */}
          <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            {/* Top decorative gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-400" />
            
            {/* Header block */}
            <div className="border-b border-slate-900 pb-8 flex flex-col md:flex-row md:justify-between md:items-start gap-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="font-mono text-sm text-blue-400 font-medium uppercase tracking-wider mt-1">
                  {PERSONAL_INFO.title}
                </p>
              </div>

              {/* Contact block */}
              <div className="space-y-2 text-xs sm:text-sm font-sans text-slate-400">
                <div className="flex items-center space-x-2.5">
                  <Mail size={14} className="text-blue-500 shrink-0" />
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Phone size={14} className="text-blue-500 shrink-0" />
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-white transition-colors">
                    +91 {PERSONAL_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-2.5">
                  <MapPin size={14} className="text-blue-500 shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Resume Details grids */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8">
              
              {/* Left Column (8/12) */}
              <div className="md:col-span-8 space-y-8">
                {/* Summary */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-slate-100 uppercase text-xs tracking-wider border-b border-slate-900 pb-2">
                    Professional Summary
                  </h4>
                  <p className="text-slate-400 font-sans text-xs sm:text-sm leading-relaxed">
                    {PERSONAL_INFO.summary}
                  </p>
                </div>

                {/* Experience */}
                <div className="space-y-4">
                  <h4 className="font-display font-bold text-slate-100 uppercase text-xs tracking-wider border-b border-slate-900 pb-2">
                    Experience
                  </h4>
                  {EXPERIENCE.map((exp, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                        <div>
                          <h5 className="font-display font-bold text-sm sm:text-base text-slate-200">
                            {exp.role}
                          </h5>
                          <p className="text-xs text-blue-400 font-medium font-display">{exp.company}</p>
                        </div>
                        <span className="font-mono text-[11px] text-slate-500">{exp.duration}</span>
                      </div>
                      <ul className="space-y-2 pl-4 list-disc list-outside text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="pl-1">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div className="space-y-4">
                  <h4 className="font-display font-bold text-slate-100 uppercase text-xs tracking-wider border-b border-slate-900 pb-2">
                    Education
                  </h4>
                  {EDUCATION.map((edu, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                        <div>
                          <h5 className="font-display font-bold text-sm sm:text-base text-slate-200">
                            {edu.degree}
                          </h5>
                          <p className="text-xs text-blue-400 font-medium font-display">{edu.institution}</p>
                        </div>
                        <span className="font-mono text-[11px] text-slate-500">{edu.duration}</span>
                      </div>
                      {edu.details && (
                        <p className="text-slate-400 text-xs leading-relaxed mt-2 pl-2 border-l border-slate-900">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (4/12) */}
              <div className="md:col-span-4 space-y-8 md:border-l md:border-slate-900 md:pl-6">
                
                {/* Tech Skills */}
                <div className="space-y-4">
                  <h4 className="font-display font-bold text-slate-100 uppercase text-xs tracking-wider border-b border-slate-900 pb-2">
                    Skills
                  </h4>
                  <div className="space-y-3.5">
                    {SKILLS.map((grp, gIdx) => (
                      <div key={gIdx} className="space-y-1">
                        <span className="text-[9px] uppercase font-mono text-blue-400 block font-semibold tracking-wider">{grp.category}</span>
                        <div className="flex flex-wrap gap-1">
                          {grp.items.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 font-sans text-xs border border-slate-850"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Awards */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-slate-100 uppercase text-xs tracking-wider border-b border-slate-900 pb-2">
                    Achievements
                  </h4>
                  <ul className="space-y-3 text-slate-400 text-xs leading-relaxed font-sans">
                    {ACHIEVEMENTS.map((ach, index) => (
                      <li key={index} className="space-y-0.5 border-b border-slate-900 pb-2 last:border-0 last:pb-0">
                        <span className="font-semibold text-slate-300 block">{ach.title}</span>
                        <span className="text-slate-500 block text-[11px]">{ach.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>

          <p className="text-center font-mono text-[10px] text-slate-500">
            Note: Place your PDF file at `/public/resume.pdf` to make the view/download button launch your original resume.
          </p>

        </div>
      </div>
    </section>
  );
}
