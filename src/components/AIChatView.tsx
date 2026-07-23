import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquareCode, 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  Loader2, 
  FileText, 
  ExternalLink,
  HelpCircle
} from 'lucide-react';
import { ChatMessage, DocumentItem } from '../types';
import { sendChatMessage } from '../services/api';

interface AIChatViewProps {
  documents: DocumentItem[];
  onSelectDoc: (doc: DocumentItem) => void;
  darkMode: boolean;
}

export const AIChatView: React.FC<AIChatViewProps> = ({ documents, onSelectDoc, darkMode }) => {
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text: "Hello! I am your MemoryVerse AI Assistant. I have analyzed all your uploaded academic marksheets, Google internship letters, DeepLearning.AI certificates, and GitHub repositories. Ask me anything about your skills, project achievements, or career history!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "What certifications do I have?",
    "Which projects use Python and Gemini API?",
    "What skills are mentioned in my resume?",
    "Summarize my internship experience at Google.",
    "What are my highest hackathon achievements?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputMsg;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMsg('');
    setIsLoading(true);

    try {
      const response = await sendChatMessage(query, messages);

      const assistantMsg: ChatMessage = {
        id: `msg-a-${Date.now()}`,
        sender: 'assistant',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: response.sources
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          sender: 'assistant',
          text: "I encountered an error retrieving document information. Please try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-chat-view-container" className="p-6 max-w-5xl mx-auto h-[calc(100vh-6rem)] flex flex-col justify-between space-y-4">
      {/* Title Header */}
      <div className="shrink-0 flex items-center justify-between border-b pb-3 border-white/5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20 mb-1">
            <MessageSquareCode className="w-3.5 h-3.5" />
            <span>Module 7: Retrieval-Augmented Generation (RAG) Document Chatbot</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Chat with Your Personal Identity Vault
          </h2>
        </div>

        <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-xl border border-blue-500/20">
          Context: {documents.length} Grounded Documents
        </span>
      </div>

      {/* Chat Messages Area */}
      <div className={`flex-1 overflow-y-auto p-5 rounded-2xl border space-y-4 ${
        darkMode ? 'bg-[#0F0F12] border-white/5' : 'bg-slate-50 border-slate-200'
      }`}>
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs text-white shadow-md ${
              msg.sender === 'user'
                ? 'bg-blue-600'
                : 'bg-white/10 border border-white/10 text-blue-400'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-blue-400" />}
            </div>

            {/* Bubble */}
            <div className={`space-y-2 max-w-2xl ${msg.sender === 'user' ? 'text-right' : ''}`}>
              <div className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white font-medium rounded-tr-none shadow-md shadow-blue-500/20'
                  : darkMode
                  ? 'bg-[#111114] border border-white/5 text-slate-200 rounded-tl-none'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
              }`}>
                {msg.text}
              </div>

              {/* Source Document Citations */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="pt-1 flex flex-wrap gap-2 text-[10px]">
                  <span className="text-slate-400 font-bold flex items-center gap-1">
                    <FileText className="w-3 h-3 text-blue-400" />
                    <span>Source Citations:</span>
                  </span>
                  {msg.sources.map((src, i) => {
                    const matchedDoc = documents.find((d) => d.id === src.docId || d.fileName === src.fileName);
                    return (
                      <button
                        key={i}
                        onClick={() => matchedDoc && onSelectDoc(matchedDoc)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-blue-400 border border-blue-500/20 font-medium flex items-center gap-1"
                      >
                        <span>{src.fileName}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    );
                  })}
                </div>
              )}

              <span className="text-[10px] text-slate-500 block px-1">
                {msg.timestamp}
              </span>
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-3 text-xs text-blue-400 p-3 rounded-2xl bg-[#111114] border border-white/5 w-fit">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Gemini AI searching document vector context & synthesizing response...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      <div className="shrink-0 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <HelpCircle className="w-4 h-4 text-slate-500 shrink-0" />
        {suggestedPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1.5 rounded-xl text-[11px] font-medium bg-[#111114] hover:bg-white/5 text-slate-300 border border-white/5 shrink-0 transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Field Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="shrink-0 relative flex items-center gap-2"
      >
        <input
          type="text"
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          placeholder="Ask a question about your resume, certificates, or projects..."
          className={`w-full pl-4 pr-12 py-3.5 rounded-full text-xs font-medium border focus:outline-none focus:border-blue-500 ${
            darkMode
              ? 'bg-[#111114] border-white/10 text-white placeholder:text-slate-500'
              : 'bg-white border-slate-300 text-slate-800 placeholder:text-slate-400'
          }`}
        />
        <button
          type="submit"
          disabled={!inputMsg.trim() || isLoading}
          className="absolute right-2 p-2.5 rounded-full bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-500 transition-all shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
