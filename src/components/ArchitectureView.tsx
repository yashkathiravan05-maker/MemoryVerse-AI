import React from 'react';
import { motion } from 'motion/react';
import { Cpu, FileText, Sparkles, CheckCircle2, ShieldCheck, Database, Server, Terminal } from 'lucide-react';

interface ArchitectureViewProps {
  darkMode: boolean;
}

export const ArchitectureView: React.FC<ArchitectureViewProps> = ({ darkMode }) => {
  return (
    <div id="architecture-view-container" className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Title Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
          <Cpu className="w-3.5 h-3.5" />
          <span>System Architecture & Production Specifications</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          MemoryVerse AI Architecture & Documentation
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Complete high-level system flow diagram, technologies, RAG implementation, and hackathon presentation guidelines.
        </p>
      </div>

      {/* System Flow Diagram */}
      <div className={`p-8 rounded-2xl border space-y-6 ${
        darkMode ? 'bg-[#0F0F12] border-white/5' : 'bg-slate-900 border-slate-800 text-white'
      }`}>
        <h3 className="font-bold text-base text-blue-400 flex items-center gap-2">
          <Server className="w-4 h-4" />
          <span>End-to-End System Pipeline</span>
        </h3>

        <div className="my-6 p-6 rounded-xl bg-[#111114] border border-white/5 space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300">
            <span className="font-bold">USER LAYER</span>
            <span>PDF / DOCX / Scanned Images / GitHub Profile Links</span>
          </div>
          <div className="text-center text-slate-500 text-sm">↓ Drag & Drop Upload</div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
            <span className="font-bold">FRONTEND (React 19 + Tailwind CSS)</span>
            <span>Framer Motion + Recharts + Single Screen Navigation</span>
          </div>
          <div className="text-center text-slate-500 text-sm">↓ Express REST API (/api/documents/upload)</div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
            <span className="font-bold">BACKEND (Node.js Express + TS)</span>
            <span>Multer + pdf-parse + mammoth Document Text Extractors</span>
          </div>
          <div className="text-center text-slate-500 text-sm">↓ Structured JSON Prompting</div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
            <span className="font-bold">GEMINI 3.6 FLASH AI ENGINE</span>
            <span>Entity Extraction (Skills, Tech, Certs, Achievements) + RAG QA</span>
          </div>
          <div className="text-center text-slate-500 text-sm">↓ Store Metadata & Embeddings</div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300">
            <span className="font-bold">STORAGE & VECTOR STORE</span>
            <span>In-Memory Document DB + Semantic Vector Search Engine</span>
          </div>
          <div className="text-center text-slate-500 text-sm">↓ Synthesize Graph & Visual Analytics</div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300">
            <span className="font-bold">DIGITAL IDENTITY DASHBOARD</span>
            <span>Timeline + Knowledge Canvas + Skill Trees + AI Career Insights</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Breakdown Table */}
      <div className={`p-6 rounded-2xl border space-y-4 ${
        darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
      }`}>
        <h3 className="font-bold text-base text-white flex items-center gap-2 border-b pb-3 border-white/5">
          <Terminal className="w-4 h-4 text-blue-400" />
          <span>Technology Stack Details</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
            <h4 className="font-bold text-blue-400">Frontend Layer</h4>
            <p className="text-slate-300">▪ React 19 + TypeScript + Vite</p>
            <p className="text-slate-300">▪ Tailwind CSS + Motion (Framer Motion)</p>
            <p className="text-slate-300">▪ Lucide React Icons + Recharts Analytics</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
            <h4 className="font-bold text-blue-400">Backend & AI Layer</h4>
            <p className="text-slate-300">▪ Node.js + Express Server (Port 3000)</p>
            <p className="text-slate-300">▪ @google/genai SDK (Gemini 3.6 Flash)</p>
            <p className="text-slate-300">▪ Multer, pdf-parse, mammoth, Gemini Multimodal</p>
          </div>
        </div>
      </div>

      {/* README Summary Section */}
      <div className={`p-6 rounded-2xl border space-y-4 ${
        darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
      }`}>
        <h3 className="font-bold text-base text-white flex items-center gap-2 border-b pb-3 border-white/5">
          <FileText className="w-4 h-4 text-emerald-400" />
          <span>Project README & Hackathon Notes</span>
        </h3>

        <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
          <p><strong className="text-white">Project Overview:</strong> MemoryVerse AI '26 is an AI-powered Digital Identity System designed to convert fragmented academic marksheets, resume PDFs, internship letters, and GitHub profile links into an interconnected knowledge graph.</p>
          <p><strong className="text-white">Key Capabilities:</strong> Multi-modal document upload, automated entity parsing with Gemini AI, interactive knowledge relationship graph, natural language semantic document search, RAG-grounded chatbot, and AI-driven career skill gap analytics.</p>
        </div>
      </div>
    </div>
  );
};
