import React from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  FileText, 
  Network, 
  Clock, 
  MessageSquareCode, 
  GitFork, 
  Sparkles, 
  Cpu, 
  Moon, 
  Sun, 
  User,
  RefreshCw
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onResetSeed: () => void;
  docCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  onResetSeed,
  docCount
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'upload', label: 'AI Document Upload', icon: UploadCloud },
    { id: 'catalog', label: 'Smart Search & Catalog', icon: FileText, badge: docCount },
    { id: 'knowledge-graph', label: 'Relationship Engine', icon: Network },
    { id: 'timeline', label: 'Career Timeline', icon: Clock },
    { id: 'ai-chat', label: 'AI RAG Chat', icon: MessageSquareCode, highlight: true },
    { id: 'skill-graph', label: 'Skill Graph', icon: GitFork },
    { id: 'ai-insights', label: 'AI Insights', icon: Sparkles },
    { id: 'architecture', label: 'System Architecture', icon: Cpu },
  ];

  return (
    <aside id="main-sidebar" className={`w-64 border-r flex flex-col justify-between transition-colors duration-200 shrink-0 ${
      darkMode ? 'bg-[#0F0F12] border-white/5 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
    } backdrop-blur-md z-30`}>
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-blue-500/20 shrink-0">
            <div className="w-3.5 h-3.5 border-2 border-white rotate-45" />
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-white flex items-center gap-1">
              MemoryVerse <span className="text-blue-500 text-xs font-semibold underline underline-offset-4 decoration-2">AI</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">Digital Identity '26</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-white/5 border-l-2 border-blue-500 text-white rounded-r-md'
                    : darkMode
                    ? 'hover:bg-white/5 text-slate-400 hover:text-white rounded-md'
                    : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded-md'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : item.highlight ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                    isActive ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' : darkMode ? 'bg-white/5 text-slate-400' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.highlight && !isActive && (
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer controls & Identity Status */}
      <div className="p-4 border-t border-white/5 space-y-4">
        {/* Identity Status Card */}
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-purple-600/15 border border-blue-500/20">
          <div className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-0.5">Identity Status</div>
          <div className="text-xs text-white font-semibold">Profile 98% Synced</div>
          <div className="w-full h-1.5 bg-white/10 mt-2.5 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[98%] rounded-full"></div>
          </div>
        </div>

        <button
          id="btn-reseed-data"
          onClick={onResetSeed}
          className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
            darkMode ? 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
          title="Reset sample identity data for hackathon evaluation"
        >
          <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
          <span>Reset Sample Records</span>
        </button>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-blue-500/20">
              YK
            </div>
            <div className="text-xs">
              <p className="font-semibold text-slate-200 truncate max-w-[90px]">Yash Kathiravan</p>
              <p className="text-[10px] text-emerald-400">Identity Active</p>
            </div>
          </div>

          <button
            id="btn-theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? 'bg-white/5 hover:bg-white/10 text-amber-400 border border-white/5' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </aside>
  );
};
