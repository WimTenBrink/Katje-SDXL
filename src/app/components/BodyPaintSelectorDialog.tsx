import React, { useState } from 'react';
import { Dialog } from './Controls';
import { BODY_PAINT_PARTS } from '../../constants/selectors';

const PAINT_COLORS = [
  'Crimson', 'Azure', 'Emerald', 'Gold', 'Silver', 'Violet', 'Obsidian', 'White', 'Neon Pink', 'Cyan', 'Orange', 'Lime'
];

interface BodyPaintSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (paintStr: string) => void;
  initialPaint?: string;
}

export const BodyPaintSelectorDialog: React.FC<BodyPaintSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialPaint = '' 
}) => {
  const [paintState, setPaintState] = useState<Record<string, string[]>>({});

  React.useEffect(() => {
    if (isOpen) {
      const newState: Record<string, string[]> = {};
      BODY_PAINT_PARTS.forEach(part => newState[part] = []);
      
      if (initialPaint && initialPaint !== '<none>') {
        const segments = initialPaint.split('; ');
        segments.forEach(seg => {
          const [part, colorsStr] = seg.split(': ');
          if (part && colorsStr && BODY_PAINT_PARTS.includes(part)) {
            newState[part] = colorsStr.split('|').filter(Boolean);
          }
        });
      }
      setPaintState(newState);
    }
  }, [isOpen, initialPaint]);

  const toggleColor = (part: string, color: string) => {
    setPaintState(prev => {
      const partColors = prev[part] || [];
      if (partColors.includes(color)) {
        return { ...prev, [part]: partColors.filter(c => c !== color) };
      }
      if (partColors.length < 2) {
        return { ...prev, [part]: [...partColors, color] };
      }
      return prev;
    });
  };

  const handleOk = () => {
    const segments = BODY_PAINT_PARTS.map(part => {
      const colors = paintState[part] || [];
      if (colors.length === 0) return null;
      return `${part}: ${colors.join('|')}`;
    }).filter(Boolean);
    
    onSelect(segments.length > 0 ? segments.join('; ') : '<none>');
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Dermal Pigment Application Matrix">
      <div className="grid grid-cols-3 gap-6 overflow-y-auto max-h-[70vh] pr-2">
        {BODY_PAINT_PARTS.map(part => (
          <div key={part} className="p-4 border border-white/5 bg-white/[0.02] rounded-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-purple-400 font-bold">{part}</h3>
              <span className="text-[9px] text-zinc-500">{(paintState[part] || []).length}/2 colors</span>
            </div>
            
            <div className="grid grid-cols-4 gap-1">
              {PAINT_COLORS.map(color => {
                const isSelected = (paintState[part] || []).includes(color);
                return (
                  <button
                    key={color}
                    onClick={() => toggleColor(part, color)}
                    title={color}
                    className={`h-8 border-2 transition-all ${
                      isSelected ? 'border-white scale-110 z-10' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color.toLowerCase().replace(' ', '') }}
                  />
                );
              })}
            </div>
            
            <div className="flex flex-wrap gap-1 min-h-[20px]">
              {(paintState[part] || []).map(c => (
                <span key={c} className="text-[9px] px-2 py-0.5 bg-white/10 text-zinc-300 uppercase tracking-tighter">{c}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10px] text-zinc-500 italic text-center">
        * Each anatomical region supports up to two overlay pigments.
      </p>
    </Dialog>
  );
};
