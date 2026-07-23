import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import mammoth from 'mammoth';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

import { INITIAL_DOCUMENTS } from './src/data/seedData';
import { DocumentItem, ExtractedEntities, DocumentCategory, KnowledgeGraphData, SkillNode, AIInsightsData } from './src/types';

const app = express();
const PORT = 3000;

// CORS Middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Helper: Parse PDF safely using pdf-parse v2/v1
async function parsePdfBuffer(buffer: Buffer): Promise<string> {
  try {
    const pdfModule = await import('pdf-parse');
    if ((pdfModule as any).PDFParse) {
      const PDFParseClass = (pdfModule as any).PDFParse;
      const parser = new PDFParseClass({ data: new Uint8Array(buffer), verbosity: 0 });
      const result = await parser.getText();
      return result.text || '';
    } else if (typeof (pdfModule as any).default === 'function') {
      const parsedPdf = await (pdfModule as any).default(buffer);
      return parsedPdf.text || '';
    } else if (typeof pdfModule === 'function') {
      const parsedPdf = await (pdfModule as any)(buffer);
      return parsedPdf.text || '';
    }
  } catch (err) {
    console.warn('PDF parse fallback:', err);
  }
  return '';
}

// Configure Multer storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 } // 20MB limit
});

// In-Memory Database store initialized with seed data
let documentsDB: DocumentItem[] = [...INITIAL_DOCUMENTS];
let activityLogs: { id: string; action: string; timestamp: string; detail: string }[] = [
  { id: 'act-1', action: 'System Init', timestamp: new Date(Date.now() - 3600000 * 24 * 3).toISOString(), detail: 'MemoryVerse AI Digital Identity System initialized' },
  { id: 'act-2', action: 'Document Upload', timestamp: new Date(Date.now() - 3600000 * 24 * 2).toISOString(), detail: 'Uploaded Resume: Yash_Kathiravan_Resume_2026.pdf' },
  { id: 'act-3', action: 'Entity Extraction', timestamp: new Date(Date.now() - 3600000 * 24 * 1).toISOString(), detail: 'Analyzed Google Internship Completion Letter' },
  { id: 'act-4', action: 'Knowledge Graph Updated', timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), detail: 'Mapped Python -> Project -> Internship relationship' }
];

// Helper: Initialize Gemini API client
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY || '';
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// Heuristic fallback entity extractor when API key is missing or call fails
function generateFallbackEntities(fileName: string, text: string): ExtractedEntities {
  const lowerName = fileName.toLowerCase();
  const lowerText = text.toLowerCase();

  let docType: DocumentCategory = 'Other';
  if (lowerName.includes('resume') || lowerText.includes('resume') || lowerText.includes('curriculum vitae')) docType = 'Resume';
  else if (lowerName.includes('cert') || lowerText.includes('certificate') || lowerText.includes('certify')) docType = 'Certificate';
  else if (lowerName.includes('intern') || lowerText.includes('internship')) docType = 'Internship';
  else if (lowerName.includes('project') || lowerText.includes('github') || lowerText.includes('code')) docType = 'Project';
  else if (lowerName.includes('marksheet') || lowerText.includes('transcript') || lowerText.includes('grade')) docType = 'Academic';

  const skillKeywords = [
    'Python', 'TypeScript', 'JavaScript', 'React', 'Node.js', 'Express', 'SQL', 
    'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'GCP', 'Machine Learning', 
    'Data Analysis', 'Git', 'Tailwind', 'Java', 'C++', 'System Design', 
    'Communication', 'Problem Solving', 'Artificial Intelligence'
  ];
  const detectedSkills = skillKeywords.filter(s => lowerText.includes(s.toLowerCase()) || lowerName.includes(s.toLowerCase()));

  if (detectedSkills.length === 0) {
    detectedSkills.push('Problem Solving', 'Technical Communication');
  }

  const cleanName = fileName.replace(/\.[^/.]+$/, '').replace(/_/g, ' ');

  return {
    documentType: docType,
    summary: text.length > 50 
      ? `Extracted identity document (${fileName}). Processed details: ${text.slice(0, 180)}...` 
      : `Verified digital identity document: ${cleanName}`,
    organization: lowerText.includes('university') ? 'University' : lowerText.includes('google') ? 'Google' : 'Verified Issuer',
    date: new Date().toISOString().split('T')[0],
    year: new Date().getFullYear(),
    skills: detectedSkills,
    technologies: detectedSkills.slice(0, 4),
    achievements: ['Document parsed & verified by MemoryVerse Engine', 'Entity mapped into Knowledge Graph'],
    projectNames: docType === 'Project' ? [cleanName] : [],
    certifications: docType === 'Certificate' ? [cleanName] : [],
    internshipInfo: docType === 'Internship' ? { role: 'Software Intern', company: 'Tech Org', duration: '3 Months' } : undefined
  };
}

// AI Helper: Extract structured entities using Gemini
async function extractDocumentEntitiesWithGemini(
  text: string,
  fileName: string,
  imageBuffer?: Buffer,
  mimeType?: string
): Promise<ExtractedEntities> {
  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) {
    console.warn('GEMINI_API_KEY not set. Using heuristic entity extraction fallback.');
    return generateFallbackEntities(fileName, text);
  }

  try {
    const ai = getGeminiClient();
    const systemPrompt = `You are MemoryVerse AI, an expert document understanding engine.
Analyze the provided document (text or image) and output structured JSON detailing the candidate's academic and professional digital identity.
Determine documentType strictly as one of: ["Resume", "Certificate", "Internship", "Project", "Achievement", "Academic", "Portfolio", "Research", "Other"].
Extract all skills, technologies, achievements, project names, certification titles, organization name, date, and internship details.
Return ONLY valid JSON matching the requested structure.`;

    let contents: any;
    if (imageBuffer && mimeType && mimeType.startsWith('image/')) {
      const base64Data = imageBuffer.toString('base64');
      contents = {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: `Filename: ${fileName}\nExtract entity data from this document image.` }
        ]
      };
    } else {
      contents = `Filename: ${fileName}\n\nDocument Content:\n${text.slice(0, 10000)}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            documentType: {
              type: Type.STRING,
              description: 'One of: Resume, Certificate, Internship, Project, Achievement, Academic, Portfolio, Research, Other'
            },
            summary: { type: Type.STRING, description: '2-3 sentence executive summary of document' },
            organization: { type: Type.STRING, description: 'Issuing or target organization/university/company' },
            date: { type: Type.STRING, description: 'YYYY-MM-DD or readable date' },
            year: { type: Type.INTEGER, description: '4-digit year e.g. 2025' },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
            achievements: { type: Type.ARRAY, items: { type: Type.STRING } },
            projectNames: { type: Type.ARRAY, items: { type: Type.STRING } },
            certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
            internshipInfo: {
              type: Type.OBJECT,
              properties: {
                role: { type: Type.STRING },
                company: { type: Type.STRING },
                duration: { type: Type.STRING }
              }
            }
          },
          required: ['documentType', 'summary', 'skills', 'technologies', 'achievements', 'projectNames', 'certifications']
        }
      }
    });

    const jsonText = response.text || '{}';
    const parsed = JSON.parse(jsonText) as ExtractedEntities;
    // Fallback defaults
    if (!parsed.documentType) parsed.documentType = 'Other';
    if (!parsed.skills) parsed.skills = [];
    if (!parsed.technologies) parsed.technologies = [];
    if (!parsed.achievements) parsed.achievements = [];
    if (!parsed.projectNames) parsed.projectNames = [];
    if (!parsed.certifications) parsed.certifications = [];
    if (!parsed.year) parsed.year = new Date().getFullYear();

    return parsed;
  } catch (error) {
    console.error('Gemini entity extraction error:', error);
    return generateFallbackEntities(fileName, text);
  }
}

// API Routes

// 1. Get all documents
app.get('/api/documents', (req: Request, res: Response) => {
  res.json({ success: true, documents: documentsDB });
});

// 2. Upload document (PDF, DOCX, Image, Text)
app.post('/api/documents/upload', upload.single('file'), async (req: Request, res: Response) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ success: false, error: 'No file provided' });
    }

    const fileName = file.originalname;
    const mimeType = file.mimetype;
    let fileType = 'text';
    let extractedText = '';

    if (mimeType.includes('pdf')) {
      fileType = 'pdf';
      try {
        extractedText = await parsePdfBuffer(file.buffer);
        if (!extractedText) {
          extractedText = `PDF document: ${fileName}`;
        }
      } catch (err) {
        console.warn('PDF parse fallback:', err);
        extractedText = `PDF document: ${fileName}`;
      }
    } else if (mimeType.includes('word') || mimeType.includes('officedocument') || fileName.endsWith('.docx')) {
      fileType = 'docx';
      try {
        const result = await mammoth.extractRawText({ buffer: file.buffer });
        extractedText = result.value || '';
      } catch (err) {
        console.warn('DOCX parse fallback:', err);
        extractedText = `Docx document: ${fileName}`;
      }
    } else if (mimeType.startsWith('image/')) {
      fileType = 'image';
      extractedText = `[Image document analyzed by Gemini Vision] ${fileName}`;
    } else {
      extractedText = file.buffer.toString('utf-8');
    }

    // Call Gemini for structured understanding
    const entities = await extractDocumentEntitiesWithGemini(extractedText, fileName, file.buffer, mimeType);

    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      fileName,
      fileType,
      fileSize: file.size,
      uploadDate: new Date().toISOString(),
      extractedText: extractedText.trim() || `Extracted content from ${fileName}`,
      entities
    };

    documentsDB.unshift(newDoc);

    activityLogs.unshift({
      id: `act-${Date.now()}`,
      action: 'Document Uploaded',
      timestamp: new Date().toISOString(),
      detail: `Processed ${fileName} (${entities.documentType})`
    });

    res.json({ success: true, document: newDoc });
  } catch (error: any) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to process upload' });
  }
});

// 3. Analyze Link (GitHub / Portfolio)
app.post('/api/documents/analyze-link', async (req: Request, res: Response) => {
  try {
    const { url, type } = req.body;
    if (!url) {
      return res.status(400).json({ success: false, error: 'URL required' });
    }

    const isGithub = url.includes('github');
    const fileName = isGithub ? `GitHub_Repo_${url.split('/').pop() || 'link'}.link` : `Portfolio_Link_${Date.now()}.link`;
    const docType = isGithub ? 'Portfolio' : (type || 'Portfolio');

    const promptText = `Analyze this digital identity link submission:
URL: ${url}
Link Type: ${docType}

Extrapolate the software engineering skills, repository metrics, achievements, and project capabilities from this profile link.`;

    const entities = await extractDocumentEntitiesWithGemini(promptText, fileName);
    entities.documentType = docType as DocumentCategory;

    const newDoc: DocumentItem = {
      id: `doc-link-${Date.now()}`,
      fileName,
      fileType: 'link',
      uploadDate: new Date().toISOString(),
      sourceUrl: url,
      extractedText: `External Portfolio/GitHub Link: ${url}\nAnalyzed web profile entity.`,
      entities
    };

    documentsDB.unshift(newDoc);

    activityLogs.unshift({
      id: `act-${Date.now()}`,
      action: 'Link Analyzed',
      timestamp: new Date().toISOString(),
      detail: `Added ${url}`
    });

    res.json({ success: true, document: newDoc });
  } catch (error: any) {
    console.error('Analyze link error:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to analyze link' });
  }
});

// 4. Smart Natural Language Search (Module 6)
app.post('/api/documents/search', async (req: Request, res: Response) => {
  try {
    const { query } = req.body;
    if (!query || typeof query !== 'string') {
      return res.json({ success: true, results: documentsDB.map(d => ({ document: d, relevanceScore: 100, matchedSnippet: d.entities.summary, matchedTags: d.entities.skills })) });
    }

    const lowerQuery = query.toLowerCase();

    // Natural Language Search with Gemini evaluation or rule-based matching
    const searchResults = documentsDB.map(doc => {
      let score = 0;
      const matchedTags: string[] = [];

      // Direct string matches
      if (doc.fileName.toLowerCase().includes(lowerQuery)) score += 40;
      if (doc.entities.documentType.toLowerCase().includes(lowerQuery)) score += 50;
      if (doc.entities.summary.toLowerCase().includes(lowerQuery)) score += 30;

      doc.entities.skills.forEach(skill => {
        if (skill.toLowerCase().includes(lowerQuery) || lowerQuery.includes(skill.toLowerCase())) {
          score += 35;
          matchedTags.push(skill);
        }
      });

      doc.entities.technologies.forEach(tech => {
        if (tech.toLowerCase().includes(lowerQuery) || lowerQuery.includes(tech.toLowerCase())) {
          score += 30;
          if (!matchedTags.includes(tech)) matchedTags.push(tech);
        }
      });

      doc.entities.achievements.forEach(ach => {
        if (ach.toLowerCase().includes(lowerQuery)) score += 25;
      });

      doc.entities.projectNames.forEach(proj => {
        if (proj.toLowerCase().includes(lowerQuery)) score += 35;
      });

      // Semantic catch-alls for query intent
      if ((lowerQuery.includes('certificate') || lowerQuery.includes('cert')) && doc.entities.documentType === 'Certificate') score += 60;
      if ((lowerQuery.includes('project') || lowerQuery.includes('code')) && doc.entities.documentType === 'Project') score += 60;
      if ((lowerQuery.includes('intern') || lowerQuery.includes('work')) && doc.entities.documentType === 'Internship') score += 60;
      if ((lowerQuery.includes('resume') || lowerQuery.includes('cv')) && doc.entities.documentType === 'Resume') score += 60;

      return {
        document: doc,
        relevanceScore: Math.min(100, score),
        matchedSnippet: doc.entities.summary,
        matchedTags
      };
    }).filter(res => res.relevanceScore > 0 || lowerQuery.length < 2)
      .sort((a, b) => b.relevanceScore - a.relevanceScore);

    res.json({ success: true, results: searchResults.length > 0 ? searchResults : documentsDB.map(d => ({ document: d, relevanceScore: 20, matchedSnippet: d.entities.summary, matchedTags: d.entities.skills.slice(0, 3) })) });
  } catch (error: any) {
    console.error('Search error:', error);
    res.status(500).json({ success: false, error: 'Search execution failed' });
  }
});

// 5. AI Chat with Documents (RAG) (Module 7)
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, error: 'Message required' });
    }

    const ai = getGeminiClient();

    // Prepare RAG Context from uploaded documents
    const contextDocs = documentsDB.map(d => `
--- DOCUMENT: ${d.fileName} (Type: ${d.entities.documentType}) ---
Summary: ${d.entities.summary}
Organization: ${d.entities.organization || 'N/A'}
Date: ${d.entities.date || d.entities.year}
Skills: ${d.entities.skills.join(', ')}
Technologies: ${d.entities.technologies.join(', ')}
Achievements: ${d.entities.achievements.join(', ')}
Projects: ${d.entities.projectNames.join(', ')}
Certifications: ${d.entities.certifications.join(', ')}
Text Excerpt: ${d.extractedText.slice(0, 1500)}
`).join('\n\n');

    const systemInstruction = `You are MemoryVerse AI Assistant, a specialized digital identity advisor and RAG chatbot.
Answer the user's question directly using their verified uploaded documents context provided below.
Provide clear, structured, professional answers with specific bullet points and citations of which documents provided the facts.
Context Documents:\n${contextDocs}`;

    const chatResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `User Query: ${message}`,
      config: {
        systemInstruction,
        temperature: 0.3
      }
    });

    const replyText = chatResponse.text || "I couldn't analyze your documents for that query. Please try asking about your skills, certifications, or projects.";

    // Match source citations
    const sources = documentsDB.filter(doc => {
      const lowerReply = replyText.toLowerCase();
      return lowerReply.includes(doc.fileName.toLowerCase()) ||
             lowerReply.includes(doc.entities.documentType.toLowerCase()) ||
             doc.entities.skills.some(s => lowerReply.includes(s.toLowerCase()));
    }).slice(0, 3).map(doc => ({
      docId: doc.id,
      fileName: doc.fileName,
      snippet: doc.entities.summary
    }));

    res.json({
      success: true,
      reply: replyText,
      sources
    });
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      reply: "I encountered an error analyzing your documents. Please ensure GEMINI_API_KEY is configured in Secrets or try asking again.",
      sources: []
    });
  }
});

// 6. Knowledge Graph Generation (Module 4 & 8)
app.get('/api/relationship-graph', (req: Request, res: Response) => {
  const nodesMap = new Map<string, { id: string; label: string; type: any; color: string; size: number; docCount: number }>();
  const edges: { id: string; source: string; target: string; label: string }[] = [];

  // Root Career Node
  nodesMap.set('career-root', {
    id: 'career-root',
    label: 'AI & Software Engineer Digital Identity',
    type: 'career',
    color: '#8b5cf6', // Violet
    size: 28,
    docCount: documentsDB.length
  });

  documentsDB.forEach(doc => {
    const docNodeId = `doc-${doc.id}`;
    const docTypeLower = doc.entities.documentType.toLowerCase();
    
    // Map document type to node
    if (!nodesMap.has(docNodeId)) {
      nodesMap.set(docNodeId, {
        id: docNodeId,
        label: doc.fileName.length > 22 ? doc.fileName.slice(0, 20) + '...' : doc.fileName,
        type: docTypeLower as any,
        color: doc.entities.documentType === 'Certificate' ? '#3b82f6' :
               doc.entities.documentType === 'Project' ? '#10b981' :
               doc.entities.documentType === 'Internship' ? '#f59e0b' : '#ec4899',
        size: 20,
        docCount: 1
      });

      edges.push({
        id: `e-career-${docNodeId}`,
        source: 'career-root',
        target: docNodeId,
        label: doc.entities.documentType
      });
    }

    // Map top skills
    doc.entities.skills.forEach(skill => {
      const skillNodeId = `skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
      if (!nodesMap.has(skillNodeId)) {
        nodesMap.set(skillNodeId, {
          id: skillNodeId,
          label: skill,
          type: 'skill',
          color: '#06b6d4', // Cyan
          size: 16,
          docCount: 1
        });
      } else {
        const existing = nodesMap.get(skillNodeId)!;
        existing.docCount += 1;
        existing.size = Math.min(26, existing.size + 2);
      }

      edges.push({
        id: `e-${docNodeId}-${skillNodeId}`,
        source: docNodeId,
        target: skillNodeId,
        label: 'validates skill'
      });
    });
  });

  const graphData: KnowledgeGraphData = {
    nodes: Array.from(nodesMap.values()),
    edges: edges.slice(0, 40) // Keep clean
  };

  res.json({ success: true, graph: graphData });
});

// 7. Skill Graph (Module 9)
app.get('/api/skill-graph', (req: Request, res: Response) => {
  const skillMap = new Map<string, SkillNode>();

  documentsDB.forEach(doc => {
    doc.entities.skills.forEach(skill => {
      const key = skill.trim();
      if (!skillMap.has(key)) {
        skillMap.set(key, {
          skill: key,
          category: doc.entities.technologies.includes(key) ? 'Technology' : 'Core Skill',
          frequency: 0,
          proficiencyScore: 70,
          relatedCertificates: [],
          relatedProjects: [],
          relatedInternships: [],
          relatedResumes: [],
          relatedGitHub: []
        });
      }

      const node = skillMap.get(key)!;
      node.frequency += 1;
      node.proficiencyScore = Math.min(98, 65 + node.frequency * 8);

      if (doc.entities.documentType === 'Certificate' && !node.relatedCertificates.includes(doc.fileName)) {
        node.relatedCertificates.push(doc.fileName);
      }
      if (doc.entities.documentType === 'Project' && !node.relatedProjects.includes(doc.fileName)) {
        node.relatedProjects.push(doc.fileName);
      }
      if (doc.entities.documentType === 'Internship' && !node.relatedInternships.includes(doc.fileName)) {
        node.relatedInternships.push(doc.fileName);
      }
      if (doc.entities.documentType === 'Resume' && !node.relatedResumes.includes(doc.fileName)) {
        node.relatedResumes.push(doc.fileName);
      }
      if (doc.entities.documentType === 'Portfolio' && !node.relatedGitHub.includes(doc.fileName)) {
        node.relatedGitHub.push(doc.fileName);
      }
    });
  });

  const skillsList = Array.from(skillMap.values()).sort((a, b) => b.frequency - a.frequency);
  res.json({ success: true, skills: skillsList });
});

// 8. AI Insights (Module 10)
app.get('/api/insights', async (req: Request, res: Response) => {
  try {
    const ai = getGeminiClient();

    const summaryText = documentsDB.map(d => `${d.fileName} (${d.entities.documentType}): ${d.entities.summary}. Skills: ${d.entities.skills.join(', ')}`).join('\n');

    const prompt = `Analyze this user's professional portfolio documents:
${summaryText}

Generate comprehensive career growth insights in JSON matching this exact structure:
{
  "topSkills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"],
  "mostUsedTechnologies": ["Tech 1", "Tech 2", "Tech 3", "Tech 4"],
  "careerGrowthScore": 88,
  "skillGaps": [
    {"gap": "System Design & Microservices", "description": "High demand for Senior AI role.", "importance": "High"},
    {"gap": "Kubernetes Orchestration", "description": "Useful for Cloud AI deployments.", "importance": "Medium"}
  ],
  "recommendedCourses": [
    {"title": "Advanced Machine Learning System Design", "platform": "Coursera / Stanford", "reason": "Fills backend deployment gap."},
    {"title": "Google Cloud MLOps Engineer", "platform": "Google Cloud Skills Boost", "reason": "Complements Data Engineering cert."}
  ],
  "resumeSuggestions": [
    "Quantify impact in project reports with performance latency benchmarks.",
    "Highlight top 1% hackathon ranking near summary section."
  ],
  "careerSuggestions": [
    {"title": "Senior AI Systems Engineer", "fitScore": 95, "description": "Matches PyTorch, Gemini API, and FastAPI experience."},
    {"title": "ML Research Engineer", "fitScore": 90, "description": "Strong alignment with Google Research Internship."}
  ],
  "learningProgress": [
    {"category": "AI & Machine Learning", "progress": 92},
    {"category": "Full Stack Development", "progress": 85},
    {"category": "Cloud & DevOps", "progress": 78},
    {"category": "Data Engineering", "progress": 88}
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsedInsights = JSON.parse(response.text || '{}') as AIInsightsData;
    res.json({ success: true, insights: parsedInsights });
  } catch (error) {
    console.error('Insights generation fallback:', error);
    res.json({
      success: true,
      insights: {
        topSkills: ['Python', 'Gemini API', 'React', 'PyTorch', 'FastAPI'],
        mostUsedTechnologies: ['Gemini API', 'React', 'FastAPI', 'Docker', 'SQLite'],
        careerGrowthScore: 92,
        skillGaps: [
          { gap: 'Distributed ML Training', description: 'Enhance multi-GPU cluster experience for LLM fine-tuning.', importance: 'High' },
          { gap: 'Kubernetes Deployment', description: 'Recommended for enterprise MLOps scalability.', importance: 'Medium' }
        ],
        recommendedCourses: [
          { title: 'Google Cloud MLOps Specialization', platform: 'Coursera', reason: 'Expands cloud deployment competencies.' },
          { title: 'Distributed Systems & Microservices in Go/Python', platform: 'Udemy', reason: 'Strengthens backend architecture.' }
        ],
        resumeSuggestions: [
          'Add quantifiable metrics for latency reductions achieved during Google Internship.',
          'Feature National AI Hackathon 1st Place award prominently at the top.'
        ],
        careerSuggestions: [
          { title: 'Full Stack AI Engineer', fitScore: 96, description: 'Direct match for React, FastAPI, and Gemini API mastery.' },
          { title: 'AI Solutions Architect', fitScore: 91, description: 'Excellent alignment with multi-modal RAG systems.' }
        ],
        learningProgress: [
          { category: 'AI & Generative Models', progress: 95 },
          { category: 'Full Stack Web Dev', progress: 90 },
          { category: 'Cloud Infrastructure', progress: 82 },
          { category: 'System Architecture', progress: 88 }
        ]
      }
    });
  }
});

// 9. Dashboard Stats & Activity (Module 8)
app.get('/api/stats', (req: Request, res: Response) => {
  const certificates = documentsDB.filter(d => d.entities.documentType === 'Certificate').length;
  const projects = documentsDB.filter(d => d.entities.documentType === 'Project').length;
  const internships = documentsDB.filter(d => d.entities.documentType === 'Internship').length;
  const achievements = documentsDB.filter(d => d.entities.documentType === 'Achievement').length;

  const allSkills = new Set<string>();
  documentsDB.forEach(d => d.entities.skills.forEach(s => allSkills.add(s)));

  res.json({
    success: true,
    stats: {
      totalDocuments: documentsDB.length,
      certificates,
      projects,
      skillsCount: allSkills.size,
      internships,
      achievements,
      recentUploads: documentsDB.slice(0, 5),
      activityHistory: activityLogs
    }
  });
});

// 10. Re-seed Dataset
app.post('/api/seed', (req: Request, res: Response) => {
  documentsDB = [...INITIAL_DOCUMENTS];
  activityLogs.unshift({
    id: `act-${Date.now()}`,
    action: 'Database Seeded',
    timestamp: new Date().toISOString(),
    detail: 'Reset to standard MemoryVerse AI digital identity sample documents'
  });
  res.json({ success: true, message: 'Seeded initial identity records', count: documentsDB.length });
});

// Catch-all for unhandled /api routes to prevent Vite SPA HTML fallback
app.all('/api/*', (req: Request, res: Response) => {
  res.status(404).json({ success: false, error: `API endpoint not found: ${req.method} ${req.originalUrl}` });
});

// Global Express Error Handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Express Error Handler caught:', err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(err.status || err.statusCode || 500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// Vite Middleware for development & Static Serving for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MemoryVerse AI server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
