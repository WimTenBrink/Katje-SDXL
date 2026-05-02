import React, { useState } from 'react';
import { Dialog } from './Controls';
import { ITEM_DATA, TreeOption } from '../../constants/selectors';
import { ChevronRight, ChevronDown, Package } from 'lucide-react';

interface ItemsSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (itemStr: string) => void;
  initialItems?: string;
}

export const ItemsSelectorDialog: React.FC<ItemsSelectorDialogProps> = ({ 
  isOpen, onClose, onSelect, initialItems = '' 
}) => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [expandedNodes, setExpandedNodes] = useState<string[]>([]);
  const [activeNode, setActiveNode] = useState<TreeOption | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setSelectedItems(initialItems === '<none>' || initialItems === '' ? [] : initialItems.split(', '));
      // Reset active node to first top-level category
      setActiveNode(ITEM_DATA[0]);
    }
  }, [isOpen, initialItems]);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodes(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleItem = (item: string) => {
    setSelectedItems(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const handleOk = () => {
    onSelect(selectedItems.length > 0 ? selectedItems.join(', ') : '<none>');
    onClose();
  };

  const renderTree = (nodes: TreeOption[]) => {
    return (
      <div className="flex flex-col gap-1">
        {nodes.map(node => (
          <div key={node.id} className="flex flex-col">
            <div 
              onClick={() => {
                if (node.elements || node.children) setActiveNode(node);
              }}
              className={`flex items-center gap-2 px-2 py-1.5 text-[11px] cursor-pointer transition-all ${
                activeNode?.id === node.id ? 'bg-purple-600/20 text-white border-l-2 border-purple-500' : 'text-zinc-400 hover:bg-white/5'
              }`}
            >
              {node.children ? (
                <button onClick={(e) => toggleExpand(node.id, e)} className="p-0.5 hover:bg-white/10 rounded">
                  {expandedNodes.includes(node.id) ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                </button>
              ) : (
                <div className="w-4" />
              )}
              <span className="truncate">{node.label}</span>
            </div>
            {node.children && expandedNodes.includes(node.id) && (
              <div className="ml-4 border-l border-white/5 pl-2 mt-1 flex flex-col gap-1">
                {renderTree(node.children)}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} onOk={handleOk} title="Auxiliary Equipment & Material Artifacts">
      <div className="flex h-full gap-6 min-h-[500px]">
        {/* Left: Treeview */}
        <div className="w-1/3 border-r border-white/5 pr-4 overflow-y-auto">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold mb-4">Classifications</h3>
          {renderTree(ITEM_DATA)}
        </div>

        {/* Right: Elements */}
        <div className="flex-1 space-y-6 overflow-y-auto pr-2">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-purple-400 font-bold">
              {activeNode ? activeNode.label : 'Select Category'}
            </h3>
            <span className="text-[9px] text-zinc-500 italic">Toggle items to equip</span>
          </div>

          {activeNode?.elements ? (
            <div className="grid grid-cols-2 gap-2">
              {activeNode.elements.map(item => (
                <button
                  key={item}
                  onClick={() => toggleItem(item)}
                  className={`flex items-center gap-3 px-3 py-2 text-[11px] border transition-all text-left ${
                    selectedItems.includes(item) 
                      ? 'border-purple-500 bg-purple-500/10 text-white' 
                      : 'border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  <Package className={`w-3 h-3 ${selectedItems.includes(item) ? 'text-purple-400' : 'text-zinc-600'}`} />
                  {item}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-zinc-600 italic text-[11px]">
              {activeNode?.children ? 'Expand children to view artifacts' : 'Select a category from the matrix'}
            </div>
          )}

          {/* Selection Recap */}
          <div className="mt-auto pt-6 border-t border-white/5">
            <h4 className="text-[9px] uppercase tracking-widest text-zinc-500 mb-3">Manifested Artifacts</h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedItems.map(item => (
                <span key={item} className="px-2 py-0.5 bg-purple-900/30 text-purple-200 text-[10px] border border-purple-500/20 rounded-sm">
                  {item}
                </span>
              ))}
              {selectedItems.length === 0 && <span className="text-[10px] text-zinc-600 italic">Vacuum state - no items manifested</span>}
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
