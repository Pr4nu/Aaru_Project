import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

export default function FloatingCard({ position = [0, 0, 0], scale = 1, scrollProgress = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3 + scrollProgress * Math.PI * 2 + state.pointer.x * 0.8;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1 - 0.2 + scrollProgress * 0.5 - state.pointer.y * 0.8;
      // Scroll moves the card downwards and left (parallax)
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.6 + 1) * 0.2 - (scrollProgress * 4.0);
      meshRef.current.position.x = position[0] - (scrollProgress * 2.5);
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={[scale, scale, scale]} castShadow>
      <RoundedBox args={[2.4, 1.5, 0.05]} radius={0.1} smoothness={4}>
        <meshPhysicalMaterial
          color="#4a40e0"
          metalness={0.3}
          roughness={0.2}
          transmission={0.4}
          thickness={0.5}
          ior={1.5}
          envMapIntensity={1}
        />
      </RoundedBox>
    </mesh>
  );
}
