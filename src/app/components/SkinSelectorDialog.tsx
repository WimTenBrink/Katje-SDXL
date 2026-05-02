import React, { useState } from 'react';
import { Dialog } from './Controls';
import { SKIN_DATA } from '../../constants/selectors';

interface SkinSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (skinStr: string) => void;
  initialSkin?: string;
}

export const SkinSelectorDialog: React.FC<SkinSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialSkin = '' 
}) => {
  const [tone, setTone] = useState<string>('');
  const [modifiers, setModifiers] = useState<string[]>([]);
  const [tattoos, setTattoos] = useState<string[]>([]);
  const [markings, setMarkings] = useState<string[]>([]);
  const [coverings, setCoverings] = useState<string[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialSkin === '<none>' || initialSkin === '' ? [] : initialSkin.split(', ');
      setTone(parts.find(p => SKIN_DATA.tones.includes(p)) || '');
      setModifiers(parts.filter(p => SKIN_DATA.modifiers.includes(p)));
      setTattoos(parts.filter(p => SKIN_DATA.tattoos.includes(p)));
      setMarkings(parts.filter(p => SKIN_DATA.markings.includes(p)));
      setCoverings(parts.filter(p => SKIN_DATA.coverings.includes(p)));
    }
  }, [isOpen, initialSkin]);

  const toggle = (list: string[], set: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    set(prev => prev.includes(val) ? prev.filter(i => i !== val) : [...prev, val]);
  };

  const handleOk = () => {
    const parts = [tone, ...modifiers, ...tattoos, ...markings, ...coverings].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Dermal Surface & Pigmentation Matrix">
      <div className="grid grid-cols-5 gap-6 h-full">
        {/* Tones */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Base Pigment</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {SKIN_DATA.tones.map(t => (
              <button
                key={t}
                onClick={() => setTone(prev => prev === t ? '' : t)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  tone === t ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Modifiers */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Topography</h3>
          <div className="flex flex-col gap-1">
            {SKIN_DATA.modifiers.map(m => (
              <button
                key={m}
                onClick={() => toggle(modifiers, setModifiers, m)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  modifiers.includes(m) ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Tattoos */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Sub-dermal Ink</h3>
          <div className="flex flex-col gap-1">
            {SKIN_DATA.tattoos.map(t => (
              <button
                key={t}
                onClick={() => toggle(tattoos, setTattoos, t)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  tattoos.includes(t) ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Markings */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Surface Markings</h3>
          <div className="flex flex-col gap-1">
            {SKIN_DATA.markings.map(m => (
              <button
                key={m}
                onClick={() => toggle(markings, setMarkings, m)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  markings.includes(m) ? 'border-green-500 bg-green-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Coverings */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Dermal Coating</h3>
          <div className="flex flex-col gap-1">
            {SKIN_DATA.coverings.map(c => (
              <button
                key={c}
                onClick={() => toggle(coverings, setCoverings, c)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  coverings.includes(c) ? 'border-cyan-500 bg-cyan-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};
