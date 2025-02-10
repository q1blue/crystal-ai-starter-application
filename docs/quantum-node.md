# Quantum Node Documentation

## Overview

The Quantum Node system provides a visual representation of quantum states in the mindmap. Each node represents a quantum state with properties like energy level and connectivity.

## Properties

- `label`: Name of the quantum state
- `energy`: Energy level (0-100)
- `position`: {x, y} coordinates in the mindmap

## Usage

```typescript
// Create a new quantum node
const node = {
  id: 'quantum-1',
  type: 'quantum',
  position: { x: 100, y: 100 },
  data: {
    label: 'Quantum State 1',
    energy: 75
  }
};
```

## Styling

Quantum nodes use Tailwind CSS for styling. Custom styles can be added through the `className` prop.

## Events

- `onClick`: Triggered when the node is clicked
- `onConnect`: Triggered when a connection is made
- `onEnergyChange`: Triggered when energy level changes