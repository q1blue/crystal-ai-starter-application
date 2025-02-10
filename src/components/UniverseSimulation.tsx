import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

export function UniverseSimulation() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Sun */}
      <Sphere position={[0, 0, 0]} scale={2}>
        <meshBasicMaterial color="#FDB813" />
      </Sphere>

      {/* Planets */}
      {Array.from({ length: 8 }).map((_, i) => (
        <group key={i} rotation={[0, (i * Math.PI) / 4, 0]}>
          <Sphere
            position={[4 + i * 2, 0, 0]}
            scale={0.5 + Math.random() * 0.5}
          >
            <meshPhongMaterial color={`hsl(${i * 45}, 70%, 50%)`} />
          </Sphere>
        </group>
      ))}
    </group>
  );
}