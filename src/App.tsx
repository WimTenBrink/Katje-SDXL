import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './app/components/Header';
import { StatusBar } from './app/components/StatusBar';
import { Sidebar } from './app/components/Sidebar';
import { GenerationPanel } from './app/components/GenerationPanel';
import { JobDialog } from './app/components/JobDialog';
import { ConsoleLogDialog } from './app/components/ConsoleLogDialog';
import { Dialog, CopyableText } from './app/components/Controls';
import { MarkdownViewer } from './app/components/MarkdownViewer';
import { JobManager } from './app/logic/jobManager';
import { Logger } from './app/logic/logger';
import { Job, JobStatus, LogEntry, LogLevel } from './types';
import { HELP_DOCS } from './constants/help';

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [showConsole, setShowConsole] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeHelpDoc, setActiveHelpDoc] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState(localStorage.getItem('GEMINI_API_KEY') || '');
  const [assets, setAssets] = useState<any[]>([]);
  const [library, setLibrary] = useState<any[]>([]);

  // State Subscriptions
  useEffect(() => {
    JobManager.getInstance().subscribe(setJobs);
    Logger.getInstance().subscribe(setLogs);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      const id = crypto.randomUUID();
      const newItem = {
        id,
        name: file.name,
        type: file.type.includes('image') ? 'image' : 'file',
        size: file.size,
        lastModified: file.lastModified
      };
      setAssets(prev => [...prev, newItem]);
      Logger.getInstance().log(LogLevel.INFO, "File Imported", `User dropped file: ${file.name}`);
    });
  }, []);

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  const handleClear = () => {
    if (confirm("Are you sure you want to clear the entire environment? All jobs and settings will be reset.")) {
      JobManager.getInstance().deleteAll();
      localStorage.removeItem('KATJE_PROMPT_SETTINGS');
      Logger.getInstance().log(LogLevel.INFO, "Environment Cleared", "User cleared all jobs and environment state.");
      window.location.reload();
    }
  };

  const formatDateTime = (date: Date) => {
    const pad = (n: number) => n.toString().padStart(2, '0');
    const y = date.getFullYear();
    const m = pad(date.getMonth() + 1);
    const d = pad(date.getDate());
    const h = pad(date.getHours());
    const mm = pad(date.getMinutes());
    return `${y}${m}${d}-${h}${mm}`;
  };

  const handleSaveProject = () => {
    const promptSettings = localStorage.getItem('KATJE_PROMPT_SETTINGS');
    const data = JSON.stringify({
      version: '1.0',
      promptSettings: promptSettings ? JSON.parse(promptSettings) : null,
      jobs: JobManager.getInstance().getJobs(),
      logs: Logger.getInstance().getLogs(),
      timestamp: Date.now()
    }, null, 2);
    
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `katje-sdxl-${formatDateTime(new Date())}.json`;
    link.click();
    URL.revokeObjectURL(url);
    Logger.getInstance().log(LogLevel.INFO, "Project Saved", `Session exported to katje-sdxl-${formatDateTime(new Date())}.json`);
  };

  const handleFileLoad = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const data = JSON.parse(content);
          if (data.promptSettings) {
            localStorage.setItem('KATJE_PROMPT_SETTINGS', JSON.stringify(data.promptSettings));
            // Force a reload to reflect settings
            window.location.reload();
          }
          Logger.getInstance().log(LogLevel.INFO, "Project Loaded", `Session imported from ${file.name}`);
        } catch (err) {
          Logger.getInstance().log(LogLevel.ERROR, "Load Failed", "Failed to parse session file.");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleSaveSettings = () => {
    localStorage.setItem('GEMINI_API_KEY', apiKey);
    setShowSettings(false);
    Logger.getInstance().log(LogLevel.INFO, "Settings Updated", "API key saved successfully.");
  };

  const thinkingJob = jobs.find(j => j.status === JobStatus.RUNNING);

  return (
    <div className="flex flex-col h-screen h-svh bg-[#0a0a0a] text-[#ffffff] overflow-hidden font-sans">
      <Header 
        onOpenSettings={() => setShowSettings(true)}
        onOpenHelp={(id) => setActiveHelpDoc(id)}
        onFileLoad={handleFileLoad} 
        onSave={handleSaveProject}
        onClear={handleClear}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Main Area / Drop Zone */}
        <main 
          className="flex-1 overflow-hidden relative bg-[#141414]"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <GenerationPanel />
          
          {/* Subtle Accent Overlay */}
          <div className="absolute inset-0 pointer-events-none border border-white/5" />
          
          <button 
            onClick={() => setShowConsole(true)}
            className="absolute bottom-6 right-6 p-4 bg-white/5 hover:bg-white text-zinc-500 hover:text-black border border-white/10 transition-all shadow-2xl rotate-45 group"
            title="Open System Console"
          >
            <div className="-rotate-45">
              <Terminal className="w-5 h-5" />
            </div>
          </button>
        </main>
      </div>

      <StatusBar 
        jobs={jobs} 
        thinking={thinkingJob ? thinkingJob.name : ''} 
        onShowJob={setActiveJob}
      />

      {/* Global Dialogs */}
      <ConsoleLogDialog 
        isOpen={showConsole} 
        onClose={() => setShowConsole(false)} 
        logs={logs} 
      />

      <Dialog 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)}
        onOk={handleSaveSettings}
        title="Application Settings"
      >
        <div className="max-w-xl mx-auto space-y-6 py-10">
          <div className="space-y-2">
            <label className="text-sm font-bold text-purple-300 uppercase tracking-widest">Google Gemini API Key</label>
            <input 
              type="password"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className="w-full bg-[#0f0d14] border border-[#2d243a] rounded-lg px-4 py-3 focus:border-[#a78bfa] outline-none font-mono"
              placeholder="Paste your API key here..."
            />
            <p className="text-xs text-zinc-300">This key is stored locally in your browser. It is required to generate prompts using AI.</p>
          </div>
        </div>
      </Dialog>

      <Dialog
        isOpen={!!activeHelpDoc}
        onClose={() => setActiveHelpDoc(null)}
        title={activeHelpDoc?.replace('_', ' ') || 'Help'}
      >
        {activeHelpDoc && <MarkdownViewer content={HELP_DOCS[activeHelpDoc as keyof typeof HELP_DOCS]} />}
      </Dialog>

      <JobDialog 
        isOpen={!!activeJob} 
        onClose={() => setActiveJob(null)} 
        job={activeJob} 
      />
    </div>
  );
}

// Minimal icons for local components
const Terminal = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></svg>
);
