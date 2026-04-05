import { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// Procedural Avatar Head
function AvatarHead({ mousePosition, scrollY }) {
  const headRef = useRef();
  const eyeLeftRef = useRef();
  const eyeRightRef = useRef();
  const irisLeftRef = useRef();
  const irisRightRef = useRef();
  const hairGroupRef = useRef();
  const bodyRef = useRef();

  const targetRot = useRef({ x: 0, y: 0 });
  const currentRot = useRef({ x: 0, y: 0 });
  const blinkTimer = useRef(0);
  const isBlinking = useRef(false);
  const breathTimer = useRef(0);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    // Target rotation from mouse
    targetRot.current.y = (mousePosition.x - 0.5) * 0.8;
    targetRot.current.x = -(mousePosition.y - 0.5) * 0.4;

    // Smooth lerp
    currentRot.current.x += (targetRot.current.x - currentRot.current.x) * 0.08;
    currentRot.current.y += (targetRot.current.y - currentRot.current.y) * 0.08;

    if (headRef.current) {
      headRef.current.rotation.x = currentRot.current.x;
      headRef.current.rotation.y = currentRot.current.y;
    }

    // Breathing
    breathTimer.current += delta;
    if (bodyRef.current) {
      bodyRef.current.position.y = -1.8 + Math.sin(breathTimer.current * 0.8) * 0.015;
      bodyRef.current.scale.y = 1 + Math.sin(breathTimer.current * 0.8) * 0.008;
    }

    // Blink
    blinkTimer.current += delta;
    if (blinkTimer.current > 3.5 + Math.random() * 2) {
      isBlinking.current = true;
      blinkTimer.current = 0;
    }

    if (eyeLeftRef.current && eyeRightRef.current) {
      if (isBlinking.current) {
        const blinkScale = Math.max(0.1, Math.abs(Math.sin((blinkTimer.current) * Math.PI * 5)));
        eyeLeftRef.current.scale.y = blinkScale;
        eyeRightRef.current.scale.y = blinkScale;
        if (blinkTimer.current > 0.15) isBlinking.current = false;
      } else {
        eyeLeftRef.current.scale.y += (1 - eyeLeftRef.current.scale.y) * 0.2;
        eyeRightRef.current.scale.y += (1 - eyeRightRef.current.scale.y) * 0.2;
      }

      // Iris follow mouse
      const irisOffsetX = (mousePosition.x - 0.5) * 0.06;
      const irisOffsetY = -(mousePosition.y - 0.5) * 0.04;
      if (irisLeftRef.current) {
        irisLeftRef.current.position.x += ((-0.22 + irisOffsetX) - irisLeftRef.current.position.x) * 0.1;
        irisLeftRef.current.position.y += ((0.12 + irisOffsetY) - irisLeftRef.current.position.y) * 0.1;
      }
      if (irisRightRef.current) {
        irisRightRef.current.position.x += ((0.22 + irisOffsetX) - irisRightRef.current.position.x) * 0.1;
        irisRightRef.current.position.y += ((0.12 + irisOffsetY) - irisRightRef.current.position.y) * 0.1;
      }
    }
  });

  // Skin color - wheatish/Indian tone
  const skinColor = new THREE.Color(0xC68B59);
  const skinDark = new THREE.Color(0xA0714A);
  const hairColor = new THREE.Color(0x1a0a00);
  const eyeWhite = new THREE.Color(0xffffff);
  const irisColor = new THREE.Color(0x3d2314);
  const lipColor = new THREE.Color(0x9B5B4A);

  return (
    <group ref={headRef} position={[0, 0.2, 0]}>
      {/* Neck */}
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.5, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshStandardMaterial color={skinColor} roughness={0.55} metalness={0.02} />
      </mesh>

      {/* Cheekbones subtle */}
      <mesh position={[-0.28, -0.05, 0.35]} scale={[0.18, 0.12, 0.1]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color={new THREE.Color(0xD4956A)} roughness={0.7} transparent opacity={0.3} />
      </mesh>
      <mesh position={[0.28, -0.05, 0.35]} scale={[0.18, 0.12, 0.1]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color={new THREE.Color(0xD4956A)} roughness={0.7} transparent opacity={0.3} />
      </mesh>

      {/* Forehead */}
      <mesh position={[0, 0.2, 0.3]} scale={[0.85, 0.5, 0.6]}>
        <sphereGeometry args={[0.52, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.5} />
      </mesh>

      {/* Eye sockets */}
      <mesh position={[-0.22, 0.1, 0.44]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={eyeWhite} roughness={0.1} />
      </mesh>
      <mesh position={[0.22, 0.1, 0.44]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={eyeWhite} roughness={0.1} />
      </mesh>

      {/* Irises */}
      <mesh ref={irisLeftRef} position={[-0.22, 0.12, 0.55]}>
        <circleGeometry args={[0.065, 32]} />
        <meshStandardMaterial color={irisColor} roughness={0.2} />
      </mesh>
      <mesh ref={irisRightRef} position={[0.22, 0.12, 0.55]}>
        <circleGeometry args={[0.065, 32]} />
        <meshStandardMaterial color={irisColor} roughness={0.2} />
      </mesh>

      {/* Pupils */}
      <mesh position={[-0.22, 0.12, 0.56]}>
        <circleGeometry args={[0.03, 32]} />
        <meshStandardMaterial color={new THREE.Color(0x000000)} />
      </mesh>
      <mesh position={[0.22, 0.12, 0.56]}>
        <circleGeometry args={[0.03, 32]} />
        <meshStandardMaterial color={new THREE.Color(0x000000)} />
      </mesh>

      {/* Eye highlights */}
      <mesh position={[-0.215, 0.135, 0.57]}>
        <circleGeometry args={[0.012, 16]} />
        <meshStandardMaterial color={new THREE.Color(0xffffff)} />
      </mesh>
      <mesh position={[0.225, 0.135, 0.57]}>
        <circleGeometry args={[0.012, 16]} />
        <meshStandardMaterial color={new THREE.Color(0xffffff)} />
      </mesh>

      {/* Eyelids (for blinking) */}
      <group ref={eyeLeftRef} position={[-0.22, 0.1, 0.455]}>
        <mesh>
          <capsuleGeometry args={[0.1, 0.04, 8, 16]} />
          <meshStandardMaterial color={skinColor} roughness={0.5} />
        </mesh>
      </group>
      <group ref={eyeRightRef} position={[0.22, 0.1, 0.455]}>
        <mesh>
          <capsuleGeometry args={[0.1, 0.04, 8, 16]} />
          <meshStandardMaterial color={skinColor} roughness={0.5} />
        </mesh>
      </group>

      {/* Eyebrows */}
      <mesh position={[-0.22, 0.26, 0.47]} rotation={[0, 0, 0.1]} scale={[1, 0.3, 0.5]}>
        <capsuleGeometry args={[0.1, 0.06, 4, 8]} />
        <meshStandardMaterial color={hairColor} roughness={0.8} />
      </mesh>
      <mesh position={[0.22, 0.26, 0.47]} rotation={[0, 0, -0.1]} scale={[1, 0.3, 0.5]}>
        <capsuleGeometry args={[0.1, 0.06, 4, 8]} />
        <meshStandardMaterial color={hairColor} roughness={0.8} />
      </mesh>

      {/* Nose */}
      <mesh position={[0, -0.04, 0.52]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={skinDark} roughness={0.6} />
      </mesh>
      <mesh position={[-0.07, -0.1, 0.49]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshStandardMaterial color={skinDark} roughness={0.6} />
      </mesh>
      <mesh position={[0.07, -0.1, 0.49]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshStandardMaterial color={skinDark} roughness={0.6} />
      </mesh>

      {/* Lips */}
      <mesh position={[0, -0.27, 0.48]} scale={[1.2, 0.5, 0.5]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={lipColor} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.33, 0.47]} scale={[1.1, 0.4, 0.5]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={new THREE.Color(0x8B4A3A)} roughness={0.4} />
      </mesh>

      {/* Chin */}
      <mesh position={[0, -0.45, 0.35]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.52, 0.0, 0.0]} scale={[0.08, 0.15, 0.08]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color={skinDark} roughness={0.6} />
      </mesh>
      <mesh position={[0.52, 0.0, 0.0]} scale={[0.08, 0.15, 0.08]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color={skinDark} roughness={0.6} />
      </mesh>

      {/* HAIR - Wavy mid-length */}
      <group ref={hairGroupRef}>
        {/* Top cap */}
        <mesh position={[0, 0.35, 0]}>
          <sphereGeometry args={[0.54, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
        {/* Side hair left */}
        <mesh position={[-0.42, -0.1, 0]} rotation={[0, 0.3, 0.2]}>
          <capsuleGeometry args={[0.12, 0.5, 8, 16]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
        {/* Side hair right */}
        <mesh position={[0.42, -0.1, 0]} rotation={[0, -0.3, -0.2]}>
          <capsuleGeometry args={[0.12, 0.5, 8, 16]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
        {/* Back hair */}
        <mesh position={[0, -0.2, -0.35]} rotation={[0.3, 0, 0]}>
          <capsuleGeometry args={[0.45, 0.4, 8, 16]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
        {/* Wave strands */}
        {[-0.25, -0.1, 0.1, 0.25].map((x, i) => (
          <mesh key={i} position={[x, -0.35, -0.3 + i * 0.02]} rotation={[0.4 + i * 0.05, 0, 0]}>
            <capsuleGeometry args={[0.055, 0.3, 4, 8]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
        ))}
        {/* Forehead wave */}
        <mesh position={[-0.1, 0.48, 0.25]} rotation={[-0.5, 0.2, 0.3]}>
          <capsuleGeometry args={[0.06, 0.2, 4, 8]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
      </group>

      {/* Subtle stubble */}
      <mesh position={[0, -0.36, 0.43]} scale={[0.9, 0.3, 0.4]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={new THREE.Color(0x2a1a10)} roughness={0.95} transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

// Body / shirt
function AvatarBody({ mousePosition }) {
  const bodyRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (bodyRef.current) {
      bodyRef.current.position.y = -1.8 + Math.sin(time * 0.8) * 0.015;
    }
  });

  return (
    <group ref={bodyRef} position={[0, -1.8, 0]}>
      {/* Torso - Dark techwear */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.42, 0.48, 1.1, 16]} />
        <meshStandardMaterial color={new THREE.Color(0x111111)} roughness={0.7} />
      </mesh>
      {/* Shirt collar */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.22, 0.25, 0.15, 16]} />
        <meshStandardMaterial color={new THREE.Color(0x1a1a1a)} roughness={0.6} />
      </mesh>
      {/* Shoulders */}
      <mesh position={[-0.52, 0.8, 0]} rotation={[0, 0, 0.3]}>
        <capsuleGeometry args={[0.18, 0.3, 8, 16]} />
        <meshStandardMaterial color={new THREE.Color(0x111111)} roughness={0.7} />
      </mesh>
      <mesh position={[0.52, 0.8, 0]} rotation={[0, 0, -0.3]}>
        <capsuleGeometry args={[0.18, 0.3, 8, 16]} />
        <meshStandardMaterial color={new THREE.Color(0x111111)} roughness={0.7} />
      </mesh>
    </group>
  );
}

// Floating orbs background
function FloatingOrbs() {
  const orbs = [
    { pos: [-2.5, 1.5, -2], color: '#2563eb', scale: 0.5, speed: 0.8 },
    { pos: [2.5, 0.5, -3], color: '#7c3aed', scale: 0.35, speed: 1.2 },
    { pos: [-1.5, -1.5, -2.5], color: '#06b6d4', scale: 0.25, speed: 1.0 },
    { pos: [1.8, 2, -2], color: '#8b5cf6', scale: 0.2, speed: 0.6 },
  ];

  return (
    <>
      {orbs.map((orb, i) => (
        <Float key={i} speed={orb.speed} floatIntensity={1.5} rotationIntensity={0.5}>
          <mesh position={orb.pos}>
            <sphereGeometry args={[orb.scale, 32, 32]} />
            <MeshDistortMaterial
              color={orb.color}
              roughness={0}
              metalness={0.1}
              transparent
              opacity={0.6}
              distort={0.4}
              speed={2}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

// Scene
function Scene({ mousePosition, scrollY }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow color="#ffffff" />
      <directionalLight position={[-5, 5, -5]} intensity={0.4} color="#6366f1" />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#2563eb" />
      <pointLight position={[0, -5, 5]} intensity={0.3} color="#7c3aed" />

      <FloatingOrbs />

      <Float speed={1.5} floatIntensity={0.3} rotationIntensity={0.1}>
        <AvatarHead mousePosition={mousePosition} scrollY={scrollY} />
        <AvatarBody mousePosition={mousePosition} />
      </Float>

      <Environment preset="city" />
    </>
  );
}

export default function Avatar3D({ scrollY }) {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
      style={{ width: '100%', height: '100%' }}
    >
      <Canvas
        camera={{ position: [0, 0.2, 3.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene mousePosition={mousePosition} scrollY={scrollY} />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}