import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

interface QuantumNodeData {
  label: string;
  energy: number;
}

export const QuantumNode = memo(({ data }: NodeProps<QuantumNodeData>) => {
  const energyPercentage = (data.energy / 100) * 100;
  
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-white border-2 border-blue-500">
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <div className="flex flex-col">
        <div className="text-sm font-bold text-gray-800">{data.label}</div>
        <div className="mt-2 h-2 w-full bg-gray-200 rounded">
          <div
            className="h-full bg-blue-500 rounded"
            style={{ width: `${energyPercentage}%` }}
          />
        </div>
        <div className="mt-1 text-xs text-gray-500">
          Energy: {Math.round(data.energy)}%
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
});

QuantumNode.displayName = 'QuantumNode';