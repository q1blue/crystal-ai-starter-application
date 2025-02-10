import React from 'react';
import { Panel } from 'reactflow';
import { Plus, Save } from 'lucide-react';

interface MindMapControlsProps {
  onSave: () => void;
  onAddNode: () => void;
}

export function MindMapControls({ onSave, onAddNode }: MindMapControlsProps) {
  return (
    <Panel position="top-right" className="space-y-2">
      <button
        className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm"
        onClick={onAddNode}
      >
        <Plus className="w-4 h-4" />
        <span>Add Quantum Node</span>
      </button>
      <button
        className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md text-sm"
        onClick={onSave}
      >
        <Save className="w-4 h-4" />
        <span>Save</span>
      </button>
    </Panel>
  );
}