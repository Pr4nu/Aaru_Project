import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, RoundedBox, MeshDistortMaterial, Instances, Instance } from '@react-three/drei';
import { Suspense, useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';

/**
 * Math Helper to map linear ranges
 */
const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return outMin + (outMax - outMin) * Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
};

/**
 * Phase 1: Particles (always visible but fade out in Phase 5)
 */
function DustParticles() {
  const count = 200;
  const mesh = useRef();
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 10 - 5;
      const speed = Math.random() * 0.02 + 0.01;
      temp.push({ x, y, z, speed });
    }
    return temp;
  }, []);

  useFrame(() => {
    // Determine global progress efficiently
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const progress = h > 0 ? window.scrollY / h : 0;
    
    // Scale out at the final UI phase
    const scale = mapRange(progress, 0.8, 1.0, 1, 0.01);
    
    particles.forEach((p, i) => {
      p.y += p.speed;
      if (p.y > 10) p.y = -10;
      
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#9795ff" transparent opacity={0.4} />
    </instancedMesh>
  );
}

// ... more phases
