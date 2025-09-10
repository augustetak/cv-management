export interface Contact {
  name: string;
  email: string;
  phone: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  context: string;
  actions: string[];
  environment: string[];
}

export interface Education {
  year: string;
  degree: string;
  institution: string;
}

export interface Language {
  lang: string;
  level: string;
}

export interface CVData {
  name: string;
  title: string;
  contact: Contact;
  intro: string;
  skills: SkillCategory[];
  experiences: Experience[];
  education: Education[];
  languages: Language[];
}