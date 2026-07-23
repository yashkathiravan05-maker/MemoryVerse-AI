export type DocumentCategory = 
  | 'Resume'
  | 'Certificate'
  | 'Internship'
  | 'Project'
  | 'Achievement'
  | 'Academic'
  | 'Portfolio'
  | 'Research'
  | 'Other';

export interface ExtractedEntities {
  documentType: DocumentCategory;
  summary: string;
  organization?: string;
  date?: string;
  year?: number;
  skills: string[];
  technologies: string[];
  achievements: string[];
  projectNames: string[];
  internshipInfo?: {
    role?: string;
    company?: string;
    duration?: string;
  };
  certifications: string[];
}

export interface DocumentItem {
  id: string;
  fileName: string;
  fileType: string; // 'pdf' | 'docx' | 'image' | 'link' | 'text'
  fileSize?: number;
  uploadDate: string;
  fileUrl?: string;
  sourceUrl?: string;
  extractedText: string;
  entities: ExtractedEntities;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  type: 'skill' | 'project' | 'certificate' | 'internship' | 'achievement' | 'career';
  color: string;
  size?: number;
  docCount?: number;
}

export interface KnowledgeEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}

export interface KnowledgeGraphData {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
}

export interface TimelineEventItem {
  id: string;
  year: number;
  dateStr: string;
  title: string;
  category: DocumentCategory;
  organization?: string;
  description: string;
  skills: string[];
  docId?: string;
}

export interface SkillNode {
  skill: string;
  category: string;
  frequency: number;
  proficiencyScore: number; // 0-100
  relatedCertificates: string[];
  relatedProjects: string[];
  relatedInternships: string[];
  relatedResumes: string[];
  relatedGitHub: string[];
}

export interface AIInsightsData {
  topSkills: string[];
  mostUsedTechnologies: string[];
  careerGrowthScore: number; // 0-100
  skillGaps: {
    gap: string;
    description: string;
    importance: 'High' | 'Medium' | 'Low';
  }[];
  recommendedCourses: {
    title: string;
    platform: string;
    reason: string;
  }[];
  resumeSuggestions: string[];
  careerSuggestions: {
    title: string;
    fitScore: number;
    description: string;
  }[];
  learningProgress: {
    category: string;
    progress: number;
  }[];
}

export interface DashboardStats {
  totalDocuments: number;
  certificates: number;
  projects: number;
  skillsCount: number;
  internships: number;
  achievements: number;
  recentUploads: DocumentItem[];
  activityHistory: {
    id: string;
    action: string;
    timestamp: string;
    detail: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  sources?: {
    docId: string;
    fileName: string;
    snippet: string;
  }[];
}

export interface SearchResultItem {
  document: DocumentItem;
  relevanceScore: number;
  matchedSnippet: string;
  matchedTags: string[];
}
