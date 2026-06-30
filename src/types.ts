export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  credentialId?: string;
  verifyUrl: string;
  imageUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  details?: string;
}

export interface AchievementItem {
  title: string;
  description: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
}
