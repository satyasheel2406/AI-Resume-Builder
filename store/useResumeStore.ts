// store/useResumeStore.ts
import { create } from 'zustand';
import { ResumeData, Experience, Project, Education, Achievement, Certification } from '@/types/resume';

interface ResumeState {
  data: ResumeData;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateSkills: (skills: Partial<ResumeData['skills']>) => void;
  
  // Experience
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  addExperience: () => void;
  removeExperience: (id: string) => void;

  // Projects
  updateProject: (id: string, project: Partial<Project>) => void;
  addProject: () => void;
  removeProject: (id: string) => void;

  // Education
  updateEducation: (id: string, edu: Partial<Education>) => void;
  addEducation: () => void;
  removeEducation: (id: string) => void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  data: {
    personalInfo: { fullName: '', jobTitle: '', email: '', phone: '', linkedIn: '', github: '', summary: '' },
    skills: { languages: '', frameworks: '', tools: '' },
    // Initialize with one empty block each
    experience: [{
        id: '1', company: '', role: '', location: '', startDate: '', endDate: '', description: '',
        jobTitle: ''
    }],
    projects: [{ id: '1', title: '', techStack: '', startDate: '', endDate: '', description: '', link: '' }],
    education: [{ id: '1', degree: '', college: '', startYear: '', endYear: '', score: '' }],
    achievements: [],
    certifications: []
  },
  
  updatePersonalInfo: (info) => set((state) => ({ data: { ...state.data, personalInfo: { ...state.data.personalInfo, ...info } } })),
  updateSkills: (skills) => set((state) => ({ data: { ...state.data, skills: { ...state.data.skills, ...skills } } })),
    
  // --- Experience Logic ---
  updateExperience: (id, updatedExp) => set((state) => ({ data: { ...state.data, experience: state.data.experience.map((exp) => exp.id === id ? { ...exp, ...updatedExp } : exp) } })),
  addExperience: () => set((state) => ({ data: { ...state.data, experience: [...state.data.experience, { id: crypto.randomUUID(), company: '', role: '', location: '', startDate: '', endDate: '', description: '', jobTitle: '' }] } })),
  removeExperience: (id) => set((state) => ({ data: { ...state.data, experience: state.data.experience.filter((exp) => exp.id !== id) } })),

  // --- Projects Logic ---
  updateProject: (id, updatedProj) => set((state) => ({ data: { ...state.data, projects: state.data.projects.map((proj) => proj.id === id ? { ...proj, ...updatedProj } : proj) } })),
  addProject: () => set((state) => ({ data: { ...state.data, projects: [...state.data.projects, { id: crypto.randomUUID(), title: '', techStack: '', startDate: '', endDate: '', description: '', link: '' }] } })),
  removeProject: (id) => set((state) => ({ data: { ...state.data, projects: state.data.projects.filter((proj) => proj.id !== id) } })),

  // --- Education Logic ---
  updateEducation: (id, updatedEdu) => set((state) => ({ data: { ...state.data, education: state.data.education.map((edu) => edu.id === id ? { ...edu, ...updatedEdu } : edu) } })),
  addEducation: () => set((state) => ({ data: { ...state.data, education: [...state.data.education, { id: crypto.randomUUID(), degree: '', college: '', startYear: '', endYear: '', score: '' }] } })),
  removeEducation: (id) => set((state) => ({ data: { ...state.data, education: state.data.education.filter((edu) => edu.id !== id) } })),
}));