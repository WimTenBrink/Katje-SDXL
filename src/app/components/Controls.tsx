import React, { useState, useEffect } from 'react';
import { 
  File, Edit, Settings, HelpCircle, 
  Check, X, Plus, Trash2, Zap, 
  Pause, Play, Cpu, Database, 
  ChevronRight, ChevronDown, Copy, 
  Download, Maximize, ZoomIn, 
  AlertCircle, Info, Clock, 
  RefreshCcw, Terminal, FileText,
  Image as ImageIcon,
  Type
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Custom Dialog Component
 */
interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  onOk?: () => void;
  title: string;
  children: React.ReactNode;
  nested?: boolean;
}

export const Dialog: React.FC<DialogProps> = ({ 
  isOpen, onClose, onOk, title, children, nested = false 
}) => {
  if (!isOpen) return null;

  const width = nested ? '90vw' : '95vw';
  const height = nested ? '90vh' : '95vh';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div 
        style={{ width, height }}
        className="bg-[#0f0f0f] border border-white/20 flex flex-col shadow-[0_0_100px_rgba(255,255,255,0.05)] overflow-hidden animate-in zoom-in-95 duration-300 relative rounded-sm"
      >
        {/* Geometric Accent */}
        <div className="absolute top-0 right-0 w-24 h-24 border-r border-t border-white/10 pointer-events-none" />

        {/* Title Bar */}
        <div className="h-20 px-10 bg-white/5 flex items-center justify-between border-b border-white/10">
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-zinc-300 font-bold mb-1">Dialog Console</h2>
            <h3 className="text-2xl font-serif text-white italic capitalize leading-none">{title}</h3>
          </div>
          <div className="flex items-center gap-4 h-full">
            {onOk && (
              <button 
                onClick={onOk}
                className="w-12 h-12 border border-green-500/30 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-black transition-all"
                title="OK"
              >
                <Check className="w-6 h-6" />
              </button>
            )}
            <button 
              onClick={onClose}
              className="w-12 h-12 border border-red-500/30 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
              title="Cancel"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 overflow-auto p-12 no-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

/**
 * Copyable Textbox with Icon
 */
export const CopyableText: React.FC<{ text: string, className?: string }> = ({ text, className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("relative group", className)}>
      <textarea 
        readOnly
        value={text}
        className="w-full h-full bg-[#0a0a0a] border border-white/10 rounded-sm p-6 text-zinc-100 font-mono text-xs resize-none focus:outline-none focus:border-white/40 transition-all leading-relaxed"
      />
      <button 
        onClick={handleCopy}
        className="absolute top-4 right-4 p-3 bg-white text-black border border-white opacity-0 group-hover:opacity-100 transition-all hover:bg-zinc-200"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
};

/**
 * JSON/XML Treeview Control
 */
export const Treeview: React.FC<{ data: any, label?: string, depth?: number }> = ({ data, label, depth = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(depth < 1);
  const isObject = data !== null && typeof data === 'object';

  if (!isObject) {
    return (
      <div className="flex items-center gap-3 py-1 ml-8 border-l border-white/5 pl-4">
        {label && <span className="text-zinc-300 uppercase tracking-widest text-[9px] font-bold">{label}</span>}
        <span className="text-white font-mono text-[11px] truncate">{String(data)}</span>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col ml-2", depth > 0 && "ml-8 border-l border-white/5 pl-4")}>
      <div 
        className="flex items-center gap-3 cursor-pointer hover:bg-white/5 py-1.5 rounded-sm px-2 group transition-all"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="text-zinc-400 group-hover:text-white transition-colors">
          {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        </div>
        {label && <span className="text-zinc-100 font-serif italic text-sm">{label}</span>}
        <span className="text-[10px] uppercase tracking-tighter text-zinc-700 font-mono">
          {Array.isArray(data) ? `LIST:${data.length}` : 'MAP'}
        </span>
      </div>
      
      {isExpanded && (
        <div className="mt-1">
          {Object.entries(data).map(([key, value]) => (
            <Treeview key={key} label={key} data={value} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};
