import React from 'react';
import { 
  Database, Library, Eye, Trash2, 
  ChevronRight, Box, Folder, 
  FileText, Image as ImageIcon
} from 'lucide-react';
import { cn } from './Controls';

interface SidebarProps {
  title: string;
  items: any[];
  onView: (item: any) => void;
  onDelete: (id: string) => void;
  position: 'left' | 'right';
}

export const Sidebar: React.FC<SidebarProps> = ({ title, items, onView, onDelete, position }) => {
  const isLeft = position === 'left';
  
  const sortedItems = [...items].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <aside className={cn(
      "w-[20vw] bg-[#0A0A0A] flex flex-col border-white/10 transition-all duration-300",
      isLeft ? "border-r" : "border-l"
    )}>
      <div className="p-6 flex flex-col gap-1 border-b border-white/5">
        <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-300 font-bold">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <div className="h-0.5 w-4 bg-white/20" />
          <span className="text-[10px] font-mono text-zinc-400">{String(items.length).padStart(3, '0')} Units</span>
        </div>
      </div>

      <div className="flex-1 overflow-auto no-scrollbar p-3 space-y-2">
        {sortedItems.map(item => (
          <div 
            key={item.id} 
            className="group flex flex-col p-4 border border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/20 transition-all cursor-default relative overflow-hidden"
          >
             <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] text-zinc-400 truncate group-hover:text-white font-serif italic">{item.name}</span>
                <span className="text-[9px] uppercase tracking-tighter text-zinc-400 font-mono">
                  {item.type === 'image' ? 'IMG' : 'DOC'}
                </span>
             </div>
              
              <div className="flex items-center gap-4 mt-2 h-0 opacity-0 group-hover:h-6 group-hover:opacity-100 transition-all border-t border-white/10 pt-2 overflow-hidden">
                <button 
                  onClick={() => onView(item)}
                  className="p-1 text-zinc-500 hover:text-white transition-colors"
                  title="View Content"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <div className="w-[1px] h-2 bg-white/10" />
                <button 
                  onClick={() => onDelete(item.id)}
                  className="p-1 text-zinc-500 hover:text-red-500 transition-colors"
                  title="Delete Entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 opacity-20 filter grayscale">
            <Box className="w-12 h-12 mb-4 stroke-[1px]" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Terminal Empty</span>
          </div>
        )}
      </div>
    </aside>
  );
};
