import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import ExperienceEducation from "./components/ExperienceEducation";
import Certificates from "./components/Certificates";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "about",
        "skills",
        "services",
        "projects",
        "experience-education",
        "certificates",
        "contact"
      ];
      
      const scrollPosition = window.scrollY + 120; // buffer for nav offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen relative antialiased selection:bg-blue-600/30 selection:text-blue-200">
      
      {/* Global modern subtle grid overlay */}
      <div className="fixed inset-0 bg-neon-grid opacity-[0.015] pointer-events-none z-0" />
      
      {/* Floaters & Blobs */}
      <div className="fixed top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-950/20 to-transparent pointer-events-none z-0 blur-[120px]" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <Navbar activeSection={activeSection} />

        {/* Sections */}
        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <ExperienceEducation />
          <Certificates />
          <Resume />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>

    </div>
  );
}
