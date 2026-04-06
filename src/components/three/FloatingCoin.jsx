import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';

export default function FloatingCoin({ position = [0, 0, 0], scale = 1, scrollProgress = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      // Rotate over time + heavily influenced by scroll
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5 + scrollProgress * Math.PI * 4 + state.pointer.x * 1.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2 + scrollProgress * Math.PI - state.pointer.y * 0.5;
      
      // Scroll moves the coin upwards (parallax effect) + float effect
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3 + (scrollProgress * 4.5);
      meshRef.current.position.x = position[0] + (scrollProgress * 2.0);
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={[scale, scale, scale]} castShadow>
      <cylinderGeometry args={[1, 1, 0.15, 64]} />
      <meshStandardMaterial
        color="#FFDF00"
        metalness={1.0}
        roughness={0.15}
        envMapIntensity={2.5}
      />
    </mesh>
  );
}
