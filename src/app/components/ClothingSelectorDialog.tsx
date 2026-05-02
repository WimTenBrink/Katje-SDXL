import React, { useState } from 'react';
import { Dialog } from './Controls';
import { CLOTHING_DATA } from '../../constants/selectors';

interface ClothingSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (clothingStr: string) => void;
  initialClothing?: string;
}

export const ClothingSelectorDialog: React.FC<ClothingSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialClothing = '' 
}) => {
  const [base, setBase] = useState<string>('Nude');
  const [decorations, setDecorations] = useState<string[]>([]);
  const [metal, setMetal] = useState<string>('');
  const [gemstone, setGemstone] = useState<string>('');

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialClothing === '<none>' || initialClothing === '' ? [] : initialClothing.split(', ');
      // Map 'Bare' back to 'Nude' for the UI base selection
      const foundBase = parts.find(p => CLOTHING_DATA.base.includes(p) || p === 'Bare');
      setBase(foundBase === 'Bare' ? 'Nude' : (foundBase || 'Nude'));
      setDecorations(parts.filter(p => CLOTHING_DATA.decorations.includes(p)));
      setMetal(parts.find(p => CLOTHING_DATA.metals.includes(p)) || '');
      setGemstone(parts.find(p => CLOTHING_DATA.gemstones.includes(p)) || '');
    }
  }, [isOpen, initialClothing]);

  const toggleDecoration = (dec: string) => {
    setDecorations(prev => prev.includes(dec) ? prev.filter(i => i !== dec) : [...prev, dec]);
  };

  const handleOk = () => {
    const finalBase = base === 'Nude' ? 'Bare' : base;
    const parts = [
        finalBase,
        ...decorations,
        (base !== 'Nude' && base !== '') || decorations.length > 0 ? metal : '',
        (base !== 'Nude' && base !== '') || decorations.length > 0 ? gemstone : ''
    ].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Apparel & Ornamentation Matrix">
      <div className="grid grid-cols-4 gap-8 h-full">
        {/* Base Apparel */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Primary Garment</h3>
          <div className="flex flex-col gap-1">
            {CLOTHING_DATA.base.map(b => (
              <button
                key={b}
                onClick={() => setBase(prev => prev === b ? '' : b)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  base === b ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Decorations */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Secondary Ornaments</h3>
          <div className="flex flex-col gap-1 overflow-y-auto max-h-[60vh] no-scrollbar">
            {CLOTHING_DATA.decorations.map(d => (
              <button
                key={d}
                onClick={() => toggleDecoration(d)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  decorations.includes(d) ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Metals */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Jewelry Material</h3>
          <div className="flex flex-col gap-1">
            {CLOTHING_DATA.metals.map(m => (
              <button
                key={m}
                onClick={() => setMetal(prev => prev === m ? '' : m)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  metal === m ? 'border-amber-400 bg-amber-400/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {m}
              </button>
            ))}
            <button onClick={() => setMetal('')} className="text-[9px] uppercase mt-2 text-zinc-600 hover:text-white">None</button>
          </div>
        </div>

        {/* Gemstones */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Crystal Accents</h3>
          <div className="flex flex-col gap-1">
            {CLOTHING_DATA.gemstones.map(g => (
              <button
                key={g}
                onClick={() => setGemstone(prev => prev === g ? '' : g)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  gemstone === g ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {g}
              </button>
            ))}
            <button onClick={() => setGemstone('')} className="text-[9px] uppercase mt-2 text-zinc-600 hover:text-white">None</button>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
