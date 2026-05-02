import React, { useState } from 'react';
import { Dialog } from './Controls';
import { BODY_HAIR_DATA } from '../../constants/selectors';

interface BodyHairSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (hairStr: string) => void;
  initialHair?: string;
}

export const BodyHairSelectorDialog: React.FC<BodyHairSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialHair = '' 
}) => {
  const [coverage, setCoverage] = useState<string[]>([]);
  const [thickness, setThickness] = useState<string>('');
  const [armpitColor, setArmpitColor] = useState<string>('');
  const [genitalShape, setGenitalShape] = useState<string>('');
  const [genitalLength, setGenitalLength] = useState<string>('');

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialHair === '<none>' || initialHair === '' ? [] : initialHair.split(', ');
      
      const foundCoverage = parts.filter(p => BODY_HAIR_DATA.locations.some(loc => p.includes(loc)));
      setCoverage(foundCoverage.map(c => BODY_HAIR_DATA.locations.find(loc => c.includes(loc)) || '').filter(Boolean));

      const foundThickness = parts.find(p => p.includes('hair thickness'))?.replace(' hair thickness', '');
      setThickness(foundThickness || '');

      const foundArmpitColor = parts.find(p => p.includes('armpit hair color'))?.replace(' armpit hair color', '');
      setArmpitColor(foundArmpitColor || '');

      const foundGenitalShape = parts.find(p => p.includes('pubic hair shape'))?.replace(' pubic hair shape', '');
      setGenitalShape(foundGenitalShape || '');

      const foundGenitalLength = parts.find(p => p.includes('pubic hair length'))?.replace(' pubic hair length', '');
      setGenitalLength(foundGenitalLength || '');
    }
  }, [isOpen, initialHair]);

  const toggleLocation = (loc: string) => {
    setCoverage(prev => prev.includes(loc) ? prev.filter(i => i !== loc) : [...prev, loc]);
  };

  const handleOk = () => {
    const parts = [
      coverage.length > 0 ? `body hair on ${coverage.join(' and ')}` : '',
      thickness ? `${thickness} hair thickness` : '',
      coverage.includes('Armpits') && armpitColor ? `${armpitColor} armpit hair color` : '',
      coverage.includes('Genitals') && genitalShape ? `${genitalShape} pubic hair shape` : '',
      coverage.includes('Genitals') && genitalLength ? `${genitalLength} pubic hair length` : ''
    ].filter(Boolean);

    onSelect(parts.length > 0 ? parts.join(', ') : '<none>');
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Hirsute Distribution & Styling Matrix">
      <div className="grid grid-cols-3 gap-8 h-full">
        {/* Coverage & Thickness */}
        <div className="space-y-6">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2 mb-3">Target Zones</h3>
            <div className="flex flex-col gap-1">
              {BODY_HAIR_DATA.locations.map(loc => (
                <button
                  key={loc}
                  onClick={() => toggleLocation(loc)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    coverage.includes(loc) ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2 mb-3">Overall Intensity</h3>
            <div className="flex flex-col gap-1">
              {BODY_HAIR_DATA.thickness.map(t => (
                <button
                  key={t}
                  onClick={() => setThickness(prev => prev === t ? '' : t)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    thickness === t ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Armpit Specialization */}
        <div className="space-y-6">
          <div className={coverage.includes('Armpits') ? '' : 'opacity-20 pointer-events-none'}>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2 mb-3">Axillary Pigmentation</h3>
            <div className="flex flex-col gap-1">
              {BODY_HAIR_DATA.armpit_details.colors.map(c => (
                <button
                  key={c}
                  onClick={() => setArmpitColor(prev => prev === c ? '' : c)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    armpitColor === c ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Genital Specialization */}
        <div className="space-y-6">
          <div className={coverage.includes('Genitals') ? '' : 'opacity-20 pointer-events-none'}>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2 mb-3">Pubic Topography</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-zinc-500 mb-2 block">Clipped Geometry</span>
                <div className="flex flex-col gap-1">
                  {BODY_HAIR_DATA.genital_details.shapes.map(s => (
                    <button
                      key={s}
                      onClick={() => setGenitalShape(prev => prev === s ? '' : s)}
                      className={`px-3 py-2 text-[11px] text-left border transition-all ${
                        genitalShape === s ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-zinc-500 mb-2 block">Linear Dimension</span>
                <div className="flex flex-col gap-1">
                  {BODY_HAIR_DATA.genital_details.lengths.map(l => (
                    <button
                      key={l}
                      onClick={() => setGenitalLength(prev => prev === l ? '' : l)}
                      className={`px-3 py-2 text-[11px] text-left border transition-all ${
                        genitalLength === l ? 'border-rose-500 bg-rose-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
