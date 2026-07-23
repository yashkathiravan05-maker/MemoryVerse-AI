import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { 
  Sparkles, 
  TrendingUp, 
  AlertCircle, 
  BookOpen, 
  FileText, 
  Compass, 
  CheckCircle2,
  Award,
  Loader2
} from 'lucide-react';
import { AIInsightsData } from '../types';
import { fetchAIInsights } from '../services/api';

interface AIInsightsViewProps {
  darkMode: boolean;
}

export const AIInsightsView: React.FC<AIInsightsViewProps> = ({ darkMode }) => {
  const [insights, setInsights] = useState<AIInsightsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadInsights = async () => {
      setIsLoading(true);
      const data = await fetchAIInsights();
      setInsights(data);
      setIsLoading(false);
    };
    loadInsights();
  }, []);

  if (isLoading || !insights) {
    return (
      <div className="p-12 flex flex-col items-center justify-center min-h-[400px] text-center space-y-3">
        <Loader2 className="w-8 h-8 text-violet-400 animate-spin" />
        <h3 className="font-bold text-sm text-slate-200">Generating AI Career & Portfolio Insights...</h3>
        <p className="text-xs text-slate-400">Gemini AI is calculating career growth scores, identifying skill gaps, and generating resume recommendations.</p>
      </div>
    );
  }

  const radarData = insights.learningProgress.map((lp) => ({
    category: lp.category,
    progress: lp.progress,
    fullMark: 100
  }));

  return (
    <div id="ai-insights-view-container" className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Title Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Module 10: Automated AI Career Growth & Skill Gap Analytics</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          AI Career Intelligence & Portfolio Optimization
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Real-time AI evaluation of your digital identity documents to accelerate career growth and eliminate skill gaps.
        </p>
      </div>

      {/* Top Banner: Growth Score & Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Growth Score Box */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        }`}>
          <div>
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block mb-1">
              Overall Digital Identity Strength
            </span>
            <div className="flex items-baseline gap-3 my-2">
              <span className="text-5xl font-bold text-white tracking-tight">
                {insights.careerGrowthScore}
              </span>
              <span className="text-sm font-semibold text-emerald-400">/ 100 Growth Index</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mt-2">
              Your profile ranks in the top 5% of candidate portfolios due to demonstrated multi-modal RAG expertise, Google Research Internship experience, and National Hackathon victories.
            </p>
          </div>

          <div className="pt-4 mt-6 border-t border-white/5 space-y-2">
            <h4 className="text-xs font-bold text-slate-200">Top Verified Competencies:</h4>
            <div className="flex flex-wrap gap-1.5">
              {insights.topSkills.map((sk) => (
                <span key={sk} className="px-2.5 py-1 rounded-xl bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Progress Radar Chart */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        } flex flex-col justify-between`}>
          <div className="flex items-center justify-between border-b pb-3 border-white/5">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span>Competency Coverage Radar</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">Cross-Verified Data</span>
          </div>

          <div className="h-60 my-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#27272a" />
                <PolarAngleAxis dataKey="category" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#3f3f46" />
                <Radar name="Yash Kathiravan" dataKey="progress" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Skill Gaps & Course Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skill Gap Analysis */}
        <div className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-bold text-base text-white flex items-center gap-2 border-b pb-3 border-white/5">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            <span>AI Detected Skill Gaps</span>
          </h3>

          <div className="space-y-3">
            {insights.skillGaps.map((gap, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-200">{gap.gap}</h4>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    gap.importance === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {gap.importance} Priority
                  </span>
                </div>
                <p className="text-xs text-slate-400">{gap.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Courses */}
        <div className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-bold text-base text-white flex items-center gap-2 border-b pb-3 border-white/5">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <span>Recommended Courses & Certifications</span>
          </h3>

          <div className="space-y-3">
            {insights.recommendedCourses.map((course, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-200">{course.title}</h4>
                  <span className="text-[10px] text-blue-400 font-semibold">{course.platform}</span>
                </div>
                <p className="text-xs text-slate-400">{course.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resume Suggestions & Career Trajectory Matches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Resume Suggestions */}
        <div className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-bold text-base text-white flex items-center gap-2 border-b pb-3 border-white/5">
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>Resume Improvement Suggestions</span>
          </h3>

          <ul className="space-y-2.5">
            {insights.resumeSuggestions.map((sug, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300 p-3 rounded-xl bg-white/5 border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{sug}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Career Trajectory Matches */}
        <div className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-bold text-base text-white flex items-center gap-2 border-b pb-3 border-white/5">
            <Compass className="w-4 h-4 text-blue-400" />
            <span>Optimal Career Trajectory Matches</span>
          </h3>

          <div className="space-y-3">
            {insights.careerSuggestions.map((car, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-200">{car.title}</h4>
                  <span className="text-xs font-bold text-emerald-400">{car.fitScore}% Fit Match</span>
                </div>
                <p className="text-xs text-slate-400">{car.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
