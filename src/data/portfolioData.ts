import { Project, Certificate, ExperienceItem, EducationItem, AchievementItem } from "../types";

export const PERSONAL_INFO = {
  name: "Naresh Kumar R J",
  title: "Web Developer",
  email: "nareshkumar01062007@gmail.com",
  phone: "8148275107",
  location: "Chennai, Tamil Nadu",
  summary: "Aspiring Web Developer and B.Tech AIML student with hands-on experience in developing 3+ websites using HTML5, CSS3, JavaScript, Python, Git, and GitHub. Experienced in building responsive websites and web applications through academic and internship projects. Passionate about problem-solving, continuous learning, and developing user-friendly digital solutions.",
  socials: {
    github: "https://github.com/nareshkumar01062007-rgb",
    linkedin: "https://www.linkedin.com/in/naresh-kumar-r-j-a6a89a38a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/nareshkumar01062007?igsh=cnlqNHBicjkydmdi",
    whatsapp: "https://wa.me/918148275107?text=Hi%20Naresh,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
  }
};

export const SKILLS = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"] },
  { category: "Backend & Programming", items: ["Python", "C Programming", "Git", "GitHub"] },
  { category: "AI & Modern Development", items: ["AI Website Development", "Prompt Engineering", "Google AI Studio"] },
  { category: "Professional", items: ["Problem Solving", "Communication", "Team Collaboration"] }
];

export const SERVICES = [
  {
    title: "Business Website",
    description: "High-performance, modern, and customized websites tailored for your brand to build trust and convert visitors into active customers."
  },
  {
    title: "Portfolio Website",
    description: "Stunning, high-contrast digital portfolios designed with elegant typography, smooth animations, and optimized layout to land clients."
  },
  {
    title: "Landing Page",
    description: "Highly optimized single-page layouts focused purely on high conversion rates, fast load times, and engaging call-to-actions."
  },
  {
    title: "E-Commerce Website",
    description: "Fully responsive online stores with smooth user journeys, clear product grids, secure feeling flows, and integrated communication links."
  },
  {
    title: "Website Redesign",
    description: "Breathe new life into your outdated website with fresh visuals, improved page speed, fluid mobile responsive layout, and modern UX."
  },
  {
    title: "Responsive Website Development",
    description: "Ensuring your website looks pixel-perfect, readable, and highly interactive across all mobile devices, tablets, and large screens."
  },
  {
    title: "Bug Fixing & Speed Optimization",
    description: "Diagnosing performance issues, resolving layouts alignment, correcting broken JavaScript events, and speeding up load times."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "personal-portfolio",
    title: "Premium AI-Powered Portfolio",
    description: "A highly interactive, fast, and SEO-optimized professional portfolio website featuring standard-compliant dark mode, modern typography (Space Grotesk & Inter), dynamic contact pipelines, and fluid motion transitions.",
    tags: ["React", "Vite", "Tailwind CSS", "Motion", "Express"],
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/nareshkumar01062007-rgb",
    liveUrl: "https://rjnareshkumar-portfolio.netlify.app/"
  },
  {
    id: "waste-paper-mart",
    title: "RH Waste Paper Mart",
    description: "A professional and highly responsive web platform developed for RH Waste Paper Mart. It features an intuitive user interface, streamlined navigation, and direct service request pipelines designed to simplify local waste management and paper recycling operations.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    imageUrl: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/nareshkumar01062007-rgb",
    liveUrl: "https://rh-wastepaper-mart.netlify.app/"
  },
  {
    id: "stopwatch",
    title: "Interactive Stopwatch App",
    description: "A sleek, web-based digital stopwatch application with precision timing, lap records management, beautiful dark theme, and fluid touch controls for athletic or productivity tracking.",
    tags: ["HTML5", "CSS3", "JavaScript", "Interactivity"],
    imageUrl: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/nareshkumar01062007-rgb", // Placeholder
    liveUrl: "https://stop-watchweb.netlify.app/"
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Web Development Intern-Frontend Development",
    company: "Prodigy infotech",
    duration: "May 2026-June 2026",
    location: "Remote",
    bullets: [
      "Developed 3+ responsive web pages using HTML, CSS and JavaScript.",
      "Implemented interactive user interface components.",
      "Applied debugging and problem-solving techniques.",
      "Improved website usability and responsiveness.",
      "Successfully submitted project tasks on time."
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology in Artificial Intelligence and Machine Learning",
    institution: "Rajalakshmi Engineering College",
    duration: "Expected Graduation : 2029",
    location: "Chennai, Tamilnadu",
    details: "Focusing on Artificial Intelligence and Machine Learning core concepts, developing high-performance digital systems, and standard-compliant coding practices."
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "School Second Rank in Higher Secondary Examination",
    description: "Secured the School Second Rank in the Higher Secondary Examination with an outstanding aggregate score of 95.6%."
  },
  {
    title: "Subject Topper in Computer Science and Tamil",
    description: "Recognized as the subject topper in high school for achieving the top marks in Computer Science and Tamil."
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "google-ai-studio",
    name: "Build & Deploy AI Apps with Google AI Studio",
    issuer: "GUVI | HCL",
    credentialId: "z7VI75J4L08K91s703",
    verifyUrl: "https://www.guvi.in/share-certificate/z7VI75J4L08K91s703",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "python",
    name: "Python – IITM Pravartak Certified",
    issuer: "GUVI | HCL",
    credentialId: "K676f67H72T124uV1A",
    verifyUrl: "https://www.guvi.in/share-certificate/K676f67H72T124uV1A",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c-programming",
    name: "C Programming for Beginners",
    issuer: "GUVI | HCL",
    credentialId: "0C93yfm77L1356717H",
    verifyUrl: "https://www.guvi.in/share-certificate/0C93yfm77L1356717H",
    imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "prodigy-internship",
    name: "Web Development Internship",
    issuer: "PRODIGY-INFOTECH",
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    verifyUrl: "/resume.pdf"
  },
  {
    
  id: "html-css-tamil",
  name: "HTML & CSS in Tamil",
  issuer: "GUVI | HCL",
  verifyUrl: "https://www.guvi.in/share-certificate/7B17e3R28h383yk89r",
  imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  }


 }
];
