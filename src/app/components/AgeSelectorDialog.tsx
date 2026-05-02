import React, { useState } from 'react';
import { Dialog } from './Controls';
import { AGE_DATA } from '../../constants/selectors';

interface AgeSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (ageStr: string) => void;
  initialAge?: string;
}

export const AgeSelectorDialog: React.FC<AgeSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialAge = '' 
}) => {
  const [stage, setStage] = useState<string>('');
  const [features, setFeatures] = useState<string[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const parts = initialAge === '<none>' || initialAge === '' ? [] : initialAge.split(', ');
      setStage(parts.find(p => AGE_DATA.stages.includes(p)) || '');
      setFeatures(parts.filter(p => AGE_DATA.features.includes(p)));
    }
  }, [isOpen, initialAge]);

  const toggleFeature = (feature: string) => {
    setFeatures(prev => prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]);
  };

  const handleOk = () => {
    const parts = [
      stage,
      ...features
    ].filter(Boolean);

    onSelect(parts.length > 0 ? parts.join(', ') : '<none>');
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Chronological Matrix & Maturation Markers">
      <div className="grid grid-cols-2 gap-8 h-full">
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2 mb-4">Maturation Stage</h3>
          <div className="flex flex-col gap-1">
            {AGE_DATA.stages.map(s => (
              <button
                key={s}
                onClick={() => setStage(s)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  stage === s ? 'border-purple-500 bg-purple-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-white/5 pb-2 mb-4">Anatomical Features</h3>
          <div className="flex flex-col gap-1">
            {AGE_DATA.features.map(f => (
              <button
                key={f}
                onClick={() => toggleFeature(f)}
                className={`px-3 py-2 text-[11px] text-left border transition-all ${
                  features.includes(f) ? 'border-amber-500 bg-amber-500/10 text-white' : 'border-white/5 text-zinc-400 hover:border-white/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};
