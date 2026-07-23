import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  GitFork, 
  Award, 
  FolderGit2, 
  Briefcase, 
  FileText, 
  Globe, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { SkillNode } from '../types';
import { fetchSkillGraph } from '../services/api';

interface SkillGraphViewProps {
  darkMode: boolean;
}

export const SkillGraphView: React.FC<SkillGraphViewProps> = ({ darkMode }) => {
  const [skills, setSkills] = useState<SkillNode[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);

  useEffect(() => {
    const loadSkills = async () => {
      const list = await fetchSkillGraph();
      setSkills(list);
      if (list.length > 0) setSelectedSkill(list[0]);
    };
    loadSkills();
  }, []);

  return (
    <div id="skill-graph-view-container" className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Title Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
          <GitFork className="w-3.5 h-3.5" />
          <span>Module 9: Hierarchical Skill Verification Graph</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Interactive Skill Breakdown Engine
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Cross-references each skill across verified certificates, resume claims, project reports, internships, and GitHub repos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skills List Column */}
        <div className={`p-5 rounded-2xl border space-y-3 max-h-[600px] overflow-y-auto ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-bold text-sm text-slate-200 mb-2">
            Verified Skills ({skills.length}):
          </h3>

          <div className="space-y-2">
            {skills.map((skillItem) => {
              const isSelected = selectedSkill?.skill === skillItem.skill;
              return (
                <div
                  key={skillItem.skill}
                  onClick={() => setSelectedSkill(skillItem)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/20'
                      : darkMode
                      ? 'bg-white/5 border-white/5 hover:bg-white/10'
                      : 'bg-slate-50 border-slate-200 hover:bg-blue-50/50'
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-xs">{skillItem.skill}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{skillItem.category}</span>
                  </div>

                  <div className="text-right">
                    <span className={`text-xs font-bold block ${isSelected ? 'text-white' : 'text-blue-400'}`}>
                      {skillItem.proficiencyScore}%
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {skillItem.frequency} doc references
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hierarchical Tree Detail Panel */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border flex flex-col justify-between ${
          darkMode ? 'bg-[#0F0F12] border-white/5' : 'bg-slate-900 border-slate-800 text-white'
        }`}>
          {selectedSkill ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4 border-white/5">
                <div>
                  <h3 className="text-2xl font-bold text-white">{selectedSkill.skill}</h3>
                  <p className="text-xs text-blue-400 font-medium mt-0.5">
                    Category: {selectedSkill.category} | Verified Score: {selectedSkill.proficiencyScore}/100
                  </p>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center font-bold text-blue-400 text-lg">
                  {selectedSkill.proficiencyScore}%
                </div>
              </div>

              {/* Hierarchy Tree Visualization */}
              <div className="space-y-4 font-mono text-xs">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 font-bold text-blue-400 flex items-center gap-2">
                  <GitFork className="w-4 h-4" />
                  <span>{selectedSkill.skill}</span>
                </div>

                <div className="pl-6 space-y-3 relative before:absolute before:left-3 before:top-0 before:bottom-0 before:w-0.5 before:bg-white/10">
                  {/* Certificate Branch */}
                  <div className="p-3 rounded-xl bg-[#111114] border border-white/5 space-y-1">
                    <div className="text-blue-400 font-semibold flex items-center gap-2">
                      <Award className="w-3.5 h-3.5" />
                      <span>├── Certificate Proofs ({selectedSkill.relatedCertificates.length})</span>
                    </div>
                    {selectedSkill.relatedCertificates.map((cert, i) => (
                      <p key={i} className="pl-6 text-slate-300 text-[11px]">▪ {cert}</p>
                    ))}
                    {selectedSkill.relatedCertificates.length === 0 && (
                      <p className="pl-6 text-slate-500 text-[11px] font-sans">No standalone certificate uploaded yet.</p>
                    )}
                  </div>

                  {/* Project Branch */}
                  <div className="p-3 rounded-xl bg-[#111114] border border-white/5 space-y-1">
                    <div className="text-emerald-400 font-semibold flex items-center gap-2">
                      <FolderGit2 className="w-3.5 h-3.5" />
                      <span>├── Project Implementations ({selectedSkill.relatedProjects.length})</span>
                    </div>
                    {selectedSkill.relatedProjects.map((proj, i) => (
                      <p key={i} className="pl-6 text-slate-300 text-[11px]">▪ {proj}</p>
                    ))}
                  </div>

                  {/* Internship Branch */}
                  <div className="p-3 rounded-xl bg-[#111114] border border-white/5 space-y-1">
                    <div className="text-amber-400 font-semibold flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>├── Internship References ({selectedSkill.relatedInternships.length})</span>
                    </div>
                    {selectedSkill.relatedInternships.map((intern, i) => (
                      <p key={i} className="pl-6 text-slate-300 text-[11px]">▪ {intern}</p>
                    ))}
                  </div>

                  {/* Resume & GitHub Branch */}
                  <div className="p-3 rounded-xl bg-[#111114] border border-white/5 space-y-1">
                    <div className="text-indigo-400 font-semibold flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5" />
                      <span>└── GitHub & Portfolio Verification ({selectedSkill.relatedGitHub.length})</span>
                    </div>
                    {selectedSkill.relatedGitHub.map((gh, i) => (
                      <p key={i} className="pl-6 text-slate-300 text-[11px]">▪ {gh}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              Select a skill from the list to view its cross-verified identity tree.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
