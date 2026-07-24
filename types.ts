import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ResumeAnalyzer } from './components/ResumeAnalyzer';
import { MockInterview } from './components/MockInterview';
import { CareerRoadmap } from './components/CareerRoadmap';
import { ArchitectureInfoModal } from './components/ArchitectureInfoModal';
import { Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'resume' | 'interview' | 'roadmap' | 'architecture'>('resume');
  const [s3Status, setS3Status] = useState<{ configured: boolean; mode: string; bucket?: string; region?: string } | null>(null);

  useEffect(() => {
    // Fetch S3 and storage configuration status on startup
    fetch('/api/s3-status')
      .then(res => res.json())
      .then(data => setS3Status(data))
      .catch(() => setS3Status({ configured: false, mode: 'Local Memory Fallback' }));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} s3Status={s3Status} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'resume' && <ResumeAnalyzer />}
        {activeTab === 'interview' && <MockInterview />}
        {activeTab === 'roadmap' && <CareerRoadmap />}
        {activeTab === 'architecture' && <ArchitectureInfoModal s3Status={s3Status} />}
      </main>

      {/* Modern Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="font-semibold text-slate-300">CareerPilot AI</span>
            <span>— Powered by Google Gemini 3.6 Flash</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>Built for Next-Gen Career Growth</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </footer>

    </div>
  );
}
