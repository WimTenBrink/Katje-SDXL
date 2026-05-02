
import React, { useState } from 'react';
import { Dialog } from './Controls';
import { POSE_GROUPS } from '../../constants/selectors';

interface PoseSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (poseStr: string, expression: string) => void;
  initialPoses?: string[];
  initialExpression?: string;
}

export const PoseSelectorDialog: React.FC<PoseSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialPoses = [], initialExpression = '' 
}) => {
  const [selectedPoses, setSelectedPoses] = useState<string[]>(initialPoses);
  const [selectedExpression, setSelectedExpression] = useState<string>(initialExpression);

  // Sync state when dialog opens
  React.useEffect(() => {
    if (isOpen) {
      setSelectedPoses(initialPoses);
      setSelectedExpression(initialExpression);
    }
  }, [isOpen, initialPoses, initialExpression]);

  const togglePose = (pose: string) => {
    setSelectedPoses(prev => 
      prev.includes(pose) ? prev.filter(p => p !== pose) : [...prev, pose]
    );
  };

  const handleOk = () => {
    onSelect(selectedPoses.join(', '), selectedExpression);
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Pose & Expression Matrix">
      <div className="grid grid-cols-4 gap-8">
        {/* Body Poses */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold border-b border-purple-500/20 pb-2">Body Stance</h3>
          <div className="flex flex-wrap gap-2">
            {POSE_GROUPS.body.map(pose => (
              <button
                key={pose}
                onClick={() => togglePose(pose)}
                className={`px-3 py-2 text-[11px] border transition-all ${
                  selectedPoses.includes(pose) 
                    ? 'border-purple-500 bg-purple-500 text-white' 
                    : 'border-white/10 text-zinc-400 hover:border-white/20'
                }`}
              >
                {pose}
              </button>
            ))}
          </div>
        </div>

        {/* Arm Poses */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold border-b border-purple-500/20 pb-2">Arm Positioning</h3>
          <div className="flex flex-wrap gap-2">
            {POSE_GROUPS.arms.map(pose => (
              <button
                key={pose}
                onClick={() => togglePose(pose)}
                className={`px-3 py-2 text-[11px] border transition-all ${
                  selectedPoses.includes(pose) 
                    ? 'border-purple-500 bg-purple-500 text-white' 
                    : 'border-white/10 text-zinc-400 hover:border-white/20'
                }`}
              >
                {pose}
              </button>
            ))}
          </div>
        </div>

        {/* Leg Poses */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold border-b border-purple-500/20 pb-2">Leg Anatomy</h3>
          <div className="flex flex-wrap gap-2">
            {POSE_GROUPS.legs.map(pose => (
              <button
                key={pose}
                onClick={() => togglePose(pose)}
                className={`px-3 py-2 text-[11px] border transition-all ${
                  selectedPoses.includes(pose) 
                    ? 'border-purple-500 bg-purple-500 text-white' 
                    : 'border-white/10 text-zinc-400 hover:border-white/20'
                }`}
              >
                {pose}
              </button>
            ))}
          </div>
        </div>

        {/* Expressions */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold border-b border-purple-500/20 pb-2">Facial Expression</h3>
          <div className="flex flex-wrap gap-2">
            {POSE_GROUPS.expressions.map(exp => (
              <button
                key={exp}
                onClick={() => setSelectedExpression(prev => prev === exp ? '' : exp)}
                className={`px-3 py-2 text-[11px] border transition-all ${
                  selectedExpression === exp
                    ? 'border-blue-500 bg-blue-500 text-white' 
                    : 'border-white/10 text-zinc-400 hover:border-white/20'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};
