import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Clock, 
  Award, 
  Briefcase, 
  FolderGit2, 
  Trophy, 
  GraduationCap, 
  Calendar, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { DocumentItem } from '../types';

interface TimelineViewProps {
  documents: DocumentItem[];
  onSelectDoc: (doc: DocumentItem) => void;
  darkMode: boolean;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ documents, onSelectDoc, darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Convert documents into chronological timeline milestones
  const timelineItems = documents
    .map((doc) => {
      const year = doc.entities.year || new Date(doc.uploadDate).getFullYear();
      return {
        id: doc.id,
        year,
        dateStr: doc.entities.date || `${year}`,
        title: doc.fileName.replace(/\.(pdf|docx|png|jpg|link)$/i, '').replace(/_/g, ' '),
        category: doc.entities.documentType,
        organization: doc.entities.organization || 'Verified Credential',
        description: doc.entities.summary,
        skills: doc.entities.skills,
        document: doc
      };
    })
    .sort((a, b) => b.year - a.year); // Descending chronological

  const categories = ['All', 'Certificate', 'Internship', 'Project', 'Achievement', 'Academic'];

  const filteredItems = timelineItems.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  // Group by year
  const yearGroups = filteredItems.reduce((acc, item) => {
    if (!acc[item.year]) acc[item.year] = [];
    acc[item.year].push(item);
    return acc;
  }, {} as Record<number, typeof timelineItems>);

  const sortedYears = Object.keys(yearGroups).map(Number).sort((a, b) => b - a);

  return (
    <div id="timeline-view-container" className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Module 5: Automated Chronological Career Timeline</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Academic & Career Journey Timeline
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automatically organized chronology generated from parsed documents, certificates, and achievements.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : darkMode
                  ? 'bg-[#111114] border border-white/5 text-slate-400 hover:bg-white/5 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Chronological Timeline */}
      <div className="relative pl-6 md:pl-10 space-y-12 before:absolute before:left-3 md:before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-blue-500/30">
        {sortedYears.map((year) => (
          <div key={year} className="space-y-6 relative">
            {/* Year Node Badge */}
            <div className="sticky top-20 z-10 -ml-6 md:-ml-10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-lg shadow-blue-500/20 ring-4 ring-[#0A0A0C]">
                {year.toString().slice(-2)}
              </div>
              <span className="text-xl font-bold text-white tracking-tight bg-[#0A0A0C] px-3 py-1 rounded-xl border border-white/10">
                {year}
              </span>
            </div>

            {/* Milestones in this year */}
            <div className="space-y-4 pl-2">
              {yearGroups[year].map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => onSelectDoc(item.document)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer group hover:border-blue-500/40 ${
                    darkMode
                      ? 'bg-[#111114] border-white/5 hover:bg-white/5'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          item.category === 'Certificate' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                          item.category === 'Project' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          item.category === 'Internship' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                        }`}>
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {item.organization}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-medium text-slate-300 border border-white/10"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="text-[11px] font-medium text-slate-400 block">
                        {item.dateStr}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-400 mt-2">
                        <span>Inspect</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
