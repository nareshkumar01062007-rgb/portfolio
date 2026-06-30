import { Mail, Phone, MapPin, Github, Linkedin, MessageSquare, ArrowUp, Instagram } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer() {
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

  const links = [
    { label: "Home", target: "hero" },
    { label: "About", target: "about" },
    { label: "Skills", target: "skills" },
    { label: "Services", target: "services" },
    { label: "Projects", target: "projects" },
    { label: "Experience", target: "experience-education" },
    { label: "Certificates", target: "certificates" },
    { label: "Contact", target: "contact" }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Logo / Branding Info (5/12) */}
          <div className="md:col-span-5 space-y-4">
            <button
              onClick={() => handleScrollTo("hero")}
              className="flex items-center space-x-2 text-left group"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-display font-bold text-white text-lg transition-all duration-300 group-hover:bg-blue-500">
                NK
              </div>
              <div>
                <span className="block font-display font-bold text-base leading-none text-white group-hover:text-blue-400 transition-colors duration-200">
                  {PERSONAL_INFO.name}
                </span>
                <span className="block font-mono text-[9px] text-slate-500">
                  {PERSONAL_INFO.title}
                </span>
              </div>
            </button>
            <p className="text-slate-500 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
              Creating high-performance, modern, responsive websites optimized for seamless client experiences and client client conversions.
            </p>
          </div>

          {/* Quick Links Column (3/12) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-slate-400">Quick Links</h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {links.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleScrollTo(link.target)}
                    className="font-sans text-xs text-slate-500 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Social Links (4/12) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-slate-400">Find Me Online</h4>
            <div className="flex items-center space-x-4">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 hover:border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 hover:border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={PERSONAL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 hover:border-slate-800 flex items-center justify-center text-slate-400 hover:text-pink-500 transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram size={16} />
              </a>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 hover:border-slate-800 flex items-center justify-center text-slate-400 hover:text-green-400 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare size={16} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-850 hover:border-slate-800 flex items-center justify-center text-slate-400 hover:text-red-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
            
            <p className="text-[11px] font-mono text-slate-500">
              Chennai, Tamil Nadu, India
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900/60 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-slate-600">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          
          {/* Scroll to Top button */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer flex items-center space-x-1 font-mono text-[10px]"
          >
            <span>Back to top</span>
            <ArrowUp size={12} />
          </button>
        </div>

      </div>
    </footer>
  );
}
