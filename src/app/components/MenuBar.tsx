import React, { useState } from 'react';
import { File, Edit, Settings, HelpCircle, Save, FolderOpen, RotateCcw, Copy, Scissors, ClipboardPaste } from 'lucide-react';
import { cn } from './Controls';
import { JobManager } from '../logic/jobManager';
import { Logger } from '../logic/logger';
import { LogLevel } from '../../types';

interface MenuBarProps {
  onOpenSettings: () => void;
  onOpenHelp: (docId: string) => void;
  onFileLoad: () => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({ onOpenSettings, onOpenHelp, onFileLoad }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const jobManager = JobManager.getInstance();
  const logger = Logger.getInstance();

  const handleClear = () => {
    jobManager.deleteAll();
    logger.log(LogLevel.INFO, "Environment Cleared", "User cleared all jobs and environment state.");
    setActiveMenu(null);
  };

  const handleSave = () => {
    const data = JSON.stringify({
      jobs: jobManager.getJobs(),
      logs: logger.getLogs(),
      timestamp: Date.now()
    });
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `katje-project-${Date.now()}.json`;
    link.click();
    setActiveMenu(null);
  };

  const menuItems = [
    {
      id: 'file',
      label: 'File',
      icon: <File className="w-4 h-4" />,
      sub: [
        { label: 'Load', icon: <FolderOpen className="w-4 h-4" />, onClick: onFileLoad },
        { label: 'Save', icon: <Save className="w-4 h-4" />, onClick: handleSave },
        { label: 'Clear', icon: <RotateCcw className="w-4 h-4" />, onClick: handleClear },
      ]
    },
    {
      id: 'edit',
      label: 'Edit',
      icon: <Edit className="w-4 h-4" />,
      sub: [
        { label: 'Cut', icon: <Scissors className="w-4 h-4" />, onClick: () => {} },
        { label: 'Copy', icon: <Copy className="w-4 h-4" />, onClick: () => {} },
        { label: 'Paste', icon: <ClipboardPaste className="w-4 h-4" />, onClick: () => {} },
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4" />,
      onClick: onOpenSettings
    },
    {
      id: 'help',
      label: 'Help',
      icon: <HelpCircle className="w-4 h-4" />,
      sub: [
        { label: 'System Instructions', onClick: () => onOpenHelp('SYSTEM_INSTRUCTIONS') },
        { label: 'Manual', onClick: () => onOpenHelp('MANUAL') },
        { label: 'Code Overview', onClick: () => onOpenHelp('CODE_OVERVIEW') },
      ]
    }
  ];

  return (
    <div className="h-10 bg-[#0F0F0F] border-b border-white/10 flex items-center px-6 gap-2 z-40 relative shrink-0">
      {menuItems.map((item) => (
        <div key={item.id} className="relative h-full flex items-center">
          <button 
            className={cn(
              "flex items-center gap-2 px-4 h-full transition-all text-[10px] uppercase tracking-[0.2em] font-medium",
              activeMenu === item.id 
                ? "bg-white text-black font-bold" 
                : "text-zinc-500 hover:text-white"
            )}
            onMouseEnter={() => activeMenu && setActiveMenu(item.id)}
            onClick={() => {
              if (item.sub) {
                setActiveMenu(activeMenu === item.id ? null : item.id);
              } else if (item.onClick) {
                item.onClick();
              }
            }}
          >
            <span>{item.label}</span>
          </button>

          {item.sub && activeMenu === item.id && (
            <div 
              className="absolute top-full left-0 w-56 bg-[#0F0F0F] border border-white/10 shadow-2xl py-0 z-50 animate-in fade-in slide-in-from-top-1 duration-200"
              onMouseLeave={() => setActiveMenu(null)}
            >
              {item.sub.map((sub, i) => (
                <button
                  key={i}
                  className="w-full text-left px-5 py-3 text-[10px] uppercase tracking-widest text-zinc-500 hover:bg-white hover:text-black transition-all border-b border-white/5 last:border-0"
                  onClick={() => {
                    sub.onClick?.();
                    setActiveMenu(null);
                  }}
                >
                  <span>{sub.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
