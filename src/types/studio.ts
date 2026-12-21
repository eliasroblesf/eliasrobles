export type Region = "Middle East" | "Americas" | "Europe" | "Africa";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
};

export type ProcessArtifactData = {
  title: string;
  type: "Diagram" | "Site Plan" | "Massing Study" | "Sustainability Matrix";
  caption: string;
  summary: string;
  metrics: { label: string; value: string }[];
};

export type Project = {
  slug: string;
  name: string;
  typology: string;
  serviceSlug: string;
  region: Region;
  location: string;
  year: string;
  area: string;
  status:
    | "Designed"
    | "Permitted"
    | "In Process"
    | "Built"
    | "In Progress"
    | "Master Plan"
    | "Design Concept";
  clientSector: string;
  certifications: string[];
  summary: string;
  heroImage: ProjectImage;
  gallery: ProjectImage[];
  narrative: {
    challenge: string;
    constraints: string;
    strategy: string;
    outcomes: string;
  };
  artifacts: ProcessArtifactData[];
};

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  metaDescription: string;
  overview: string;
  scope: string[];
  permittingApproach: string;
  typicalTimeline: string;
  deliverables: string[];
  featuredProjectSlugs: string[];
  faqs: ServiceFAQ[];
};

export type CourseCategory =
  | "Architecture, BIM & Urban Planning"
  | "Sustainability, ESG & Decarbonization"
  | "Facility Management & Real Estate"
  | "Project Management, Lean & ISO"
  | "Energy, Oil & Gas & Infrastructure"
  | "HSE, Risk, Crisis & Defense"
  | "AI, Leadership & Workforce";

export type CourseItem = {
  id: string;
  title: string;
  category: CourseCategory;
  duration: string;
  audience: string;
  clientsOrContext?: string;
};

export type ProcessPhase = {
  phase: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
};

export type FeeModel = {
  name: string;
  bestFor: string;
  structure: string;
  details: string;
};

export type ResearchArticle = {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  metaDescription: string;
  excerpt: string;
  coverImage?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
  titleEs?: string;
  categoryEs?: string;
  excerptEs?: string;
  keyTakeawaysEs?: string[];
  sectionsEs?: {
    heading: string;
    body: string[];
  }[];
};
