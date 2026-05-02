import React, { useState } from 'react';
import { Dialog } from './Controls';
import { EYE_DATA } from '../../constants/selectors';

interface EyeSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (eyeStr: string) => void;
  initialEyes?: string;
}

export const EyeSelectorDialog: React.FC<EyeSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialEyes = '' 
}) => {
  const [irisColor, setIrisColor] = useState<string>('');
  const [shape, setShape] = useState<string>('');
  const [makeup, setMakeup] = useState<string[]>([]);
  const [details, setDetails] = useState<string[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialEyes === '<none>' || initialEyes === '' ? [] : initialEyes.split(', ');
      setIrisColor(parts.find(p => EYE_DATA.iris_colors.includes(p)) || '');
      setShape(parts.find(p => EYE_DATA.shapes.includes(p)) || '');
      setMakeup(parts.filter(p => EYE_DATA.makeup.includes(p)));
      setDetails(parts.filter(p => EYE_DATA.details.includes(p)));
    }
  }, [isOpen, initialEyes]);

  const toggleMakeup = (m: string) => {
    setMakeup(prev => prev.includes(m) ? prev.filter(i => i !== m) : [...prev, m]);
  };

  const toggleDetail = (d: string) => {
    setDetails(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d]);
  };

  const handleOk = () => {
    const parts = [irisColor, shape, ...makeup, ...details].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Ocular & Eyelid Matrix">
      <div className="grid grid-cols-4 gap-8 h-full">
        {/* Iris Color */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Iris Pigmentation</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {EYE_DATA.iris_colors.map(c => (
              <button
                key={c}
                onClick={() => setIrisColor(prev => prev === c ? '' : c)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  irisColor === c ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Shapes */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Orbital Geometry</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {EYE_DATA.shapes.map(s => (
              <button
                key={s}
                onClick={() => setShape(prev => prev === s ? '' : s)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  shape === s ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Makeup */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Cosmetic Layer</h3>
          <div className="flex flex-col gap-1">
            {EYE_DATA.makeup.map(m => (
              <button
                key={m}
                onClick={() => toggleMakeup(m)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  makeup.includes(m) ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Lid & Lash Detail</h3>
          <div className="flex flex-col gap-1">
            {EYE_DATA.details.map(d => (
              <button
                key={d}
                onClick={() => toggleDetail(d)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  details.includes(d) ? 'border-green-500 bg-green-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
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
