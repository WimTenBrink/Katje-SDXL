import React, { useState } from 'react';
import { Dialog } from './Controls';
import { VIEW_DATA } from '../../constants/selectors';

interface ViewSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (viewStr: string) => void;
  initialView?: string;
}

export const ViewSelectorDialog: React.FC<ViewSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialView = '' 
}) => {
  const [selectedAngle, setSelectedAngle] = useState<string>('Eye Level');
  const [visibleParts, setVisibleParts] = useState<string[]>(VIEW_DATA.body_parts);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialView === '<none>' || initialView === '' ? [] : initialView.split(', ');
      const angle = VIEW_DATA.angles.find(a => parts.includes(a)) || 'Eye Level';
      setSelectedAngle(angle);
      
      const hiddenToken = parts.find(p => p.startsWith('visible:'));
      if (hiddenToken) {
          const list = hiddenToken.replace('visible:', '').split('|');
          setVisibleParts(list);
      } else {
          setVisibleParts(VIEW_DATA.body_parts);
      }
    }
  }, [isOpen, initialView]);

  const togglePart = (part: string) => {
    setVisibleParts(prev => 
      prev.includes(part) ? prev.filter(p => p !== part) : [...prev, part]
    );
  };

  const handleOk = () => {
    const visibilityStr = `visible:${visibleParts.join('|')}`;
    onSelect(`${selectedAngle}, ${visibilityStr}`);
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Perspective & Visibility Matrix">
      <div className="flex h-full gap-12">
        {/* Angles */}
        <div className="w-1/3 border-r border-white/5 pr-8">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-4">Observation Angle</h3>
          <div className="flex flex-col gap-1">
            {VIEW_DATA.angles.map(angle => (
              <button
                key={angle}
                onClick={() => setSelectedAngle(prev => prev === angle ? '' : angle)}
                className={`px-4 py-3 text-xs text-left border transition-all ${
                  selectedAngle === angle 
                    ? 'border-purple-500 bg-purple-500/10 text-white' 
                    : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10'
                }`}
              >
                {angle}
              </button>
            ))}
          </div>
        </div>

        {/* Visibility */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold">Anatomical Visibility (XL-MASK)</h3>
            <div className="flex gap-2">
              <button onClick={() => setVisibleParts(VIEW_DATA.body_parts)} className="text-[9px] text-zinc-500 hover:text-white uppercase transition-colors">Select All</button>
              <button onClick={() => setVisibleParts([])} className="text-[9px] text-zinc-500 hover:text-white uppercase transition-colors">Clear All</button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {VIEW_DATA.body_parts.map(part => (
              <button
                key={part}
                onClick={() => togglePart(part)}
                className={`p-4 text-[11px] uppercase tracking-widest font-mono text-center border transition-all ${
                  visibleParts.includes(part)
                    ? 'border-green-500/40 bg-green-500/10 text-white' 
                    : 'border-white/5 bg-white/[0.01] text-zinc-600 grayscale'
                }`}
              >
                {part}
              </button>
            ))}
          </div>
          <p className="mt-6 text-[10px] text-zinc-500 italic opacity-50">
            * Selective visibility forces AI to prioritize rendering selected tokens in range.
          </p>
        </div>
      </div>
    </Dialog>
  );
};
