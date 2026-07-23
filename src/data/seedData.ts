import { DocumentItem } from '../types';

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    fileName: 'Yash_Kathiravan_Resume_2026.pdf',
    fileType: 'pdf',
    fileSize: 425000,
    uploadDate: '2026-01-15T10:30:00Z',
    extractedText: `Yash Kathiravan | Computer Science & AI Student
Education: B.Tech Computer Science & Engineering (2022 - 2026) - GPA: 3.9/4.0
Skills: Python, TypeScript, React, Node.js, PyTorch, TensorFlow, Gemini API, FastAPI, Docker, PostgreSQL, Vector Search.
Experience:
- Google AI Research Intern (Summer 2025): Developed scalable RAG pipelines using Gemini 1.5/2.0 and ChromaDB for multi-modal document search, improving search precision by 28%.
Projects:
- MemoryVerse AI: Full-stack AI Digital Identity system analyzing academic certificates, resumes, and projects.
- NeuralVision OCR: High-speed OCR engine for handwritten marksheets and invoices.
Certifications:
- Google Cloud Professional Data Engineer (2024)
- DeepLearning.AI Generative AI Specialization with PyTorch (2023)
Achievements:
- Winner, National AI Hackathon 2026 (1st Place out of 500+ teams)
- Published paper on Transformer Embeddings in IEEE Conference 2025`,
    entities: {
      documentType: 'Resume',
      summary: 'Comprehensive software engineer and AI researcher resume detailing B.Tech studies, Google internship, AI projects, and certifications.',
      organization: 'Google / University',
      date: '2026-01-15',
      year: 2026,
      skills: ['Python', 'TypeScript', 'React', 'Node.js', 'PyTorch', 'TensorFlow', 'Gemini API', 'FastAPI', 'Docker', 'PostgreSQL', 'Vector Search'],
      technologies: ['Gemini API', 'React', 'FastAPI', 'ChromaDB', 'Docker', 'PyTorch'],
      achievements: ['National AI Hackathon Winner (1st Place)', 'IEEE Conference Paper Publication'],
      projectNames: ['MemoryVerse AI', 'NeuralVision OCR'],
      internshipInfo: {
        role: 'AI Research Intern',
        company: 'Google',
        duration: 'May 2025 - August 2025'
      },
      certifications: ['Google Cloud Professional Data Engineer', 'DeepLearning.AI Generative AI Specialization']
    }
  },
  {
    id: 'doc-2',
    fileName: 'Google_Internship_Completion_Letter.pdf',
    fileType: 'pdf',
    fileSize: 310000,
    uploadDate: '2025-08-28T14:20:00Z',
    extractedText: `GOOGLE LLC - INTERNSHIP COMPLETION CERTIFICATE
This is to certify that Yash Kathiravan successfully completed a 12-week AI Research Internship at Google (Mountain View / Remote) from May 15, 2025 to August 20, 2025.
During his internship in the AI Studio & Core LLM team, Yash built advanced Retrieval-Augmented Generation (RAG) benchmarks and optimized embedding vectors using Python, PyTorch, and Gemini APIs. His contributions resulted in a 28% efficiency boost in semantic query processing.
Performance Grade: Exceptional (5/5)`,
    entities: {
      documentType: 'Internship',
      summary: 'Official completion certificate for 12-week Google AI Research Internship in Summer 2025 with Exceptional performance evaluation.',
      organization: 'Google LLC',
      date: '2025-08-20',
      year: 2025,
      skills: ['Python', 'PyTorch', 'Gemini API', 'RAG Architecture', 'Vector Embeddings', 'Semantic Search'],
      technologies: ['Gemini API', 'Python', 'PyTorch', 'ChromaDB'],
      achievements: ['Exceptional Performance Grade (5/5)', '28% Efficiency Boost in Semantic Search'],
      projectNames: ['Multi-Modal RAG Benchmark Engine'],
      internshipInfo: {
        role: 'AI Research Intern',
        company: 'Google LLC',
        duration: '12 Weeks (May - Aug 2025)'
      },
      certifications: ['Google Internship Certificate of Excellence']
    }
  },
  {
    id: 'doc-3',
    fileName: 'DeepLearning_AI_Python_Generative_AI_Cert.pdf',
    fileType: 'pdf',
    fileSize: 180000,
    uploadDate: '2023-11-10T09:15:00Z',
    extractedText: `DEEPLEARNING.AI CERTIFICATE OF COMPLETION
Presented to Yash Kathiravan for successfully completing the 'Generative AI Specialization & Advanced Python Neural Networks' course authorized by DeepLearning.AI and taught by Andrew Ng.
Topics Covered: Transformers, Large Language Models, PyTorch, Python Async, Prompt Engineering, Vector Databases.
Date Issued: November 10, 2023. Verification ID: DL-AI-2023-98421`,
    entities: {
      documentType: 'Certificate',
      summary: 'DeepLearning.AI certification in Generative AI Specialization covering PyTorch, Python, Transformers, and Vector DBs.',
      organization: 'DeepLearning.AI',
      date: '2023-11-10',
      year: 2023,
      skills: ['Python', 'PyTorch', 'Generative AI', 'Transformers', 'Prompt Engineering', 'Vector Databases'],
      technologies: ['Python', 'PyTorch', 'Transformers'],
      achievements: ['Generative AI Specialization Completion'],
      projectNames: [],
      certifications: ['DeepLearning.AI Generative AI Specialization']
    }
  },
  {
    id: 'doc-4',
    fileName: 'AI_Chatbot_Project_Report.docx',
    fileType: 'docx',
    fileSize: 520000,
    uploadDate: '2025-04-12T16:00:00Z',
    extractedText: `PROJECT REPORT: AI Chatbot & Knowledge Assistant
Author: Yash Kathiravan | Date: April 2025
Abstract:
This report presents the design and implementation of an enterprise AI Chatbot utilizing FastAPI, React, and Gemini 1.5 Flash. The system implements a custom hybrid vector search engine using sentence-transformers and SQLite to answer natural language queries over uploaded enterprise documents.
Key Results:
- Evaluated on 1,000 PDF documents with 94.2% answer accuracy.
- Average response latency under 450ms.
Technologies Used: Python, FastAPI, React, Tailwind CSS, Gemini API, SQLite, Docker.`,
    entities: {
      documentType: 'Project',
      summary: 'Technical project report for an enterprise AI Chatbot using FastAPI, React, and Gemini API with hybrid vector search.',
      organization: 'University AI Lab',
      date: '2025-04-12',
      year: 2025,
      skills: ['Python', 'FastAPI', 'React', 'Gemini API', 'SQLite', 'Vector Search', 'System Architecture'],
      technologies: ['Python', 'FastAPI', 'React', 'Gemini API', 'SQLite', 'Tailwind CSS', 'Docker'],
      achievements: ['94.2% Answer Accuracy Benchmark', 'Sub-450ms Latency Architecture'],
      projectNames: ['Enterprise AI Chatbot & Knowledge Assistant'],
      certifications: []
    }
  },
  {
    id: 'doc-5',
    fileName: 'National_Hackathon_Winner_Certificate.png',
    fileType: 'image',
    fileSize: 890000,
    uploadDate: '2026-03-02T11:45:00Z',
    extractedText: `NATIONAL AI HACKATHON 2026 - FIRST PLACE WINNER
This certificate is proudly presented to Yash Kathiravan for winning First Place at the National AI Innovation Hackathon 2026 for building 'MemoryVerse AI' - an autonomous digital identity graph system.
Issued by: National Tech Council & AI Society
Date: March 2, 2026`,
    entities: {
      documentType: 'Achievement',
      summary: '1st Place Trophy and Certificate at the National AI Hackathon 2026 for building MemoryVerse AI.',
      organization: 'National Tech Council',
      date: '2026-03-02',
      year: 2026,
      skills: ['AI Systems', 'Full-Stack Development', 'Rapid Prototyping', 'Gemini API', 'Knowledge Graphs'],
      technologies: ['React', 'Node.js', 'Gemini API', 'Tailwind CSS'],
      achievements: ['1st Place Winner - National AI Hackathon 2026 ($10,000 Grand Prize)'],
      projectNames: ['MemoryVerse AI'],
      certifications: ['National AI Hackathon Winner Certificate']
    }
  },
  {
    id: 'doc-6',
    fileName: 'Academic_Transcript_Sem1-7.pdf',
    fileType: 'pdf',
    fileSize: 640000,
    uploadDate: '2025-12-20T13:10:00Z',
    extractedText: `OFFICIAL ACADEMIC MARK SHEET & TRANSCRIPT
Student: Yash Kathiravan | Reg No: 2022-CS-1088
Department of Computer Science & Engineering
Grade Point Average (GPA): 3.92 / 4.00
Key Course Grades:
- Data Structures & Algorithms: A+ (10.0)
- Operating Systems & Networks: A (9.5)
- Machine Learning & Neural Networks: A+ (10.0)
- Database Management Systems (SQL): A+ (10.0)
- Software Engineering & Design Patterns: A+ (10.0)`,
    entities: {
      documentType: 'Academic',
      summary: 'Official undergraduate transcript showing 3.92 GPA with A+ distinctions in Machine Learning, DSA, and DBMS.',
      organization: 'Department of Computer Science',
      date: '2025-12-20',
      year: 2025,
      skills: ['Data Structures & Algorithms', 'Machine Learning', 'Database Systems', 'Operating Systems', 'Software Engineering'],
      technologies: ['C++', 'Python', 'SQL', 'Linux'],
      achievements: ['3.92 Cumulative GPA', 'A+ Grade in Machine Learning & DSA'],
      projectNames: [],
      certifications: []
    }
  },
  {
    id: 'doc-7',
    fileName: 'GitHub_Portfolio_Repository.link',
    fileType: 'link',
    uploadDate: '2026-02-10T08:00:00Z',
    sourceUrl: 'https://github.com/yash-kathiravan/ai-memoryverse',
    extractedText: `GitHub Repository: yash-kathiravan/ai-memoryverse
Description: Complete AI Digital Identity & Knowledge Graph System powered by Gemini API, React, Express, and Chroma Vector Store.
Stars: 340+ | Forks: 48
Tech Stack: TypeScript, React, Tailwind CSS, Express, Gemini API, Vector Embeddings, Recharts.
Latest Commit: Feb 2026 - Added interactive relationship canvas and automatic career gap analyzer.`,
    entities: {
      documentType: 'Portfolio',
      summary: 'GitHub portfolio link showcasing 340+ star open-source repository for MemoryVerse AI.',
      organization: 'GitHub',
      date: '2026-02-10',
      year: 2026,
      skills: ['Open Source', 'TypeScript', 'React', 'Gemini API', 'Express', 'Vector Search', 'Git'],
      technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Express', 'Gemini API'],
      achievements: ['340+ GitHub Stars', 'Top Open Source Project Trend'],
      projectNames: ['MemoryVerse AI Repository'],
      certifications: []
    }
  }
];
