import { motion } from "motion/react";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";
import { useState } from "react";

export default function Certificates() {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Background glow orb */}
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <Award size={13} />
            <span>Credentials</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Certifications & Licenses
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Officially verified achievements proving proficiency in computer programming and artificial intelligence tools.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl overflow-hidden bg-slate-900/40 border border-slate-900 hover:border-slate-800 shadow-xl group transition-all duration-300 hover:bg-slate-900/60 flex flex-col justify-between h-full"
              id={`cert-card-${cert.id}`}
            >
              <div>
                {/* Certificate Visual representation */}
                <div className="relative aspect-[4/3] bg-slate-950 border-b border-slate-900 overflow-hidden flex items-center justify-center">
                  {!imgErrors[cert.id] && cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(cert.id)}
                    />
                  ) : (
                    // Incredibly premium SVG-based placeholder certificate
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-slate-950 to-slate-900 relative">
                      <div className="absolute inset-0 bg-neon-grid opacity-10" />
                      
                      {/* Top ribbon decor */}
                      <div className="flex justify-between items-start z-10">
                        <span className="font-mono text-[9px] text-blue-500 tracking-wider">GUVI ACCREDITED</span>
                        <ShieldCheck size={18} className="text-blue-500" />
                      </div>

                      {/* Main certificate seal */}
                      <div className="flex flex-col items-center text-center py-2 z-10">
                        <div className="w-10 h-10 rounded-full bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400 mb-2">
                          <Award size={18} />
                        </div>
                        <h4 className="font-display font-semibold text-white text-xs sm:text-sm px-2 line-clamp-2">
                          {cert.name}
                        </h4>
                      </div>

                      {/* Lower meta */}
                      <div className="flex justify-between items-end border-t border-slate-900/60 pt-2 z-10">
                        <div>
                          <span className="block text-[8px] font-mono text-slate-500 uppercase">Issuer</span>
                          <span className="block text-[10px] font-display font-medium text-slate-300">{cert.issuer}</span>
                        </div>
                        {cert.credentialId && (
                          <div className="text-right">
                            <span className="block text-[8px] font-mono text-slate-500 uppercase">ID</span>
                            <span className="block text-[9px] font-mono text-slate-400">{cert.credentialId}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Info block */}
                <div className="p-6 space-y-2">
                  <span className="text-[10px] text-blue-400 font-mono tracking-wider uppercase bg-blue-950/30 px-2 py-0.5 rounded-md border border-blue-900/20 inline-block">
                    {cert.issuer}
                  </span>
                  <h3 className="font-display font-bold text-base text-white group-hover:text-blue-400 transition-colors duration-200">
                    {cert.name}
                  </h3>
                  {cert.credentialId && (
                    <p className="text-slate-500 font-mono text-xs">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0 mt-2">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 text-xs font-semibold font-display transition-all hover:border-blue-900/60"
                  id={`verify-btn-${cert.id}`}
                >
                  <ExternalLink size={13} />
                  <span>Verify Certificate</span>
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
