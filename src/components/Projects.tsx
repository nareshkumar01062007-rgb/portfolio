import { motion } from "motion/react";
import { Code, Github, ExternalLink, HelpCircle } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { useState } from "react";

export default function Projects() {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <Code size={13} />
            <span>Featured Work</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            My Projects
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            A selective showcase of real websites built with modern standards and clean architectures.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl overflow-hidden bg-slate-900/40 border border-slate-900 hover:border-slate-800 shadow-xl group transition-all duration-300 hover:bg-slate-900/60 flex flex-col justify-between h-full"
              id={`project-card-${project.id}`}
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-slate-900 flex items-center justify-center">
                  {!imgErrors[project.id] ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                    />
                  ) : (
                    // Customized high-contrast fallback background with code elements
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900 relative px-6 text-center">
                      <div className="absolute inset-0 bg-neon-grid opacity-15" />
                      <div className="w-12 h-12 rounded-xl bg-blue-950/50 border border-blue-900/30 flex items-center justify-center text-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300">
                        <Code size={22} />
                      </div>
                      <span className="font-display font-semibold text-white group-hover:text-blue-400 transition-colors duration-200">
                        {project.title}
                      </span>
                      <span className="font-mono text-[9px] text-slate-500 mt-1 uppercase tracking-widest">
                        Preview Coming Soon
                      </span>
                    </div>
                  )}
                  {/* Category Accent */}
                  <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-800 text-[10px] text-blue-400 font-mono uppercase tracking-wider">
                    {project.id === "personal-portfolio" ? "Featured" : "Client Work"}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-blue-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 font-sans text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-slate-950 text-slate-400 font-mono text-[10px] border border-slate-900"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions Area */}
              <div className="p-6 pt-0 border-t border-slate-950/40 mt-4">
                <div className="flex items-center space-x-3 pt-4">
                  {/* GitHub Action */}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 text-xs font-semibold font-display transition-all"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-slate-950/40 border border-slate-900/40 text-slate-600 text-xs font-semibold font-display cursor-not-allowed"
                      title="Source code is private for this client project"
                    >
                      <Github size={14} />
                      <span>Private</span>
                    </button>
                  )}

                  {/* Live Demo Action */}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold font-display transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] cursor-pointer"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-slate-950/40 border border-slate-900/40 text-slate-600 text-xs font-semibold font-display cursor-not-allowed"
                      title="Live link will be configured once deployed"
                    >
                      <ExternalLink size={14} />
                      <span>Soon</span>
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
