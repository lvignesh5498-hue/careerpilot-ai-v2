import React from 'react';
import { Sparkles, FileText, MessageSquareText, Map, Database, ShieldCheck, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'resume' | 'interview' | 'roadmap' | 'architecture';
  setActiveTab: (tab: 'resume' | 'interview' | 'roadmap' | 'architecture') => void;
  s3Status: { configured: boolean; mode: string } | null;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, s3Status }) => {
  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('resume')}>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                  Career<span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Pilot AI</span>
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold">
                  Pro
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">AI Career Intelligence & ATS Coach</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('resume')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'resume'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileText className="h-4 w-4 text-cyan-400" />
              <span className="hidden md:inline">ATS Resume Analyzer</span>
              <span className="md:hidden">Resume</span>
            </button>

            <button
              onClick={() => setActiveTab('interview')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'interview'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <MessageSquareText className="h-4 w-4 text-indigo-400" />
              <span className="hidden md:inline">Mock Interview AI</span>
              <span className="md:hidden">Interview</span>
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'roadmap'
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Map className="h-4 w-4 text-purple-400" />
              <span className="hidden md:inline">Career Roadmap</span>
              <span className="md:hidden">Roadmap</span>
            </button>

            <button
              onClick={() => setActiveTab('architecture')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'architecture'
                  ? 'bg-slate-800 text-amber-300 border border-amber-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <HelpCircle className="h-4 w-4 text-amber-400" />
              <span className="hidden lg:inline">System Architecture</span>
              <span className="lg:hidden">Specs</span>
            </button>
          </nav>

          {/* S3 & Storage Status Indicator */}
          <div className="hidden xl:flex items-center space-x-2 pl-4 border-l border-slate-800">
            <div
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${
                s3Status?.configured
                  ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-800/70 text-slate-400 border-slate-700'
              }`}
              title={s3Status?.mode || 'Storage Status'}
            >
              <Database className={`h-3 w-3 ${s3Status?.configured ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>{s3Status?.configured ? 'AWS S3 Active' : 'Memory Storage'}</span>
              <ShieldCheck className="h-3 w-3 ml-1 text-cyan-400" />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
