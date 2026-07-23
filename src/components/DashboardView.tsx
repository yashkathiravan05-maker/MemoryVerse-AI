import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Award, 
  FolderGit2, 
  Cpu, 
  Briefcase, 
  Trophy, 
  ArrowRight, 
  Upload, 
  Clock, 
  Sparkles,
  Network,
  ExternalLink
} from 'lucide-react';
import { DashboardStats, DocumentItem } from '../types';

interface DashboardViewProps {
  stats: DashboardStats | null;
  onNavigate: (tab: string) => void;
  onSelectDoc: (doc: DocumentItem) => void;
  darkMode: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ stats, onNavigate, onSelectDoc, darkMode }) => {
  if (!stats) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="flex items-center gap-3 text-indigo-400">
          <Sparkles className="w-6 h-6 animate-spin" />
          <span className="font-semibold text-sm">Synthesizing Digital Identity Dashboard...</span>
        </div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Documents', count: stats.totalDocuments, icon: FileText, color: 'bg-blue-500/10 border-blue-500/20 text-blue-400', tab: 'catalog' },
    { title: 'Certificates', count: stats.certificates, icon: Award, color: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400', tab: 'catalog' },
    { title: 'Projects', count: stats.projects, icon: FolderGit2, color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', tab: 'catalog' },
    { title: 'Verified Skills', count: stats.skillsCount, icon: Cpu, color: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400', tab: 'skill-graph' },
    { title: 'Internships', count: stats.internships, icon: Briefcase, color: 'bg-amber-500/10 border-amber-500/20 text-amber-400', tab: 'catalog' },
    { title: 'Achievements', count: stats.achievements, icon: Trophy, color: 'bg-purple-500/10 border-purple-500/20 text-purple-400', tab: 'catalog' },
  ];

  return (
    <div id="dashboard-view-container" className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Hero Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950/40 via-[#111114] to-[#0F0F12] border border-blue-500/20 p-8 shadow-xl"
      >
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Digital Identity Graph Engine v2026</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Welcome back, Yash Kathiravan
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your academic and professional journey is fully analyzed into structured intelligence. <span className="text-blue-400 font-medium">{stats.totalDocuments} verified documents</span> mapping <span className="text-cyan-400 font-medium">{stats.skillsCount} skills</span> into an interactive career knowledge graph.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="btn-dash-upload-doc"
              onClick={() => onNavigate('upload')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md shadow-blue-500/20 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Upload New Document</span>
            </button>
            <button
              id="btn-dash-rag-chat"
              onClick={() => onNavigate('ai-chat')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-medium text-xs border border-white/10 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Chat with Portfolio</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Animated Statistics Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onNavigate(card.tab)}
              className={`group cursor-pointer p-5 rounded-2xl border transition-all hover:border-blue-500/40 ${
                darkMode
                  ? 'bg-[#111114] border-white/5 hover:bg-white/5'
                  : 'bg-white border-slate-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2.5 rounded-xl border ${card.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-3xl font-bold text-white tracking-tight">{card.count}</p>
              <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-1">{card.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Grid: Recent Uploads & Knowledge Graph Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Uploads List */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        } space-y-4`}>
          <div className="flex items-center justify-between border-b pb-4 border-white/5">
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Recent Uploads & Extracted Intelligence</span>
              </h3>
              <p className="text-xs text-slate-400">Documents parsed by Gemini AI with entity detection</p>
            </div>
            <button
              onClick={() => onNavigate('catalog')}
              className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {stats.recentUploads.map((doc) => (
              <div
                key={doc.id}
                onClick={() => onSelectDoc(doc)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  darkMode
                    ? 'bg-white/5 border-white/5 hover:border-blue-500/30 hover:bg-white/10'
                    : 'bg-slate-50 border-slate-200 hover:bg-blue-50/50 hover:border-blue-200'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border ${
                    doc.entities.documentType === 'Certificate' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    doc.entities.documentType === 'Project' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    doc.entities.documentType === 'Internship' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                  }`}>
                    {doc.entities.documentType.slice(0, 3).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-medium text-xs text-slate-200 truncate">{doc.fileName}</h4>
                    <p className="text-[11px] text-slate-400 truncate max-w-md">{doc.entities.summary}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {doc.entities.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-medium text-slate-300 border border-white/10">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] font-medium text-slate-400 block">
                    {new Date(doc.uploadDate).toLocaleDateString()}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-400 mt-1">
                    <span>Inspect</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Graph Quick Entry */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        } space-y-4`}>
          <div>
            <div className="flex items-center justify-between border-b pb-4 border-white/5">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Network className="w-4 h-4 text-blue-400" />
                <span>Relationship Engine</span>
              </h3>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium border border-blue-500/20">
                Interactive
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Synthesizing relationships between Python Certificates → Skill Verticals → AI Chatbot Project → Google Internship → Senior Engineering Career Path.
            </p>

            <div className="my-6 p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-blue-400">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>Python Certification</span>
              </div>
              <div className="pl-4 text-slate-500 text-[10px]">↓ (Validates Skill)</div>
              <div className="flex items-center gap-2 text-cyan-400 pl-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Python & Vector Search Skill</span>
              </div>
              <div className="pl-6 text-slate-500 text-[10px]">↓ (Implemented In)</div>
              <div className="flex items-center gap-2 text-emerald-400 pl-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>AI Chatbot & MemoryVerse</span>
              </div>
              <div className="pl-8 text-slate-500 text-[10px]">↓ (Evaluated During)</div>
              <div className="flex items-center gap-2 text-amber-400 pl-6">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Google Research Internship</span>
              </div>
            </div>
          </div>

          <button
            id="btn-dash-open-kg"
            onClick={() => onNavigate('knowledge-graph')}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md shadow-blue-500/20 transition-colors flex items-center justify-center gap-2"
          >
            <span>Launch Knowledge Graph Canvas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Activity History & Quick Timeline */}
      <div className={`p-6 rounded-2xl border ${
        darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-4 border-white/5 mb-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <span>Digital Identity Activity Stream</span>
          </h3>
          <button
            onClick={() => onNavigate('timeline')}
            className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            <span>Open Visual Timeline</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.activityHistory.map((act) => (
            <div key={act.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="font-semibold text-blue-400">{act.action}</span>
                <span className="text-[10px]">{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <p className="text-slate-300 font-medium line-clamp-2">{act.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
