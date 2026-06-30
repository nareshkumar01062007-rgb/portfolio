import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Code, MessageSquare, Briefcase, GraduationCap, Award, BookOpen, User } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home", icon: Code },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: BookOpen },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "projects", label: "Projects", icon: Code },
    { id: "experience-education", label: "Experience", icon: GraduationCap },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "contact", label: "Contact", icon: MessageSquare },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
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
    <header
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/85 backdrop-blur-md border-b border-slate-900 shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center space-x-2 text-left group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center font-display font-bold text-white text-xl transition-all duration-300 group-hover:bg-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              NK
            </div>
            <div>
              <span className="block font-display font-bold text-lg leading-none tracking-tight text-white group-hover:text-blue-400 transition-colors duration-200">
                {PERSONAL_INFO.name}
              </span>
              <span className="block font-mono text-[10px] text-slate-400">
                {PERSONAL_INFO.title}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-lg font-display text-sm font-medium transition-all duration-200 hover:text-white ${
                    isActive ? "text-blue-400" : "text-slate-400"
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-blue-950/40 border border-blue-900/40 rounded-lg -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Button (Desktop Only) */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick("contact")}
              className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-display text-sm font-semibold text-white transition-all duration-200 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 cursor-pointer"
              id="nav-cta-button"
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-slate-950 border-b border-slate-900 shadow-xl overflow-hidden"
            id="mobile-nav-container"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-display text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-950/55 border-l-4 border-blue-500 text-blue-400"
                        : "text-slate-400 hover:bg-slate-900/60 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-4 px-4">
                <button
                  onClick={() => handleNavClick("contact")}
                  className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-display text-sm font-semibold text-white text-center transition-all shadow-md cursor-pointer"
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
