import React, { useState, useEffect } from 'react';
import { Dialog } from './Controls';
import { BODY_PAINT_PARTS, BODY_PAINT_PATTERNS } from '../../constants/selectors';
import { HexColorPicker } from 'react-colorful';
import { Palette, Trash2, CheckCircle2 } from 'lucide-react';

interface PartPaint {
  colors: string[];
  pattern: string;
}

interface BodyPaintSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (paintStr: string) => void;
  initialPaint?: string;
}

export const BodyPaintSelectorDialog: React.FC<BodyPaintSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialPaint = '' 
}) => {
  const [paintState, setPaintState] = useState<Record<string, PartPaint>>({});
  const [activePart, setActivePart] = useState<string>(BODY_PAINT_PARTS[0]);
  const [currentColor, setCurrentColor] = useState<string>('#ff0000');

  useEffect(() => {
    if (isOpen) {
      const newState: Record<string, PartPaint> = {};
      BODY_PAINT_PARTS.forEach(part => {
        newState[part] = { colors: [], pattern: 'Full Cover' };
      });
      
      if (initialPaint && initialPaint !== '<none>') {
        const segments = initialPaint.split('; ');
        segments.forEach(seg => {
          // Format expected: "part: col1|col2 (pattern)"
          const match = seg.match(/^([^:]+): ([^(]+)(?:\s\(([^)]+)\))?$/);
          if (match) {
            const [, part, colorsStr, pattern] = match;
            if (BODY_PAINT_PARTS.includes(part)) {
              newState[part] = {
                colors: colorsStr.split('|').filter(Boolean),
                pattern: pattern || 'Full Cover'
              };
            }
          }
        });
      }
      setPaintState(newState);
      setActivePart(BODY_PAINT_PARTS[0]);
    }
  }, [isOpen, initialPaint]);

  const addColor = (part: string, color: string) => {
    setPaintState(prev => {
      const data = prev[part];
      if (data.colors.includes(color)) return prev;
      if (data.colors.length >= 2) return prev;
      return {
        ...prev,
        [part]: { ...data, colors: [...data.colors, color] }
      };
    });
  };

  const removeColor = (part: string, color: string) => {
    setPaintState(prev => {
      const data = prev[part];
      return {
        ...prev,
        [part]: { ...data, colors: data.colors.filter(c => c !== color) }
      };
    });
  };

  const setPattern = (part: string, pattern: string) => {
    setPaintState(prev => ({
      ...prev,
      [part]: { ...prev[part], pattern }
    }));
  };

  const handleOk = () => {
    const segments = BODY_PAINT_PARTS.map(part => {
      const data = paintState[part];
      if (!data || data.colors.length === 0) return null;
      return `${part}: ${data.colors.join('|')} (${data.pattern})`;
    }).filter(Boolean);
    
    onSelect(segments.length > 0 ? segments.join('; ') : '<none>');
    onClose();
  };

  const currentData = paintState[activePart] || { colors: [], pattern: 'Full Cover' };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Artistic Pigment & Patterning Matrix">
      <div className="flex h-full gap-6 min-h-[500px]">
        {/* Left: Parts List */}
        <div className="w-1/3 border-r border-white/5 pr-4 space-y-1 overflow-y-auto">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold mb-4">Anatomical Target</h3>
          {BODY_PAINT_PARTS.map(part => {
            const hasData = (paintState[part]?.colors.length || 0) > 0;
            return (
              <button
                key={part}
                onClick={() => setActivePart(part)}
                className={`w-full flex items-center justify-between px-3 py-2 text-[11px] transition-all rounded-sm ${
                  activePart === part 
                    ? 'bg-purple-600/20 text-white border border-purple-500/50' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5 border border-transparent'
                }`}
              >
                <span className="capitalize">{part}</span>
                {hasData && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
              </button>
            );
          })}
        </div>

        {/* Right: Configuration */}
        <div className="flex-1 space-y-8 overflow-y-auto pr-2">
          <div className="grid grid-cols-2 gap-8">
            {/* Color Selection */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold">Pigment Selection</h3>
              <div className="flex flex-col items-center gap-4">
                <HexColorPicker color={currentColor} onChange={setCurrentColor} className="!w-full !h-48" />
                <button
                  onClick={() => addColor(activePart, currentColor)}
                  disabled={currentData.colors.length >= 2 || currentData.colors.includes(currentColor)}
                  className="w-full py-2 bg-purple-600 text-[11px] font-bold uppercase tracking-widest hover:bg-purple-500 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
                >
                  Apply Pigment
                </button>
              </div>
              
              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest text-zinc-500 block">Active Layer(s)</span>
                <div className="flex gap-2">
                  {currentData.colors.map(color => (
                    <div key={color} className="flex items-center gap-2 px-2 py-1 bg-white/5 border border-white/10 rounded-sm">
                      <div className="w-3 h-3 border border-white/20" style={{ backgroundColor: color }} />
                      <span className="text-[10px] font-mono uppercase">{color}</span>
                      <button onClick={() => removeColor(activePart, color)} className="text-zinc-500 hover:text-rose-500 transition-colors">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {currentData.colors.length === 0 && (
                    <span className="text-[10px] text-zinc-600 italic">No pigments applied to {activePart}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Pattern Selection */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold">Distribution Pattern</h3>
              <div className="grid grid-cols-1 gap-1">
                {BODY_PAINT_PATTERNS.map(p => (
                  <button
                    key={p}
                    onClick={() => setPattern(activePart, p)}
                    className={`px-3 py-2 text-[11px] text-left border transition-all ${
                      currentData.pattern === p ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Clear */}
          <div className="pt-4 border-t border-white/5 flex justify-end">
            <button
              onClick={() => {
                setPaintState(prev => ({
                  ...prev,
                  [activePart]: { colors: [], pattern: 'Full Cover' }
                }));
              }}
              className="flex items-center gap-2 px-3 py-1 text-zinc-500 hover:text-rose-500 text-[10px] uppercase tracking-tighter transition-all"
            >
              <Trash2 className="w-3 h-3" />
              Reset {activePart}
            </button>
          </div>
        </div>
      </div>
      <p className="mt-6 text-[10px] text-zinc-500 italic text-center border-t border-white/5 pt-4">
        * Each region supports dual-tone pigment layering with unique topographical delivery patterns.
      </p>
    </Dialog>
  );
};
