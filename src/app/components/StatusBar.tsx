import React, { useState, useEffect } from 'react';
import { 
  Pause, Play, Cpu, Database, 
  Trash2, RefreshCcw, Eye, Zap,
  Circle
} from 'lucide-react';
import { cn } from './Controls';
import { Job, JobStatus, JobPriority } from '../../types';
import { JobManager } from '../logic/jobManager';

interface StatusBarProps {
  jobs: Job[];
  thinking: string;
  onShowJob: (job: Job) => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ jobs, thinking, onShowJob }) => {
  const jobManager = JobManager.getInstance();
  const [isPaused, setIsPaused] = useState(jobManager.getPaused());
  const [memory, setMemory] = useState('N/A');
  const [cpu, setCpu] = useState('0%');
  const [showQueue, setShowQueue] = useState<JobStatus | null>(null);

  const pending = jobs.filter(j => j.status === JobStatus.PENDING).length;
  const running = jobs.filter(j => j.status === JobStatus.RUNNING).length;
  const done = jobs.filter(j => j.status === JobStatus.DONE).length;
  const failed = jobs.filter(j => j.status === JobStatus.FAILED).length;

  useEffect(() => {
    setIsPaused(jobManager.getPaused());
  }, [jobs, jobManager]);

  useEffect(() => {
    const interval = setInterval(() => {
      const memInfo = (performance as any).memory;
      if (memInfo) {
        setMemory(`${Math.round(memInfo.usedJSHeapSize / 1024 / 1024)}MB`);
      } else {
        setMemory(`${Math.round(Math.random() * 20 + 180)}MB`);
      }
      setCpu(`${Math.min(100, Math.round(Math.random() * 2 + (running * 8)))}%`);
    }, 3000);
    return () => clearInterval(interval);
  }, [running]);

  const togglePause = () => jobManager.setPaused(!isPaused);

  const renderQueuePopup = (status: JobStatus) => {
    const list = jobs.filter(j => j.status === status).slice(-10).reverse();
    return (
      <div className="absolute bottom-full left-0 mb-2 w-80 bg-[#0a0a0a] border border-white/10 rounded shadow-2xl p-0 z-50 overflow-hidden">
        <div className="flex items-center justify-between p-3 bg-white/5 border-b border-white/10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-200">{status} Activity</span>
          <div className="flex gap-4">
            {status === JobStatus.FAILED && (
              <button 
                onClick={(e) => { e.stopPropagation(); jobManager.retryJob('all'); }} 
                className="text-purple-400 hover:text-white text-[9px] uppercase tracking-tighter"
              >
                Retry All
              </button>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); jobManager.deleteAll(status); }} 
              className="text-zinc-500 hover:text-white text-[9px] uppercase tracking-tighter"
            >
              Clear All
            </button>
          </div>
        </div>
        <div className="max-h-72 overflow-auto no-scrollbar py-1">
          {list.map(job => (
            <div key={job.id} className="px-4 py-3 border-b border-white/5 hover:bg-white/[0.02] last:border-0 group select-none">
              <div className="flex items-center justify-between mb-1">
                <span className="truncate flex-1 text-zinc-200 font-serif italic text-[12px]">{job.name}</span>
                <div className="flex items-center gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => onShowJob(job)} 
                    className="text-zinc-400 hover:text-purple-400"
                    title="View Job Details"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  {job.status === JobStatus.PENDING && (
                    <button onClick={() => jobManager.speedUp(job.id)} className="text-amber-500 hover:text-amber-400" title="Increase Priority">
                      <Zap className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {job.status === JobStatus.FAILED && (
                    <button onClick={() => jobManager.retryJob(job.id)} className="text-purple-400 hover:text-purple-300" title="Retry Job">
                      <RefreshCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button onClick={() => jobManager.deleteJob(job.id)} className="text-zinc-500 hover:text-red-500" title="Delete Job">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              
              {job.error && (
                <div className="text-[10px] text-red-400/70 bg-red-400/5 p-1.5 rounded-sm mt-1 overflow-hidden text-ellipsis line-clamp-1 border border-red-400/10">
                  {job.error}
                </div>
              )}
              
              <div className="flex justify-between items-center mt-1 text-[9px] text-zinc-400 uppercase tracking-widest font-mono">
                <span>PRIORITY: {job.priority}</span>
                <span>{new Date(job.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
            </div>
          ))}
          {list.length === 0 && <div className="p-8 text-center text-zinc-400 text-[10px] uppercase tracking-widest">Neural Matrix Empty</div>}
        </div>
      </div>
    );
  };

  return (
    <footer className="h-12 border-t border-white/10 flex items-center justify-between px-6 bg-[#0F0F0F] text-[10px] uppercase tracking-widest text-zinc-300 shrink-0">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <button onClick={togglePause} className="hover:text-white transition-colors">
             {isPaused ? 'RESUME' : 'PAUSE'}
          </button>
          <div className="h-4 w-[1px] bg-white/10" />
        </div>
        
        <div className="flex gap-6">
          <div className="relative h-full flex items-center">
            <button 
              onClick={() => setShowQueue(showQueue === JobStatus.PENDING ? null : JobStatus.PENDING)} 
              className="flex items-center gap-2 hover:text-white transition-colors h-full"
            >
              <span className={cn("w-1.5 h-1.5 rounded-full", pending > 0 ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" : "bg-zinc-800")} />
              <span>PENDING : {pending}</span>
            </button>
            {showQueue === JobStatus.PENDING && renderQueuePopup(JobStatus.PENDING)}
          </div>

          <div className="relative h-full flex items-center">
            <button 
              onClick={() => setShowQueue(showQueue === JobStatus.RUNNING ? null : JobStatus.RUNNING)} 
              className="flex items-center gap-2 hover:text-white transition-colors h-full"
            >
              <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", running > 0 ? "bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" : "bg-zinc-800")} />
              <span>ACTIVE : {running}</span>
            </button>
            {showQueue === JobStatus.RUNNING && renderQueuePopup(JobStatus.RUNNING)}
          </div>

          <div className="relative h-full flex items-center">
            <button 
              onClick={() => setShowQueue(showQueue === JobStatus.DONE ? null : JobStatus.DONE)} 
              className="flex items-center gap-2 hover:text-white transition-colors h-full"
            >
              <span className={cn("w-1.5 h-1.5 rounded-full", done > 0 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-zinc-800")} />
              <span>COMPLETE : {done}</span>
            </button>
            {showQueue === JobStatus.DONE && renderQueuePopup(JobStatus.DONE)}
          </div>

          <div className="relative h-full flex items-center">
            <button 
              onClick={() => setShowQueue(showQueue === JobStatus.FAILED ? null : JobStatus.FAILED)} 
              className="flex items-center gap-2 hover:text-white transition-colors h-full"
            >
              <span className={cn("w-1.5 h-1.5 rounded-full", failed > 0 ? "bg-red-500" : "bg-zinc-800")} />
              <span>FAULT : {failed}</span>
            </button>
            {showQueue === JobStatus.FAILED && renderQueuePopup(JobStatus.FAILED)}
          </div>
        </div>
      </div>

      <div className="flex-1 px-12 truncate text-center font-serif italic text-zinc-400 lowercase tracking-normal text-xs">
        {thinking ? `AI Synthesizer: ${thinking}...` : 'Status: Cognitive Idle'}
      </div>

      <div className="flex items-center gap-8 border-l border-white/10 pl-8 h-full">
        <div className="flex flex-col items-end">
          <span className="text-white">Heaps</span>
          <span className="opacity-60">{memory}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-white">Load</span>
          <span className="opacity-60">{cpu}</span>
        </div>
      </div>
    </footer>
  );
};
