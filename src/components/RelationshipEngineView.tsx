import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Network, 
  Sparkles, 
  Search, 
  Filter, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  CheckCircle2,
  Info
} from 'lucide-react';
import { KnowledgeGraphData, KnowledgeNode } from '../types';
import { fetchRelationshipGraph } from '../services/api';

interface RelationshipEngineViewProps {
  darkMode: boolean;
}

export const RelationshipEngineView: React.FC<RelationshipEngineViewProps> = ({ darkMode }) => {
  const [graphData, setGraphData] = useState<KnowledgeGraphData>({ nodes: [], edges: [] });
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    const loadGraph = async () => {
      const data = await fetchRelationshipGraph();
      setGraphData(data);
      if (data.nodes.length > 0) {
        setSelectedNode(data.nodes[0]);
      }
    };
    loadGraph();
  }, []);

  const filteredNodes = graphData.nodes.filter((node) => {
    if (selectedTypeFilter !== 'all' && node.type !== selectedTypeFilter) return false;
    if (searchQuery && !node.label.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const connectedEdges = selectedNode
    ? graphData.edges.filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
    : [];

  const connectedNodes = selectedNode
    ? graphData.nodes.filter((n) =>
        connectedEdges.some((e) => (e.source === selectedNode.id && e.target === n.id) || (e.target === selectedNode.id && e.source === n.id))
      )
    : [];

  return (
    <div id="relationship-view-container" className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
            <Network className="w-3.5 h-3.5" />
            <span>Module 4: Autonomous Relationship Engine & Knowledge Graph</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Career Knowledge Graph
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automatically maps relationships: Python Certificate → Skill Verticals → AI Chatbot Project → Google Internship → Career Growth Trajectory.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex items-center gap-2 flex-wrap">
          {['all', 'career', 'certificate', 'project', 'internship', 'skill'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedTypeFilter(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all capitalize ${
                selectedTypeFilter === type
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : darkMode
                  ? 'bg-[#111114] border border-white/5 text-slate-400 hover:bg-white/5 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Main Canvas & Detail Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Graph Canvas Container */}
        <div className={`lg:col-span-2 relative p-6 rounded-2xl border overflow-hidden min-h-[480px] flex flex-col justify-between ${
          darkMode ? 'bg-[#0F0F12] border-white/5' : 'bg-slate-900 border-slate-800 text-white'
        }`}>
          {/* Subtle Canvas Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

          {/* Canvas Controls */}
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search nodes in graph..."
                className="w-full pl-9 pr-3 py-1.5 rounded-full text-xs bg-black/40 border border-white/10 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
                className="p-1.5 rounded-lg bg-black/40 hover:bg-white/10 border border-white/10 text-slate-300"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))}
                className="p-1.5 rounded-lg bg-black/40 hover:bg-white/10 border border-white/10 text-slate-300"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 rounded-lg bg-black/40 hover:bg-white/10 border border-white/10 text-slate-300"
                title="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Graph Nodes Grid Display */}
          <div 
            className="relative z-10 my-auto py-8 transition-transform duration-300 flex flex-wrap items-center justify-center gap-6 max-w-2xl mx-auto"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {filteredNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <motion.div
                  key={node.id}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedNode(node)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all flex flex-col items-center justify-center text-center max-w-[150px] ${
                    isSelected
                      ? 'ring-2 ring-blue-500 bg-[#111114] border-blue-500 shadow-xl shadow-blue-500/20'
                      : 'bg-[#111114]/80 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs text-white mb-2 shadow-md"
                    style={{ backgroundColor: node.color }}
                  >
                    {node.label.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="font-semibold text-xs text-slate-100 truncate w-full">
                    {node.label}
                  </span>
                  <span className="text-[10px] text-slate-400 capitalize mt-0.5">
                    {node.type}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="relative z-10 text-[11px] text-slate-400 flex items-center justify-between pt-4 border-t border-white/5">
            <span>Showing {filteredNodes.length} connected entities</span>
            <span className="text-blue-400 font-medium">Click any node to inspect relationship details</span>
          </div>
        </div>

        {/* Node Relationship Detail Panel */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        } space-y-4`}>
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b pb-4 border-slate-800/30">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm text-white shadow-lg"
                  style={{ backgroundColor: selectedNode.color }}
                >
                  {selectedNode.label.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-100">{selectedNode.label}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-violet-300">
                    {selectedNode.type} Entity
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
                  <Network className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Direct Relationships ({connectedNodes.length}):</span>
                </h4>

                <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                  {connectedNodes.map((cNode) => (
                    <div
                      key={cNode.id}
                      onClick={() => setSelectedNode(cNode)}
                      className="p-3 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-slate-700 cursor-pointer flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cNode.color }} />
                        <span className="font-semibold text-slate-200">{cNode.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 capitalize">{cNode.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                <p className="font-bold text-slate-300 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Verified Identity Connection</span>
                </p>
                <p>
                  This entity is cross-validated across uploaded resume credentials, project reports, and official certificates.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              Select a node in the graph to view direct relationships.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
