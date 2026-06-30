import { motion } from "motion/react";
import { Briefcase, Monitor, Sparkles, Navigation, ShoppingBag, Palette, Eye, ShieldAlert } from "lucide-react";
import { SERVICES } from "../data/portfolioData";

export default function Services() {
  // Mapping services to corresponding Lucide icons for beautiful illustration
  const serviceIcons = [
    Monitor,      // Business Website
    Sparkles,     // Portfolio Website
    Navigation,   // Landing Page
    ShoppingBag,  // E-Commerce Website
    Palette,      // Website Redesign
    Eye,          // Responsive Website Development
    ShieldAlert,  // Bug Fixing & Speed Optimization
  ];

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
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
    <section id="services" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-slate-900/60">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[130px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 text-blue-400 font-mono text-xs uppercase tracking-widest bg-blue-950/45 px-3 py-1 rounded-full border border-blue-900/40">
            <Briefcase size={13} />
            <span>Professional Offerings</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            How I Can Help You
          </h2>
          <p className="text-slate-400 font-sans max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Attract more customers and streamline user experiences with engineered digital services.
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[index] || Monitor;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 shadow-md group transition-all duration-300 hover:bg-slate-900/65 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-blue-950/40 border border-blue-900/30 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display font-semibold text-white group-hover:text-blue-400 transition-colors duration-200 text-base sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 font-sans text-xs sm:text-sm mt-2.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-950/40 flex justify-start items-center">
                  <button
                    onClick={handleScrollToContact}
                    className="font-mono text-xs text-blue-400 hover:text-white flex items-center space-x-1 transition-colors cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <span className="transition-transform group-hover:translate-x-1 duration-200">→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
