export type IconKey =
  | "home"
  | "user"
  | "graduation"
  | "briefcase"
  | "code"
  | "folder"
  | "badge"
  | "trophy"
  | "sparkles"
  | "message"
  | "github"
  | "linkedin"
  | "mail"
  | "globe"
  | "download"
  | "arrowRight"
  | "external"
  | "calendar"
  | "map"
  | "star"
  | "terminal"
  | "database"
  | "cloud"
  | "cpu"
  | "shield"
  | "rocket"
  | "menu"
  | "x"
  | "chevronUp"
  | "play"
  | "link"
  | "file";

export interface LinkItem {
  label: string;
  href: string;
  icon: IconKey;
}

export interface NavItem {
  id: string;
  label: string;
  icon: IconKey;
  shortLabel: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface SocialLink extends LinkItem {
  value: string;
}

export interface HeroData {
  availability: string;
  headingLead: string;
  headingAccent: string;
  headingTrail: string;
  intro: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  tertiaryCta: LinkItem;
  socialLinks: SocialLink[];
  scrollLabel: string;
  profileImage: string;
  spotlight: string[];
}

export interface AboutData {
  eyebrow: string;
  title: string;
  description: string;
  bio: string[];
  highlights: string[];
  experienceSummary: string;
  educationSummary: string;
  achievementsSummary: string;
  stats: StatItem[];
  profileCardLabel: string;
  profileImage: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  cgpa: string;
  graduation: string;
  description: string;
  skills: string[];
  marksheetLabel: string;
  marksheetHref: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  logo: string;
  summary: string;
  techStack: string[];
  responsibilities: string[];
  certificateLabel: string;
  certificateHref: string;
}

export interface SkillItem {
  name: string;
  icon: IconKey;
  level: number;
}

export interface SkillCategory {
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  name: string;
  category: string;
  description: string;
  image: string;
  stack: string[];
  features: string[];
  caseStudy: string;
  github: string;
  liveDemo: string;
}

export interface CertificationItem {
  name: string;
  provider: string;
  issueDate: string;
  credentialLabel: string;
  credentialHref: string;
  verificationLabel: string;
  verificationHref: string;
  logo: string;
}

export interface AchievementItem {
  title: string;
  value: string;
  description: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: IconKey;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface ContactFieldLabels {
  name: string;
  email: string;
  subject: string;
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  formLabels: ContactFieldLabels;
  socialLinks: SocialLink[];
  resumeLabel: string;
  resumeHref: string;
}

export interface FooterData {
  tagline: string;
  copyright: string;
  backToTopLabel: string;
}

export interface PortfolioData {
  site: {
    name: string;
    role: string;
    location: string;
    email: string;
    shortBio: string;
    metadataTitle: string;
    metadataDescription: string;
    ogTitle: string;
    ogDescription: string;
    keywords: string[];
    url: string;
  };
  navigation: {
    desktopLabel: string;
    mobileMenuLabel: string;
    items: NavItem[];
  };
  hero: HeroData;
  about: AboutData;
  education: {
    eyebrow: string;
    title: string;
    description: string;
    items: EducationItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    filters: string[];
    items: ProjectItem[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    description: string;
    items: CertificationItem[];
  };
  achievements: {
    eyebrow: string;
    title: string;
    description: string;
    items: AchievementItem[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: ServiceItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    items: TestimonialItem[];
  };
  contact: ContactData;
  footer: FooterData;
}
