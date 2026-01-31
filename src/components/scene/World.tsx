import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, Sparkles } from '@react-three/drei';
import { THREE_COLORS, PERFORMANCE, NEON_COLORS } from '@/lib/constants';

interface WorldProps {
  scrollProgress: number;
  sectionIndex: number;
}

// Floating Island component
function FloatingIsland({ 
  position, 
  color, 
  scale = 1,
  rotationSpeed = 0.1 
}: { 
  position: [number, number, number]; 
  color: THREE.Color;
  scale?: number;
  rotationSpeed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed * 0.01;
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={position}>
        {/* Main platform */}
        <mesh ref={meshRef} scale={scale}>
          <cylinderGeometry args={[2, 2.5, 0.5, 8]} />
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.8}
            roughness={0.3}
            emissive={color}
            emissiveIntensity={0.1}
          />
        </mesh>
        
        {/* Glow ring */}
        <mesh ref={glowRef} position={[0, 0.1, 0]} scale={scale}>
          <torusGeometry args={[2.2, 0.05, 16, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.8} />
        </mesh>
        
        {/* Neon edge lights */}
        <mesh position={[0, 0.26, 0]} scale={scale}>
          <ringGeometry args={[1.9, 2.1, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

// Data Pipeline tube
function DataPipeline({ 
  start, 
  end, 
  color 
}: { 
  start: THREE.Vector3; 
  end: THREE.Vector3; 
  color: string;
}) {
  const tubeRef = useRef<THREE.Mesh>(null);
  
  const curve = useMemo(() => {
    const mid = new THREE.Vector3().lerpVectors(start, end, 0.5);
    mid.y += 3; // Arc upward
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [start, end]);

  const geometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 32, 0.05, 8, false);
  }, [curve]);

  useFrame((state) => {
    if (tubeRef.current) {
      const material = tubeRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.4 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
    }
  });

  return (
    <mesh ref={tubeRef} geometry={geometry}>
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
}

// Holographic Display
function HolographicDisplay({ 
  position, 
  rotation = [0, 0, 0],
  color 
}: { 
  position: [number, number, number]; 
  rotation?: [number, number, number];
  color: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Screen */}
      <mesh ref={screenRef}>
        <planeGeometry args={[3, 2]} />
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.3} 
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Frame */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(3, 2)]} />
        <lineBasicMaterial color={color} />
      </lineSegments>
      
      {/* Scanlines effect */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, -0.8 + i * 0.2, 0.01]}>
          <planeGeometry args={[2.8, 0.02]} />
          <meshBasicMaterial color={color} transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

// Orbiting Node (for skills section)
function OrbitingNode({ 
  radius, 
  speed, 
  offset,
  color,
  size = 0.15 
}: { 
  radius: number;
  speed: number;
  offset: number;
  color: string;
  size?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed + offset;
      meshRef.current.position.x = Math.cos(t) * radius;
      meshRef.current.position.z = Math.sin(t) * radius;
      meshRef.current.position.y = Math.sin(t * 2) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

// City Buildings (procedural)
function CityBuildings() {
  const buildings = useMemo(() => {
    const items = [];
    for (let i = 0; i < 40; i++) {
      const x = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100 - 20;
      const height = 2 + Math.random() * 8;
      const width = 0.5 + Math.random() * 1.5;
      
      // Skip buildings too close to the camera path
      if (Math.abs(x) < 5 && z > -35 && z < 25) continue;
      
      items.push({ x, z, height, width, id: i });
    }
    return items;
  }, []);

  return (
    <group>
      {buildings.map((b) => (
        <group key={b.id} position={[b.x, b.height / 2 - 5, b.z]}>
          <mesh>
            <boxGeometry args={[b.width, b.height, b.width]} />
            <meshStandardMaterial
              color="#0a0a15"
              metalness={0.9}
              roughness={0.2}
              emissive={b.id % 3 === 0 ? THREE_COLORS.cyan : b.id % 3 === 1 ? THREE_COLORS.magenta : THREE_COLORS.orange}
              emissiveIntensity={0.05}
            />
          </mesh>
          {/* Window lights */}
          {Array.from({ length: Math.floor(b.height / 0.8) }).map((_, i) => (
            <mesh key={i} position={[b.width / 2 + 0.01, -b.height / 2 + 0.5 + i * 0.8, 0]}>
              <planeGeometry args={[0.01, 0.3]} />
              <meshBasicMaterial 
                color={Math.random() > 0.5 ? NEON_COLORS.cyan : NEON_COLORS.orange} 
                transparent 
                opacity={Math.random() * 0.5 + 0.3}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// Main World Component
export default function World({ scrollProgress, sectionIndex }: WorldProps) {
  const worldRef = useRef<THREE.Group>(null);
  
  // Determine particle count based on device
  const particleCount = useMemo(() => {
    if (typeof window === 'undefined') return PERFORMANCE.particleCountMobile;
    return window.innerWidth < 768 ? PERFORMANCE.particleCountMobile : PERFORMANCE.particleCount;
  }, []);

  return (
    <group ref={worldRef}>
      {/* Star particles background */}
      <Sparkles
        count={particleCount}
        scale={100}
        size={2}
        speed={0.3}
        color={THREE_COLORS.cyan}
      />
      
      {/* Additional colored particles */}
      <Sparkles
        count={particleCount / 2}
        scale={80}
        size={1.5}
        speed={0.2}
        color={THREE_COLORS.magenta}
      />

      {/* Floating Islands for each section */}
      <FloatingIsland position={[0, -2, 15]} color={THREE_COLORS.cyan} scale={1.5} />
      <FloatingIsland position={[-10, 0, 8]} color={THREE_COLORS.magenta} scale={1.2} />
      <FloatingIsland position={[5, 3, -2]} color={THREE_COLORS.orange} scale={1.3} />
      <FloatingIsland position={[12, 1, -12]} color={THREE_COLORS.purple} scale={1.4} />
      <FloatingIsland position={[-8, -1, -22]} color={THREE_COLORS.green} scale={1.2} />
      <FloatingIsland position={[0, -3, -32]} color={THREE_COLORS.cyan} scale={1.6} />

      {/* Data Pipelines connecting islands */}
      <DataPipeline
        start={new THREE.Vector3(0, -2, 15)}
        end={new THREE.Vector3(-10, 0, 8)}
        color={NEON_COLORS.cyan}
      />
      <DataPipeline
        start={new THREE.Vector3(-10, 0, 8)}
        end={new THREE.Vector3(5, 3, -2)}
        color={NEON_COLORS.magenta}
      />
      <DataPipeline
        start={new THREE.Vector3(5, 3, -2)}
        end={new THREE.Vector3(12, 1, -12)}
        color={NEON_COLORS.orange}
      />
      <DataPipeline
        start={new THREE.Vector3(12, 1, -12)}
        end={new THREE.Vector3(-8, -1, -22)}
        color={NEON_COLORS.purple}
      />
      <DataPipeline
        start={new THREE.Vector3(-8, -1, -22)}
        end={new THREE.Vector3(0, -3, -32)}
        color={NEON_COLORS.cyan}
      />

      {/* Holographic Displays */}
      <HolographicDisplay position={[-12, 3, 5]} rotation={[0, 0.5, 0]} color={NEON_COLORS.cyan} />
      <HolographicDisplay position={[8, 5, -5]} rotation={[0, -0.3, 0]} color={NEON_COLORS.magenta} />
      <HolographicDisplay position={[15, 3, -15]} rotation={[0, -0.8, 0]} color={NEON_COLORS.orange} />
      <HolographicDisplay position={[-10, 2, -25]} rotation={[0, 0.6, 0]} color={NEON_COLORS.green} />

      {/* Orbiting Skill Nodes around Skills section island */}
      <group position={[-8, 0, -22]}>
        {[...Array(8)].map((_, i) => (
          <OrbitingNode
            key={i}
            radius={3 + (i % 3)}
            speed={0.3 + i * 0.1}
            offset={i * (Math.PI / 4)}
            color={i % 3 === 0 ? NEON_COLORS.cyan : i % 3 === 1 ? NEON_COLORS.magenta : NEON_COLORS.orange}
            size={0.1 + (i % 3) * 0.05}
          />
        ))}
      </group>

      {/* City backdrop */}
      <CityBuildings />

      {/* Ground plane with grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -8, -10]}>
        <planeGeometry args={[200, 200, 50, 50]} />
        <meshBasicMaterial 
          color="#0a0a15" 
          wireframe 
          transparent 
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}
