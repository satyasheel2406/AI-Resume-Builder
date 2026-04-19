// types/resume.ts

export interface PersonalInfo {
  jobTitle: string | number | readonly string[] | undefined;
  fullName: string;
  phone: string;
  email: string;
  linkedIn: string;
  github: string;
  summary: string;
}

export interface Experience {
  role: string | number | readonly string[] | undefined;
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string; // e.g., "Jan 2025"
  endDate: string;   // e.g., "Mar 2025" or "Present"
  description: string;
}

export interface Project {
  id: string;
  title: string;
  techStack: string; // e.g., "React, Next.js, FastAPI"
  startDate: string;
  endDate: string;
  description: string;
  link: string;
}

export interface Skills {
  languages: string;
  frameworks: string;
  tools: string;
}

export interface Education {
  id: string;
  degree: string;
  college: string;
  startYear: string;
  endYear: string;
  score: string; // CGPA or Percentage
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  projects: Project[];
  skills: Skills;
  education: Education[];
  achievements: Achievement[];
  certifications: Certification[];
}