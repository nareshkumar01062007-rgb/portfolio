import { Project, Certificate, ExperienceItem, EducationItem, AchievementItem } from "../types";

export const PERSONAL_INFO = {
  name: "Naresh Kumar R J",
  title: "B.Tech AIML Student",
  email: "nareshkumarrj84@gmail.com",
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

export const PROJECTS: Project[] = [
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    description: "A responsive portfolio built with React and Vite to present my projects, experience and technical skills.",
    tags: ["React", "Vite", "Tailwind CSS", "Motion", "Express"],
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/nareshkumar01062007-rgb",
    liveUrl: "https://rjnareshkumar-portfolio.netlify.app/"
  },
  {
    id: "waste-paper-mart",
    title: "RH Waste Paper Mart",
    description: "A responsive website for a local paper recycling business, with clear service information and contact options.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    imageUrl: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/nareshkumar01062007-rgb",
    liveUrl: "https://rh-wastepaper-mart.netlify.app/"
  },
  {
    id: "stopwatch",
    title: "Interactive Stopwatch App",
    description: "A browser stopwatch with timing controls and lap records.",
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
    verifyUrl: "/prodigy-certificate.jpeg"
  },
  {
    
  id: "html-css-tamil",
  name: "HTML & CSS in Tamil",
  issuer: "GUVI | HCL",
  verifyUrl: "https://www.guvi.in/share-certificate/7B17e3R28h383yk89r",
  imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  }



];
