import React, { useState, useCallback } from 'react';
import { Brain, Network, Workflow, Settings, Globe, Atom, Database } from 'lucide-react';
import ReactFlow, { 
  Background, 
  Controls,
  MiniMap,
  Node,
  Edge,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  NodeTypes,
  BackgroundVariant
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { QuantumVisualization } from './components/QuantumVisualization';
import { UniverseSimulation } from './components/UniverseSimulation';
import { MindMapControls } from './components/MindMapControls';
import { QuantumNode } from './components/QuantumNode';
import { useStore } from './store';

const nodeTypes: NodeTypes = {
  quantum: QuantumNode
};

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'quantum',
    position: { x: 250, y: 100 },
    data: { label: 'Quantum State', energy: 100 }
  }
];

const initialEdges: Edge[] = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [activeView, setActiveView] = useState<'mindmap' | 'universe'>('mindmap');
  const { saveState, loadState } = useStore();

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const handleSave = () => {
    saveState({ nodes, edges });
  };

  const addQuantumNode = useCallback(() => {
    const newNode: Node = {
      id: `quantum-${Date.now()}`,
      type: 'quantum',
      position: {
        x: Math.random() * 500,
        y: Math.random() * 500
      },
      data: {
        label: `Quantum State ${nodes.length + 1}`,
        energy: Math.random() * 100
      }
    };
    setNodes((nds) => [...nds, newNode]);
  }, [nodes, setNodes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Brain className="w-8 h-8 text-blue-400" />
              <span className="ml-2 text-xl font-bold text-white">Crystal AI Quantum</span>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveView('mindmap')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeView === 'mindmap' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                Quantum Mindmap
              </button>
              <button
                onClick={() => setActiveView('universe')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activeView === 'universe' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                Universe Simulation
              </button>
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded-md text-sm font-medium text-white"
              >
                Save State
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="h-[calc(100vh-4rem)]">
        {activeView === 'mindmap' ? (
          <div className="h-full">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              fitView
            >
              <Background variant={BackgroundVariant.Dots} gap={24} size={2} />
              <Controls />
              <MiniMap />
              <MindMapControls onSave={handleSave} onAddNode={addQuantumNode} />
            </ReactFlow>
          </div>
        ) : (
          <Canvas>
            <OrbitControls />
            <Stars />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <UniverseSimulation />
            <QuantumVisualization />
          </Canvas>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gray-800 bg-opacity-90 p-4">
        <div className="grid grid-cols-4 gap-4 max-w-7xl mx-auto">
          <FeatureCard
            icon={<Atom className="w-6 h-6" />}
            title="Quantum Visualization"
            description="5D quantum state visualization"
          />
          <FeatureCard
            icon={<Globe className="w-6 h-6" />}
            title="Universe Simulation"
            description="Real-time universe exploration"
          />
          <FeatureCard
            icon={<Network className="w-6 h-6" />}
            title="Neural Networks"
            description="Advanced AI model visualization"
          />
          <FeatureCard
            icon={<Database className="w-6 h-6" />}
            title="Auto-Save"
            description="Persistent quantum states"
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-gray-700 p-4 rounded-lg">
      <div className="text-blue-400 mb-2">{icon}</div>
      <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
      <p className="text-xs text-gray-400">{description}</p>
    </div>
  );
}

export default App;