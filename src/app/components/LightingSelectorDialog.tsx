
import React, { useState } from 'react';
import { Dialog } from './Controls';
import { LIGHTING_DATA } from '../../constants/selectors';

interface LightingSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (lightingStr: string) => void;
  initialLighting?: string;
}

export const LightingSelectorDialog: React.FC<LightingSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialLighting = '' 
}) => {
  const [selectedMain, setSelectedMain] = useState<string>('');
  const [selectedEffects, setSelectedEffects] = useState<string[]>([]);
  const [selectedObjects, setSelectedObjects] = useState<string[]>([]);

  // Sync state when dialog opens
  React.useEffect(() => {
    if (isOpen) {
      const parts = initialLighting === '<none>' || initialLighting === '' ? [] : initialLighting.split(', ');
      if (parts.length > 0) {
        // Try to match parts against our DATA groups
        const mains = LIGHTING_DATA.main_sources;
        const effects = LIGHTING_DATA.additional_effects;
        const objects = LIGHTING_DATA.emitting_objects;

        setSelectedMain(parts.find(p => mains.includes(p)) || '');
        setSelectedEffects(parts.filter(p => effects.includes(p)));
        setSelectedObjects(parts.filter(p => objects.includes(p)));
      } else {
        setSelectedMain('');
        setSelectedEffects([]);
        setSelectedObjects([]);
      }
    }
  }, [isOpen, initialLighting]);

  const toggleEffect = (eff: string) => {
    setSelectedEffects(prev => 
      prev.includes(eff) ? prev.filter(i => i !== eff) : [...prev, eff]
    );
  };

  const toggleObject = (obj: string) => {
    setSelectedObjects(prev => 
      prev.includes(obj) ? prev.filter(i => i !== obj) : [...prev, obj]
    );
  };

  const handleOk = () => {
    const parts = [selectedMain, ...selectedEffects, ...selectedObjects].filter(Boolean);
    onSelect(parts.join(', '));
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Illumination & Photometry Matrix">
      <div className="grid grid-cols-3 gap-12 h-full">
        {/* Main Source */}
        <div className="space-y-6">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Primary Luminance</h3>
          <div className="flex flex-col gap-2">
            {LIGHTING_DATA.main_sources.map(src => (
              <button
                key={src}
                onClick={() => setSelectedMain(prev => prev === src ? '' : src)}
                className={`px-4 py-3 text-xs text-left border transition-all ${
                  selectedMain === src
                    ? 'border-amber-500 bg-amber-500/10 text-white shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
                    : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10'
                }`}
              >
                {src}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Effects */}
        <div className="space-y-6">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Atmospheric Scattering</h3>
          <div className="grid grid-cols-2 gap-2">
            {LIGHTING_DATA.additional_effects.map(eff => (
              <button
                key={eff}
                onClick={() => toggleEffect(eff)}
                className={`px-4 py-3 text-[10px] text-left border transition-all ${
                  selectedEffects.includes(eff)
                    ? 'border-blue-500 bg-blue-500/10 text-white select-none' 
                    : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10'
                }`}
              >
                {eff}
              </button>
            ))}
          </div>
        </div>

        {/* Emitting Objects */}
        <div className="space-y-6">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2">Luminous Entities</h3>
          <div className="grid grid-cols-2 gap-2">
            {LIGHTING_DATA.emitting_objects.map(obj => (
              <button
                key={obj}
                onClick={() => toggleObject(obj)}
                className={`px-4 py-3 text-[10px] text-left border transition-all ${
                  selectedObjects.includes(obj)
                    ? 'border-purple-500 bg-purple-500/10 text-white select-none' 
                    : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10'
                }`}
              >
                {obj}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};
