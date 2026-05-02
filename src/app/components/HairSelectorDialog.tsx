import React, { useState } from 'react';
import { Dialog } from './Controls';
import { HAIR_DATA } from '../../constants/selectors';

interface HairSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (hairStr: string) => void;
  initialHair?: string;
}

export const HairSelectorDialog: React.FC<HairSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialHair = '' 
}) => {
  const [baseColor, setBaseColor] = useState<string>('');
  const [extraColors, setExtraColors] = useState<string[]>([]);
  const [style, setStyle] = useState<string>('');
  const [details, setDetails] = useState<string[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialHair === '<none>' || initialHair === '' ? [] : initialHair.split(', ');
      setBaseColor(parts.find(p => HAIR_DATA.base_colors.includes(p)) || '');
      setExtraColors(parts.filter(p => HAIR_DATA.additional_colors.includes(p)));
      setStyle(parts.find(p => HAIR_DATA.styles.includes(p)) || '');
      setDetails(parts.filter(p => HAIR_DATA.details.includes(p)));
    }
  }, [isOpen, initialHair]);

  const toggleExtraColor = (c: string) => {
    setExtraColors(prev => prev.includes(c) ? prev.filter(i => i !== c) : [...prev, c]);
  };

  const toggleDetail = (d: string) => {
    setDetails(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d]);
  };

  const handleOk = () => {
    const parts = [baseColor, ...extraColors, style, ...details].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Hair Composition Matrix">
      <div className="grid grid-cols-4 gap-8 h-full">
        {/* Base Color */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Base Pigment</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {HAIR_DATA.base_colors.map(c => (
              <button
                key={c}
                onClick={() => setBaseColor(prev => prev === c ? '' : c)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  baseColor === c ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Styles */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Sculptural Form</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {HAIR_DATA.styles.map(s => (
              <button
                key={s}
                onClick={() => setStyle(prev => prev === s ? '' : s)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  style === s ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Colors */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Tone Modulation</h3>
          <div className="flex flex-col gap-1">
            {HAIR_DATA.additional_colors.map(c => (
              <button
                key={c}
                onClick={() => toggleExtraColor(c)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  extraColors.includes(c) ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Ornamental Detail</h3>
          <div className="flex flex-col gap-1">
            {HAIR_DATA.details.map(d => (
              <button
                key={d}
                onClick={() => toggleDetail(d)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  details.includes(d) ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};
