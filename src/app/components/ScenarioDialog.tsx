import React, { useState } from 'react';
import { Dialog } from './Controls';
import { JobManager } from '../logic/jobManager';
import { JobPriority, JobStatus } from '../../types';
import { Logger } from '../logic/logger';
import { LogLevel } from '../../types';
import { FileText, Wand2, PlayCircle, Download } from 'lucide-react';
import { MarkdownViewer } from './MarkdownViewer';

interface ScenarioDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onProcess: (scenario: string) => void;
}

export const ScenarioDialog: React.FC<ScenarioDialogProps> = ({ isOpen, onClose, onProcess }) => {
  const [description, setDescription] = useState('');
  const [expandedStory, setExpandedStory] = useState('');
  const [isExpanding, setIsExpanding] = useState(false);

  const handleExpand = () => {
    if (!description.trim()) return;
    
    setIsExpanding(true);
    const jobManager = JobManager.getInstance();
    const jobId = jobManager.addJob({
      name: 'Expand Scenario',
      priority: JobPriority.NORMAL,
      resultType: 'markdown',
      promptData: {
        prompt: `Expand the following scenario into a rich, detailed fantasy narrative (approx 500 words). Use Markdown headings, lists, and bold text for emphasis. Ensure the atmosphere is cinematic and focuses on the character and the environment.\n\nSCENARIO: ${description}`,
        systemInstructions: "You are a master fantasy storyteller. Write in a cinematic, descriptive style. Output ONLY the story in Markdown format."
      }
    });

    const checkJob = setInterval(() => {
      const job = jobManager.getJobs().find(j => j.id === jobId);
      if (job?.status === JobStatus.DONE) {
        setExpandedStory(job.result);
        setIsExpanding(false);
        clearInterval(checkJob);
      } else if (job?.status === JobStatus.FAILED) {
        setIsExpanding(false);
        clearInterval(checkJob);
        Logger.getInstance().log(LogLevel.ERROR, "Expansion Failed", "The AI was unable to synthesize the narrative expansion.");
      }
    }, 1000);
  };

  const handleProcess = () => {
    if (!expandedStory && !description) return;
    
    const finalScenario = expandedStory || description;
    onProcess(finalScenario);
    
    // Save as MD file
    const blob = new Blob([finalScenario], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scenario-${new Date().getTime()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(expandedStory || description);
  };

  return (
    <Dialog 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Narrative Synchronization & Scenario Expansion"
      onOk={handleProcess}
    >
      <div className="flex flex-col h-full gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Base Narrative Input</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-32 bg-black/40 border border-white/5 rounded-sm p-3 text-[11px] text-zinc-300 focus:border-purple-500/50 outline-none transition-all resize-none"
            placeholder="Enter a brief scene description... (e.g., 'An elf Archer scouting a crystal forest at twilight')"
          />
        </div>

        <div className="flex justify-between items-center bg-white/[0.02] p-2 border border-white/5 rounded-sm">
          <div className="flex gap-2">
              <button 
                  onClick={handleExpand}
                  disabled={isExpanding || !description.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600/20 border border-purple-500/40 text-[10px] uppercase tracking-widest text-purple-300 hover:bg-purple-600 hover:text-white transition-all disabled:opacity-30 rounded-sm"
              >
                  <Wand2 className={`w-3 h-3 ${isExpanding ? 'animate-spin' : ''}`} />
                  {isExpanding ? 'Expanding...' : 'Expand Story'}
              </button>
          </div>
          <span className="text-[9px] text-zinc-600 italic">Expansion utilizes high-order neural synthesis</span>
        </div>

        {expandedStory && (
          <div className="flex-1 flex flex-col gap-2 min-h-0">
             <div className="flex items-center justify-between border-b border-white/5 pb-1">
                <label className="text-[10px] uppercase tracking-widest text-emerald-500 font-bold">Expanded Narrative Output</label>
                <div className="flex gap-4">
                    <button onClick={handleCopy} className="text-zinc-500 hover:text-zinc-300 transition-colors">
                        <FileText className="w-3 h-3" />
                    </button>
                    <button onClick={handleProcess} className="text-zinc-500 hover:text-zinc-300 transition-colors">
                        <Download className="w-3 h-3" />
                    </button>
                </div>
             </div>
             <div className="flex-1 overflow-y-auto bg-black/20 p-4 border border-white/5 rounded-sm custom-scrollbar">
                <MarkdownViewer content={expandedStory} />
             </div>
          </div>
        )}

        <div className="flex items-center gap-2 text-[9px] text-zinc-500 mt-2">
            <PlayCircle className="w-3 h-3 text-purple-400" />
            <span>Processing will synchronize current prompt settings with narrative context</span>
        </div>
      </div>
    </Dialog>
  );
};
