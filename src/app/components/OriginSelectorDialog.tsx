import React, { useState } from 'react';
import { Dialog } from './Controls';
import { ORIGIN_DATA } from '../../constants/selectors';

interface OriginSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (originStr: string) => void;
  initialOrigin?: string;
}

export const OriginSelectorDialog: React.FC<OriginSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialOrigin = '' 
}) => {
  const [species, setSpecies] = useState<string>('');
  const [sfVariant, setSfVariant] = useState<string>('');
  const [subspecies, setSubspecies] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [details, setDetails] = useState<string[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialOrigin === '<none>' || initialOrigin === '' ? [] : initialOrigin.split(', ');
      setSpecies(parts.find(p => ORIGIN_DATA.species.includes(p)) || '');
      setSfVariant(parts.find(p => ORIGIN_DATA.sf_variants.includes(p)) || '');
      setSubspecies(parts.find(p => ORIGIN_DATA.subspecies.includes(p)) || '');
      setGender(parts.find(p => ORIGIN_DATA.genders.includes(p)) || '');
      setDetails(parts.filter(p => ORIGIN_DATA.details.includes(p)));
    }
  }, [isOpen, initialOrigin]);

  const toggleDetail = (d: string) => {
    setDetails(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d]);
  };

  const handleOk = () => {
    const parts = [gender, subspecies, species, sfVariant, ...details].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Genetic Identity Matrix">
      <div className="grid grid-cols-4 gap-8 h-full">
        {/* Gender & Subspecies */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Sexual Dimorphism</h3>
            <div className="flex flex-col gap-1">
              {ORIGIN_DATA.genders.map(g => (
                <button
                  key={g}
                  onClick={() => setGender(prev => prev === g ? '' : g)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    gender === g ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Ancestral Branch</h3>
            <div className="flex flex-col gap-1">
              {ORIGIN_DATA.subspecies.map(s => (
                <button
                  key={s}
                  onClick={() => setSubspecies(prev => prev === s ? '' : s)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    subspecies === s ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Species */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Core Species</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {ORIGIN_DATA.species.map(s => (
              <button
                key={s}
                onClick={() => setSpecies(prev => prev === s ? '' : s)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  species === s ? 'border-green-500 bg-green-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* SF Variants */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Extra-Terrestrial Variants</h3>
          <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-[60vh]">
            {ORIGIN_DATA.sf_variants.map(v => (
              <button
                key={v}
                onClick={() => setSfVariant(prev => prev === v ? '' : v)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  sfVariant === v ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Genetic Mutations</h3>
          <div className="flex flex-col gap-1">
            {ORIGIN_DATA.details.map(d => (
              <button
                key={d}
                onClick={() => toggleDetail(d)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  details.includes(d) ? 'border-red-500 bg-red-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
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
