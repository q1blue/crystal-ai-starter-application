import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box } from '@react-three/drei';

export function QuantumVisualization() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += delta * 0.1;
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Quantum Particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <Sphere
          key={i}
          position={[
            Math.sin(i * 0.5) * 3,
            Math.cos(i * 0.3) * 3,
            Math.sin(i * 0.4) * 3
          ]}
          scale={0.1}
        >
          <meshPhongMaterial color={`hsl(${i * 7}, 100%, 70%)`} />
        </Sphere>
      ))}
      
      {/* Quantum Fields */}
      <Box args={[6, 6, 6]} scale={1}>
        <meshPhongMaterial color="blue" opacity={0.1} transparent />
      </Box>
    </group>
  );
}