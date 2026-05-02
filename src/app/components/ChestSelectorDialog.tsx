import React, { useState } from 'react';
import { Dialog } from './Controls';
import { CHEST_DATA } from '../../constants/selectors';

interface ChestSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (chestStr: string) => void;
  initialChest?: string;
}

export const ChestSelectorDialog: React.FC<ChestSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialChest = '' 
}) => {
  const [size, setSize] = useState<string>('');
  const [volume, setVolume] = useState<string>('');
  const [shape, setShape] = useState<string>('');
  const [areolaColor, setAreolaColor] = useState<string>('');
  const [areolaSize, setAreolaSize] = useState<string>('');
  const [nippleType, setNippleType] = useState<string>('');
  const [isUneven, setIsUneven] = useState<boolean>(false);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialChest === '<none>' || initialChest === '' ? [] : initialChest.split(', ');
      
      // Strict matching for categories
      const findSize = parts.find(p => CHEST_DATA.sizes.includes(p));
      const findVolume = parts.find(p => p.endsWith(' cup'))?.replace(' cup', '');
      const findShape = parts.find(p => CHEST_DATA.shapes.includes(p));
      const findAreolaColor = parts.find(p => p.endsWith(' areolas') && !p.includes(' size '))?.replace(' areolas', '');
      const findAreolaSize = parts.find(p => p.includes(' size areolas'))?.replace(' size areolas', '');
      const findNippleType = parts.find(p => p.endsWith(' nipples'))?.replace(' nipples', '');

      setSize(findSize || '');
      setVolume(findVolume || '');
      setShape(findShape || '');
      setAreolaColor(findAreolaColor || '');
      setAreolaSize(findAreolaSize || '');
      setNippleType(findNippleType || '');
      setIsUneven(parts.includes('uneven size'));
    }
  }, [isOpen, initialChest]);

  const handleOk = () => {
    const parts = [
      size, 
      volume ? `${volume} cup` : '', 
      shape, 
      areolaColor ? `${areolaColor} areolas` : '', 
      areolaSize ? `${areolaSize} size areolas` : '',
      nippleType ? `${nippleType} nipples` : '',
      isUneven ? 'uneven size' : ''
    ].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Anatomical Chest Configuration Matrix">
      <div className="grid grid-cols-4 gap-8 h-full">
        {/* Core Size & Volume */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Macro Scale</h3>
            <div className="grid grid-cols-2 gap-1">
              {CHEST_DATA.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSize(prev => prev === s ? '' : s)}
                  className={`px-3 py-1.5 text-[10px] text-center border transition-all ${
                    size === s ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Volume (Cup)</h3>
            <div className="grid grid-cols-4 gap-1">
              {CHEST_DATA.volumes.map(v => (
                <button
                  key={v}
                  onClick={() => setVolume(prev => prev === v ? '' : v)}
                  className={`px-1 py-1.5 text-[10px] text-center border transition-all ${
                    volume === v ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Shape & Asymmetry */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Morphology</h3>
          <div className="flex flex-col gap-1">
            {CHEST_DATA.shapes.map(s => (
              <button
                key={s}
                onClick={() => setShape(prev => prev === s ? '' : s)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  shape === s ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
              <button 
                onClick={() => setIsUneven(!isUneven)}
                className={`w-full px-3 py-3 text-[10px] uppercase tracking-widest border transition-all ${
                    isUneven ? 'border-red-500 bg-red-500/10 text-white' : 'border-white/5 text-zinc-500'
                }`}
              >
                {isUneven ? 'Asymmetric Enabled' : 'Enable Asymmetry'}
              </button>
          </div>
        </div>

        {/* Areola Details */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Areolar Pigment</h3>
            <div className="flex flex-col gap-1">
              {CHEST_DATA.areolas.colors.map(c => (
                <button
                  key={c}
                  onClick={() => setAreolaColor(prev => prev === c ? '' : c)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    areolaColor === c ? 'border-rose-500 bg-rose-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Areolar Diameter</h3>
            <div className="flex flex-col gap-1">
              {CHEST_DATA.areolas.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setAreolaSize(prev => prev === s ? '' : s)}
                  className={`px-3 py-2 text-[11px] text-left border transition-all ${
                    areolaSize === s ? 'border-indigo-500 bg-indigo-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Nipples */}
        <div className="space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Nipple Morphology</h3>
          <div className="flex flex-col gap-1">
            {CHEST_DATA.nipples.map(n => (
              <button
                key={n}
                onClick={() => setNippleType(prev => prev === n ? '' : n)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  nippleType === n ? 'border-cyan-500 bg-cyan-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};
