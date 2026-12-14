export interface SocialLink {
  platform: "github" | "linkedin" | "email";
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  wordmark: string;
  role: string;
  location: string;
  headline: string;
  supportingCopy: string;
  email: string;
  phone: string;
  resumeUrl: string;
  githubHandle: string;
  socials: SocialLink[];
}

export interface WorkbenchStage {
  id: string;
  node: string;
  detail: string;
  metric: string;
}

export interface WorkbenchScenario {
  id: string;
  tabLabel: string;
  systemName: string;
  queryPrompt: string;
  verifiedOutput: string;
  totalLatency: string;
  stages: WorkbenchStage[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export type ProjectCategory = "ai-systems" | "research";
export type ProjectVisualVariant =
  | "caregraph"
  | "nexus"
  | "elicitation"
  | "ddi";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  visualVariant: ProjectVisualVariant;
  featured: boolean;
  problem: string;
  outcome: string;
  metrics: ProjectMetric[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  id: string;
  monogram: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  highlights: string[];
  techUsed: string[];
}

export interface Education {
  id: string;
  monogram: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  detail?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface WorkflowPrinciple {
  title: string;
  description: string;
}

export interface PortfolioData {
  profile: Profile;
  workbenchScenarios: WorkbenchScenario[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  skillGroups: SkillGroup[];
  engineeringWorkflow: {
    heading: string;
    summary: string;
    principles: WorkflowPrinciple[];
  };
  navigation: {
    label: string;
    href: string;
  }[];
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
}
