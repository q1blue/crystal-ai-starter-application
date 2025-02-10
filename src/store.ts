import { create } from 'zustand';
import { Node, Edge } from 'reactflow';

interface State {
  nodes: Node[];
  edges: Edge[];
  saveState: (state: { nodes: Node[]; edges: Edge[] }) => void;
  loadState: () => { nodes: Node[]; edges: Edge[] };
}

export const useStore = create<State>((set, get) => ({
  nodes: [],
  edges: [],
  saveState: (state) => {
    set(state);
    localStorage.setItem('quantum-mindmap', JSON.stringify(state));
  },
  loadState: () => {
    const saved = localStorage.getItem('quantum-mindmap');
    if (saved) {
      const state = JSON.parse(saved);
      set(state);
      return state;
    }
    return { nodes: [], edges: [] };
  },
}));