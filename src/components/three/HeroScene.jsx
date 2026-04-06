import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Sparkles, useGLTF } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return outMin + (outMax - outMin) * clamp((value - inMin) / (inMax - inMin), 0, 1);
};
const lerp = (start, end, amt) => (1 - amt) * start + amt * end;
const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function ShipInCloudsSequence({ progressRef }) {
  const { camera, pointer } = useThree();
  const { nodes, materials } = useGLTF('/models/ship_in_clouds.glb');

  const shipRef = useRef();
  const fgCloud1Ref = useRef();
  const fgCloud2Ref = useRef();
  const bgCloudRef = useRef();

  useFrame((state) => {
    const progress = progressRef.current || 0;
    const time = state.clock.elapsedTime;

    // 1. POINTER SWIVELS THE SHIP ONLY
    if (shipRef.current) {
      // Swivel (Pitch and Yaw) slightly based on pointer. No shifting/floating.
      // Since Ship is scaled up 5x, subtle rotation looks grand.
      shipRef.current.rotation.y = lerp(shipRef.current.rotation.y, pointer.x * 0.1, 0.05);
      shipRef.current.rotation.x = lerp(shipRef.current.rotation.x, -pointer.y * 0.1, 0.05);
    }

    // 2. SCROLL CAUSES CLOUDS TO COVER THE SHIP
    if (fgCloud1Ref.current) {
      // Move inward (right) and slightly up to engulf the ship
      const scrollX = mapRange(progress, 0, 1, 0, 450);
      const scrollY = mapRange(progress, 0, 1, 0, 150);

      fgCloud1Ref.current.position.x = lerp(fgCloud1Ref.current.position.x, scrollX, 0.05);
      fgCloud1Ref.current.position.y = lerp(fgCloud1Ref.current.position.y, scrollY + (Math.cos(time * 0.5) * 15), 0.05);
    }

    if (fgCloud2Ref.current) {
      // Move inward (left) and slightly up to engulf the ship
      const scrollX = -mapRange(progress, 0, 1, 0, 450);
      const scrollY = mapRange(progress, 0, 1, 0, 150);

      fgCloud2Ref.current.position.x = lerp(fgCloud2Ref.current.position.x, scrollX, 0.05);
      fgCloud2Ref.current.position.y = lerp(fgCloud2Ref.current.position.y, scrollY + (Math.sin(time * 0.6) * 15), 0.05);
    }

    if (bgCloudRef.current) {
      // Background parallax tilt
      const scrollY = mapRange(progress, 0, 1, 0, 30);
      bgCloudRef.current.position.y = lerp(bgCloudRef.current.position.y, scrollY, 0.05);
    }
  });

  return (
    // Raised the diorama to center the portal, and slightly scaled up
    <group position={[0, 0.4, 0]} scale={2.0}>
      <ambientLight intensity={1.5} color="#ffffff" />
      <directionalLight position={[-10, 5, 5]} intensity={1.0} color="#ffffff" />

      {/* Preserve Original Diorama Scaling Matrix */}
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.003}>
        <group rotation={[Math.PI / 2, 0, 0]}>

          <group ref={bgCloudRef}>
            {/* RESTORED ARTISTS HAND-PAINTED BACKGROUND SHELL TEXTURE */}
            <mesh geometry={nodes.Cloud_Poly_Poly_0.geometry} material={materials.Poly} />
            <mesh geometry={nodes.Cloud_2_Cloud_2_0.geometry} material={materials.Cloud_2} position={[333.052, -63.933, -1541.733]} rotation={[-2.901, 0.214, -1.167]} scale={1.5} />
          </group>

          {/* MASSIVELY SCALE SHIP (35x) FOR PROMINENCE */}
          <group ref={shipRef} scale={35}>
            <mesh geometry={nodes.Boot_Finaal_1_Boot_Finaal_0.geometry} material={materials.Boot_Finaal} position={[7.534 / 35, -7.801 / 35, -688.476 / 35]} rotation={[0, -0.6, 0]} />
          </group>

          <group ref={fgCloud1Ref}>
            <mesh geometry={nodes.Cloud_1_Cloud_1_0.geometry} material={materials.Cloud_1} position={[-102.342, -152.023, -1209.99]} rotation={[1.917, 0.433, 0.911]} scale={1.5} />
          </group>
          <group ref={fgCloud2Ref}>
            <mesh geometry={nodes.Cloud_3_Cloud_3_0.geometry} material={materials.Cloud_3} position={[339.375, -70.968, -1571.745]} rotation={[2.892, -1.308, 3.083]} scale={1.189} />
          </group>

        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/models/ship_in_clouds.glb');

// GSAP Injection Gateway
export default function HeroScene() {
  const [hasWebGL, setHasWebGL] = useState(true);
  const gsapProgress = useRef(0);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }
  }, []);

  // Set up GSAP ScrollTrigger controlling deep 5000px depth
  useEffect(() => {
    if (!hasWebGL) return;

    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#home',
        start: 'top top',
        end: '+=5000',
        pin: true,
        scrub: 1, // Fluid scrub interpolation
        onUpdate: (self) => {
          gsapProgress.current = self.progress;
        }
      });
    });

    return () => ctx.revert();
  }, [hasWebGL]);

  if (!hasWebGL) {
    return <div className="absolute inset-0 bg-transparent z-0" />;
  }

  return (
    // The Diorama acts as the unconditional background to the entire page
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, -1], fov: 35 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <EffectComposer disableNormalPass>
          {/* Subtle bloom to enhance the artist's core lit elements */}
          <Bloom
            luminanceThreshold={0.8}
            mipmapBlur
            intensity={0.4}
            radius={0.4}
          />
        </EffectComposer>

        {/* Ambient dust matching the painting */}
        <Sparkles count={300} scale={20} size={1} speed={0.1} opacity={0.4} color="#ffffff" />

        <Suspense fallback={null}>
          <ShipInCloudsSequence progressRef={gsapProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
