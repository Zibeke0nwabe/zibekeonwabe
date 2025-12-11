export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
  link?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
}

export interface SkillItem {
  category: string;
  skills: string[];
}