import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UploadCloud, 
  FileText, 
  Link as LinkIcon, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  FileCode,
  Image as ImageIcon,
  Check
} from 'lucide-react';
import { DocumentItem } from '../types';
import { uploadDocumentFile, analyzeLink } from '../services/api';

interface DocumentUploadViewProps {
  onDocumentAdded: (doc: DocumentItem) => void;
  onNavigate: (tab: string) => void;
  darkMode: boolean;
}

export const DocumentUploadView: React.FC<DocumentUploadViewProps> = ({
  onDocumentAdded,
  onNavigate,
  darkMode
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [processedDoc, setProcessedDoc] = useState<DocumentItem | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Link upload state
  const [linkInput, setLinkInput] = useState('');
  const [linkType, setLinkType] = useState('Portfolio');
  const [isLinkAnalyzing, setIsLinkAnalyzing] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(10);
    setStatusMessage(`Uploading ${file.name}...`);
    setErrorMessage('');
    setProcessedDoc(null);

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 85) {
            clearInterval(progressInterval);
            return 85;
          }
          return prev + 15;
        });
      }, 300);

      setStatusMessage('Gemini AI analyzing text, entities, skills & certifications...');
      const newDoc = await uploadDocumentFile(file);

      clearInterval(progressInterval);
      setUploadProgress(100);
      setStatusMessage('Document successfully analyzed & added to Digital Identity Graph!');
      setProcessedDoc(newDoc);
      onDocumentAdded(newDoc);
    } catch (err: any) {
      console.error('File upload error:', err);
      setErrorMessage(err.message || 'Failed to upload and analyze document');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleAnalyzeLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkInput.trim()) return;

    setIsLinkAnalyzing(true);
    setErrorMessage('');
    setProcessedDoc(null);

    try {
      const newDoc = await analyzeLink(linkInput.trim(), linkType);
      setProcessedDoc(newDoc);
      onDocumentAdded(newDoc);
      setLinkInput('');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to analyze link');
    } finally {
      setIsLinkAnalyzing(false);
    }
  };

  return (
    <div id="upload-view-container" className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Title Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-2">
          <UploadCloud className="w-3.5 h-3.5" />
          <span>Module 1 & 2: AI Document Upload & Multimodal Understanding</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Upload Documents & Web Profiles
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Upload certificates, resumes, internship letters, mark sheets, or portfolio links. Gemini AI automatically parses text, extracts skills, technologies, certifications, and updates your career relationship graph.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main File Drag & Drop Box */}
        <div className="md:col-span-2 space-y-4">
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative p-8 rounded-2xl border-2 border-dashed text-center transition-all flex flex-col items-center justify-center min-h-[300px] ${
              dragActive
                ? 'border-blue-500 bg-blue-500/10 scale-[1.01]'
                : darkMode
                ? 'bg-[#111114] border-white/10 hover:border-blue-500/50 hover:bg-white/5'
                : 'bg-white border-slate-300 hover:border-blue-400'
            }`}
          >
            <input
              id="file-upload-input"
              type="file"
              onChange={handleFileInputChange}
              accept=".pdf,.docx,.doc,.png,.jpg,.jpeg,.txt"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              disabled={isUploading}
            />

            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mb-4">
              <UploadCloud className="w-8 h-8" />
            </div>

            <h3 className="font-bold text-base text-white">
              Drag & Drop your document here
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm">
              Supports <span className="text-slate-200 font-semibold">PDF, DOCX, Certificates, Images (OCR), Academic Transcripts</span>
            </p>

            <button
              type="button"
              className="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md pointer-events-none"
            >
              Browse Local Files
            </button>
          </div>

          {/* Progress Indicator */}
          {isUploading && (
            <div className="p-5 rounded-2xl bg-[#111114] border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                  <span>{statusMessage}</span>
                </span>
                <span className="text-blue-400">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Error Notice */}
          {errorMessage && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Link Analyzer (GitHub & Portfolio Links) */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
          darkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
        } space-y-4`}>
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-blue-400" />
              <span>Portfolio & GitHub Link</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste GitHub repository URL or live portfolio link to extract open-source contributions & skills.
            </p>

            <form onSubmit={handleAnalyzeLinkSubmit} className="mt-4 space-y-3">
              <div>
                <label className="text-[11px] font-medium text-slate-400 block mb-1">
                  Category
                </label>
                <select
                  value={linkType}
                  onChange={(e) => setLinkType(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium border ${
                    darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="Portfolio">Portfolio Link</option>
                  <option value="Project">GitHub Repository</option>
                  <option value="Achievement">Hackathon / Award</option>
                  <option value="Research">Research Paper Link</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-slate-400 block mb-1">
                  URL Address
                </label>
                <input
                  type="url"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="https://github.com/username/project"
                  required
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium border ${
                    darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={isLinkAnalyzing}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLinkAnalyzing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing Link with Gemini...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Analyze & Extract Link</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[11px] text-slate-400">
            💡 <span className="font-semibold text-slate-300">Supported Documents:</span> Resumes, Internship Completion Letters, DeepLearning.AI Certs, Mark sheets, GitHub repos, Research papers.
          </div>
        </div>
      </div>

      {/* Extracted JSON Entities Preview (Module 2 Output) */}
      {processedDoc && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-[#111114] border border-blue-500/30 space-y-4"
        >
          <div className="flex items-center justify-between border-b pb-3 border-white/5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Extracted Document Intelligence</span>
            </div>
            <button
              onClick={() => onNavigate('catalog')}
              className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-medium hover:bg-blue-500 transition-colors"
            >
              View in Catalog
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <p className="text-slate-400"><strong className="text-slate-200">Filename:</strong> {processedDoc.fileName}</p>
              <p className="text-slate-400"><strong className="text-slate-200">Detected Category:</strong> <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-medium border border-blue-500/20">{processedDoc.entities.documentType}</span></p>
              <p className="text-slate-400"><strong className="text-slate-200">Organization:</strong> {processedDoc.entities.organization || 'N/A'}</p>
              <p className="text-slate-400"><strong className="text-slate-200">Date:</strong> {processedDoc.entities.date || processedDoc.entities.year}</p>
              <p className="text-slate-400"><strong className="text-slate-200">Summary:</strong> {processedDoc.entities.summary}</p>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-slate-400 font-semibold block mb-1">Detected Skills:</span>
                <div className="flex flex-wrap gap-1.5">
                  {processedDoc.entities.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {processedDoc.entities.achievements.length > 0 && (
                <div>
                  <span className="text-slate-400 font-semibold block mb-1">Achievements:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-300">
                    {processedDoc.entities.achievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
