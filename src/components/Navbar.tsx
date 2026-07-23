import React, { useState } from 'react';
import { Search, Sparkles, UploadCloud, ShieldCheck, UserCheck } from 'lucide-react';

interface NavbarProps {
  onSearch: (q: string) => void;
  onNavigate: (tab: string) => void;
  darkMode: boolean;
  userEmail: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearch, onNavigate, darkMode, userEmail }) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
      onNavigate('catalog');
    }
  };

  return (
    <header id="main-navbar" className={`h-16 border-b px-6 flex items-center justify-between shrink-0 transition-colors ${
      darkMode ? 'bg-[#0A0A0C]/90 border-white/5 text-slate-100' : 'bg-white/90 border-slate-200 text-slate-900'
    } backdrop-blur-md sticky top-0 z-20`}>
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          id="navbar-search-input"
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search documents, skills, projects (e.g. 'Show AI projects')..."
          className={`w-full pl-10 pr-4 py-1.5 rounded-full text-xs font-medium border transition-all focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
            darkMode
              ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500'
              : 'bg-slate-100 border-slate-200 text-slate-800 placeholder:text-slate-400'
          }`}
        />
      </form>

      {/* Right Action Controls */}
      <div className="flex items-center gap-3">
        {/* Quick Upload Button */}
        <button
          id="btn-quick-upload"
          onClick={() => onNavigate('upload')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-colors"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Document</span>
        </button>

        {/* AI RAG Assistant Button */}
        <button
          id="btn-quick-ai-chat"
          onClick={() => onNavigate('ai-chat')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border transition-colors ${
            darkMode
              ? 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
              : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
          }`}
        >
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>Ask AI Chat</span>
        </button>

        {/* User Status Badge */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs border ${
          darkMode ? 'bg-white/5 border-white/5 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
        }`}>
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-slate-200 hidden md:inline">{userEmail}</span>
        </div>
      </div>
    </header>
  );
};
