
import React, { useState } from 'react';
import { Dialog } from './Controls';
import { LOCATION_TREE, TreeOption } from '../../constants/selectors';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface LocationSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (location: string) => void;
  initialLocation?: string;
}

export const LocationSelectorDialog: React.FC<LocationSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialLocation = '' 
}) => {
  const [selectedNode, setSelectedNode] = useState<TreeOption | null>(null);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [expandedNodes, setExpandedNodes] = useState<string[]>([]);

  // Sync state when dialog opens
  React.useEffect(() => {
    if (isOpen) {
      const initial = initialLocation === '<none>' || initialLocation === '' ? [] : initialLocation.split(', ');
      setSelectedElements(initial);
    }
  }, [isOpen, initialLocation]);

  const toggleExpand = (id: string) => {
    setExpandedNodes(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleElement = (el: string) => {
    setSelectedElements(prev => 
      prev.includes(el) ? prev.filter(i => i !== el) : [...prev, el]
    );
  };

  const handleOk = () => {
    onSelect(selectedElements.join(', '));
    onClose();
  };

  const renderTree = (nodes: TreeOption[]) => {
    return (
      <div className="space-y-1">
        {nodes.map(node => (
          <div key={node.id} className="ml-4">
            <div 
              className={`flex items-center gap-2 py-1.5 px-2 rounded-sm cursor-pointer transition-all ${
                selectedNode?.id === node.id ? 'bg-purple-500/20 text-white' : 'text-zinc-400 hover:bg-white/5'
              }`}
              onClick={() => {
                setSelectedNode(node);
                if (node.children) toggleExpand(node.id);
              }}
            >
              {node.children ? (
                expandedNodes.includes(node.id) ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />
              ) : <div className="w-3" />}
              <span className="text-[11px] uppercase tracking-widest font-medium">{node.label}</span>
            </div>
            {node.children && expandedNodes.includes(node.id) && renderTree(node.children)}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Environment & Location Matrix">
      <div className="flex h-full gap-8">
        {/* Left Tree */}
        <div className="w-1/3 border-r border-white/10 pr-8 overflow-y-auto no-scrollbar">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-4">Location Hierarchy</h3>
          {renderTree(LOCATION_TREE)}
        </div>

        {/* Right Elements */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-4">
            {selectedNode ? `${selectedNode.label} Elements` : 'Select a category'}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {selectedNode?.elements?.map(el => (
              <button
                key={el}
                onClick={() => toggleElement(el)}
                className={`p-4 text-xs text-left border transition-all ${
                  selectedElements.includes(el) 
                    ? 'border-purple-500 bg-purple-500/10 text-white shadow-[0_0_15px_rgba(168,85,247,0.1)]' 
                    : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/10'
                }`}
              >
                {el}
              </button>
            ))}
          </div>
          {!selectedNode?.elements && selectedNode && !selectedNode.children && (
            <div className="text-zinc-600 italic text-xs">No specific elements for this node.</div>
          )}
        </div>
      </div>
    </Dialog>
  );
};
