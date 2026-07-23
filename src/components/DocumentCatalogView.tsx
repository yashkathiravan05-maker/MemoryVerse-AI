import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  FileText, 
  Award, 
  FolderGit2, 
  Briefcase, 
  Trophy, 
  GraduationCap, 
  Globe, 
  BookOpen, 
  Sparkles, 
  ExternalLink,
  Tag
} from 'lucide-react';
import { DocumentItem, DocumentCategory, SearchResultItem } from '../types';
import { searchDocuments } from '../services/api';

interface DocumentCatalogViewProps {
  documents: DocumentItem[];
  onSelectDoc: (doc: DocumentItem) => void;
  darkMode: boolean;
}

export const DocumentCatalogView: React.FC<DocumentCatalogViewProps> = ({
  documents,
  onSelectDoc,
  darkMode
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const categories: { label: string; icon: any }[] = [
    { label: 'All', icon: FileText },
    { label: 'Resume', icon: FileText },
    { label: 'Certificate', icon: Award },
    { label: 'Internship', icon: Briefcase },
    { label: 'Project', icon: FolderGit2 },
    { label: 'Achievement', icon: Trophy },
    { label: 'Academic', icon: GraduationCap },
    { label: 'Portfolio', icon: Globe },
    { label: 'Research', icon: BookOpen },
  ];

  // Execute smart natural language search
  useEffect(() => {
    const runSearch = async () => {
      setIsSearching(true);
      try {
        const results = await searchDocuments(searchQuery);
        setSearchResults(results);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setIsSearching(false);
      }
    };

    const timer = setTimeout(runSearch, 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Filter results by category
  const filteredDocs = searchResults.filter((res) => {
    if (selectedCategory === 'All') return true;
    return res.document.entities.documentType === selectedCategory;
  });

  return (
    <div id="catalog-view-container" className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
            <Search className="w-3.5 h-3.5" />
            <span>Module 3 & 6: Intelligent Categorization & Natural Language Search</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Document Catalog & Semantic Search
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Search using natural queries like "Show my certificates", "Show AI projects using Python", or "Find documents mentioning machine learning".
          </p>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Natural Language Search (e.g. 'Show my Python certificates', 'Find internship documents')..."
          className={`w-full pl-12 pr-10 py-3.5 rounded-full text-sm font-medium border transition-all focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
            darkMode
              ? 'bg-[#111114] border-white/10 text-white placeholder:text-slate-500'
              : 'bg-white border-slate-300 text-slate-800 placeholder:text-slate-400'
          }`}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.label;
          return (
            <button
              key={cat.label}
              onClick={() => setSelectedCategory(cat.label)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all shrink-0 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : darkMode
                  ? 'bg-[#111114] border border-white/5 text-slate-400 hover:bg-white/5 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDocs.map((item) => {
          const doc = item.document;
          return (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => onSelectDoc(doc)}
              className={`group cursor-pointer p-5 rounded-2xl border transition-all hover:border-blue-500/40 flex flex-col justify-between ${
                darkMode
                  ? 'bg-[#111114] border-white/5 hover:bg-white/5'
                  : 'bg-white border-slate-200 hover:border-blue-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
                    doc.entities.documentType === 'Certificate' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    doc.entities.documentType === 'Project' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    doc.entities.documentType === 'Internship' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    doc.entities.documentType === 'Resume' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                    'bg-white/5 text-slate-400 border-white/10'
                  }`}>
                    {doc.entities.documentType}
                  </span>

                  {item.relevanceScore > 0 && searchQuery && (
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {item.relevanceScore}% match
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                  {doc.fileName}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {doc.entities.summary}
                </p>

                {doc.entities.organization && (
                  <p className="text-[11px] text-slate-400 mt-2 font-medium">
                    🏢 {doc.entities.organization}
                  </p>
                )}

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {doc.entities.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-medium text-slate-300 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                  {doc.entities.skills.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[10px] text-slate-400 font-semibold">
                      +{doc.entities.skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                <span>📅 {doc.entities.date || doc.entities.year}</span>
                <span className="inline-flex items-center gap-1 font-medium text-blue-400 group-hover:translate-x-0.5 transition-transform">
                  <span>View Details</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredDocs.length === 0 && (
        <div className="p-12 text-center text-slate-400 space-y-3">
          <FileText className="w-10 h-10 mx-auto text-slate-500" />
          <p className="font-semibold text-sm">No matching documents found for "{searchQuery}"</p>
          <p className="text-xs text-slate-500">Try searching for keywords like 'Python', 'Google', 'Certificate', or clear your search filter.</p>
        </div>
      )}
    </div>
  );
};
