export interface Profile {
  id: string;
  full_name: string;
  headline: string;
  summary: string;
  email?: string | null;
  phone?: string | null;
  linkedin_url?: string | null;
  location: string;
  photo_url: string;
  cv_url: string;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  start_date: string;
  end_date: string | null;
  period_label: string;
  description: string;
  sort_order: number;
}

export type SkillCategory = 'data' | 'design' | 'tools' | 'soft';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon?: string;
  iconClass?: string;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  type: 'formal' | 'training';
  institution: string;
  title: string;
  period_label: string;
  start_date?: string | null;
  end_date?: string | null;
  gpa?: string | null;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  image_url: string;
  image_alt: string;
  image_width: number;
  image_height: number;
  live_url?: string | null;
  repo_url?: string | null;
  is_published: boolean;
  sort_order: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface PortfolioData {
  profile: Profile;
  experiences: Experience[];
  skills: Skill[];
  education: EducationItem[];
  projects: Project[];
}

