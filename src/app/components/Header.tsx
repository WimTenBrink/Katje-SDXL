import React from 'react';
import { KatjeLogo } from './Logo';
import { Save, FolderOpen, RotateCcw, Settings, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onOpenSettings: () => void;
  onOpenHelp: (docId: string) => void;
  onFileLoad: () => void;
  onSave: () => void;
  onClear: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenSettings, 
  onOpenHelp, 
  onFileLoad, 
  onSave, 
  onClear 
}) => {
  return (
    <header className="border-b border-white/10 px-6 py-4 flex justify-between items-center bg-[#0F0F0F] shrink-0">
      <div className="flex items-center gap-6">
        <KatjeLogo size={48} className="text-purple-600" />
        <div>
          <h1 className="text-4xl font-serif tracking-tighter leading-none text-white uppercase">
            Katje <span className="text-purple-600 italic">SDXL</span>
          </h1>
          <p className="text-[8px] tracking-[0.4em] uppercase text-zinc-400 mt-1 flex items-center gap-2 font-bold">
            <span className="w-3 h-[1px] bg-purple-500"></span>
            Professional Prompt Matrix Architect
          </p>
        </div>
        
        <div className="h-8 w-[1px] bg-white/10 mx-2" />
        
        <div className="flex items-center gap-2">
          <HeaderButton onClick={onFileLoad} icon={<FolderOpen className="w-3.5 h-3.5" />} label="Load" />
          <HeaderButton onClick={onSave} icon={<Save className="w-3.5 h-3.5" />} label="Save" />
          <HeaderButton onClick={onClear} icon={<RotateCcw className="w-3.5 h-3.5" />} label="Clear" />
          <div className="w-[1px] h-4 bg-white/5 mx-1" />
          <HeaderButton onClick={onOpenSettings} icon={<Settings className="w-3.5 h-3.5" />} label="Config" />
          <HeaderButton onClick={() => onOpenHelp('MANUAL')} icon={<HelpCircle className="w-3.5 h-3.5" />} label="Help" />
        </div>
      </div>

      <div className="flex gap-6 text-[9px] uppercase tracking-widest text-zinc-400 border-l border-white/5 pl-6 h-fit items-center">
        <div className="flex flex-col"><span className="text-white font-mono">v3.1.0</span><span>Rev</span></div>
        <div className="flex flex-col"><span className="text-purple-400 font-mono">STABLE</span><span>State</span></div>
      </div>
    </header>
  );
};

const HeaderButton: React.FC<{ onClick: () => void; icon: React.ReactNode; label: string }> = ({ onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all text-[10px] uppercase tracking-widest font-bold"
  >
    {icon}
    <span className="hidden xl:inline">{label}</span>
  </button>
);
