# Universe Simulation Documentation

## Overview

The Universe Simulation provides a 3D visualization of celestial bodies and quantum phenomena using Three.js and React Three Fiber.

## Components

### UniverseSimulation

The main component that renders the 3D universe.

```typescript
import { UniverseSimulation } from './components/UniverseSimulation';

// Usage
<Canvas>
  <UniverseSimulation />
</Canvas>
```

### Celestial Bodies

- Stars
- Planets
- Quantum Fields

## Controls

- Orbit: Left mouse button
- Pan: Right mouse button
- Zoom: Mouse wheel

## Performance

The simulation uses Three.js optimizations for better performance:
- Instance Mesh for particle systems
- Frustum culling
- Level of detail (LOD)