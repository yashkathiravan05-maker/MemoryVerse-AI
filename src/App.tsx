/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { DocumentUploadView } from './components/DocumentUploadView';
import { DocumentCatalogView } from './components/DocumentCatalogView';
import { RelationshipEngineView } from './components/RelationshipEngineView';
import { TimelineView } from './components/TimelineView';
import { AIChatView } from './components/AIChatView';
import { SkillGraphView } from './components/SkillGraphView';
import { AIInsightsView } from './components/AIInsightsView';
import { ArchitectureView } from './components/ArchitectureView';
import { DocumentPreviewModal } from './components/DocumentPreviewModal';

import { DocumentItem, DashboardStats } from './types';
import { fetchDocuments, fetchDashboardStats, seedDemoData } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const userEmail = 'yashkathiravan05@gmail.com';

  const reloadData = async () => {
    const docs = await fetchDocuments();
    setDocuments(docs);
    const st = await fetchDashboardStats();
    setStats(st);
  };

  useEffect(() => {
    reloadData();
  }, []);

  const handleDocumentAdded = (newDoc: DocumentItem) => {
    setDocuments((prev) => [newDoc, ...prev]);
    reloadData();
  };

  const handleResetSeed = async () => {
    await seedDemoData();
    await reloadData();
  };

  return (
    <div id="memoryverse-root" className={`min-h-screen font-sans flex transition-colors duration-200 ${
      darkMode ? 'bg-[#0A0A0C] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onResetSeed={handleResetSeed}
        docCount={documents.length}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Top Navbar */}
        <Navbar
          onSearch={(q) => {
            setActiveTab('catalog');
          }}
          onNavigate={(tab) => setActiveTab(tab)}
          darkMode={darkMode}
          userEmail={userEmail}
        />

        {/* View Router Content */}
        <main className="flex-1 overflow-y-auto pb-12">
          {activeTab === 'dashboard' && (
            <DashboardView
              stats={stats}
              onNavigate={(t) => setActiveTab(t)}
              onSelectDoc={(doc) => setSelectedDoc(doc)}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'upload' && (
            <DocumentUploadView
              onDocumentAdded={handleDocumentAdded}
              onNavigate={(t) => setActiveTab(t)}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'catalog' && (
            <DocumentCatalogView
              documents={documents}
              onSelectDoc={(doc) => setSelectedDoc(doc)}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'knowledge-graph' && (
            <RelationshipEngineView darkMode={darkMode} />
          )}

          {activeTab === 'timeline' && (
            <TimelineView
              documents={documents}
              onSelectDoc={(doc) => setSelectedDoc(doc)}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'ai-chat' && (
            <AIChatView
              documents={documents}
              onSelectDoc={(doc) => setSelectedDoc(doc)}
              darkMode={darkMode}
            />
          )}

          {activeTab === 'skill-graph' && (
            <SkillGraphView darkMode={darkMode} />
          )}

          {activeTab === 'ai-insights' && (
            <AIInsightsView darkMode={darkMode} />
          )}

          {activeTab === 'architecture' && (
            <ArchitectureView darkMode={darkMode} />
          )}
        </main>
      </div>

      {/* Document Detail Preview Modal */}
      <DocumentPreviewModal
        document={selectedDoc}
        onClose={() => setSelectedDoc(null)}
        darkMode={darkMode}
      />
    </div>
  );
}
