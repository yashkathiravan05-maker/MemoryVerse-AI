import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Calendar, Building, Award, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { DocumentItem } from '../types';

interface DocumentPreviewModalProps {
  document: DocumentItem | null;
  onClose: () => void;
  darkMode: boolean;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  document: doc,
  onClose,
  darkMode
}) => {
  if (!doc) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 space-y-6 shadow-2xl ${
            darkMode ? 'bg-[#0F0F12] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b pb-4 border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold text-xs shrink-0">
                {doc.entities.documentType.slice(0, 3).toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-base line-clamp-1">{doc.fileName}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {doc.entities.documentType}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {doc.entities.organization || 'Verified Credential'}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Sections */}
          <div className="space-y-5 text-xs">
            {/* AI Summary Box */}
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-1">
              <span className="font-bold text-blue-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Gemini Executive Summary</span>
              </span>
              <p className="text-slate-300 leading-relaxed">{doc.entities.summary}</p>
            </div>

            {/* Entity Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#111114] border border-white/5 space-y-2">
                <h4 className="font-bold text-blue-400">Verified Skills & Technologies</h4>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {doc.entities.skills.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded-lg bg-white/5 text-slate-200 border border-white/10 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#111114] border border-white/5 space-y-2">
                <h4 className="font-bold text-emerald-400">Achievements & Certifications</h4>
                <ul className="list-disc pl-4 space-y-1 text-slate-300">
                  {doc.entities.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                  {doc.entities.certifications.map((cert, i) => (
                    <li key={`cert-${i}`}>{cert}</li>
                  ))}
                  {doc.entities.achievements.length === 0 && doc.entities.certifications.length === 0 && (
                    <p className="text-slate-500 font-sans">No extra achievements flagged.</p>
                  )}
                </ul>
              </div>
            </div>

            {/* Extracted Text Content */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-300">Extracted Raw Content Excerpt</h4>
              <div className="p-4 rounded-xl bg-[#111114] border border-white/5 font-mono text-[11px] text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {doc.extractedText}
              </div>
            </div>

            {doc.sourceUrl && (
              <div className="pt-2">
                <a
                  href={doc.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
                >
                  <span>Open External Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
