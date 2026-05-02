import React, { useState } from 'react';
import { 
  Terminal, Trash2, Download, Copy, 
  Check, ChevronDown, ChevronRight,
  AlertCircle, Info, AlertTriangle
} from 'lucide-react';
import { Dialog, cn } from './Controls';
import { LogEntry, LogLevel } from '../../types';
import { Logger } from '../logic/logger';

interface ConsoleLogDialogProps {
  isOpen: boolean;
  onClose: () => void;
  logs: LogEntry[];
}

export const ConsoleLogDialog: React.FC<ConsoleLogDialogProps> = ({ isOpen, onClose, logs }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<LogLevel | 'all'>('all');

  const filteredLogs = logs.filter(l => filter === 'all' || l.level === filter);

  const exportLogs = () => {
    const data = JSON.stringify(logs, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `katje-console-${Date.now()}.json`;
    link.click();
  };

  const copyLog = (log: LogEntry) => {
    navigator.clipboard.writeText(JSON.stringify(log, null, 2));
  };

  const clearLogs = () => {
    Logger.getInstance().clear();
  };

  const getIcon = (level: LogLevel) => {
    switch (level) {
      case LogLevel.ERROR: return <AlertCircle className="w-4 h-4 text-red-400" />;
      case LogLevel.WARNING: return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case LogLevel.INFO: return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <Dialog 
      isOpen={isOpen} 
      onClose={onClose} 
      title="System Console Log"
    >
      <div className="flex flex-col h-full gap-4">
        {/* Toolbar */}
        <div className="flex items-center justify-between bg-[#1a1625] p-3 rounded-lg border border-[#2d243a]">
          <div className="flex gap-2">
            {(['all', LogLevel.INFO, LogLevel.WARNING, LogLevel.ERROR] as const).map(l => (
              <button 
                key={l}
                onClick={() => setFilter(l)}
                className={cn(
                  "px-3 py-1 rounded text-xs transition-colors capitalize",
                  filter === l ? "bg-[#a78bfa] text-white" : "bg-[#2d243a] text-[#9ca3af] hover:bg-[#3d3151]"
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={exportLogs} className="p-2 hover:text-[#a78bfa]" title="Export as JSON"><Download className="w-4 h-4" /></button>
            <button onClick={clearLogs} className="p-2 hover:text-[#f87171]" title="Clear Console"><Trash2 className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Log List */}
        <div className="flex-1 overflow-auto bg-[#0a080d] rounded-lg border border-[#2d243a] font-mono text-sm">
          {filteredLogs.map(log => (
            <div key={log.id} className="border-b border-[#2d243a]">
              <div 
                className="flex items-center gap-3 p-3 cursor-pointer hover:bg-[#1a1625]/50 group"
                onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
              >
                <div className="text-[10px] text-[#9ca3af] w-32 tabular-nums">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </div>
                {getIcon(log.level)}
                <div className="flex-1 truncate font-medium text-[#e6e1f0]">{log.title}</div>
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    copyLog(log);
                    setCopiedId(log.id);
                    setTimeout(() => setCopiedId(null), 2000);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-[#a78bfa] transition-opacity"
                >
                  {copiedId === log.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
                {expandedId === log.id ? <ChevronDown className="w-4 h-4 text-[#9ca3af]" /> : <ChevronRight className="w-4 h-4 text-[#9ca3af]" />}
              </div>
              
              {expandedId === log.id && (
                <div className="px-14 pb-4 animate-in slide-in-from-top-1 duration-100">
                  <div className="bg-[#1a1625] p-4 rounded border border-[#2d243a] overflow-auto max-h-96">
                    <pre className="text-xs text-[#9ca3af] whitespace-pre-wrap">{log.details}</pre>
                  </div>
                </div>
              )}
            </div>
          ))}
          {filteredLogs.length === 0 && (
            <div className="flex flex-col items-center justify-center p-20 text-[#9ca3af]">
              <Terminal className="w-12 h-12 mb-4 opacity-20" />
              <span>No logs recorded for this session.</span>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
};
