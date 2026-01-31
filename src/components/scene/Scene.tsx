import { Canvas } from '@react-three/fiber';
import { Suspense, useMemo } from 'react';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import World from './World';
import CameraRig from './CameraRig';
import { THREE_COLORS, PERFORMANCE } from '@/lib/constants';

interface SceneProps {
  scrollProgress: number;
  sectionIndex: number;
}

export default function Scene({ scrollProgress, sectionIndex }: SceneProps) {
  // Adaptive DPR based on device
  const dpr = useMemo(() => {
    if (typeof window === 'undefined') return PERFORMANCE.minDpr;
    const isMobile = window.innerWidth < 768;
    return isMobile ? PERFORMANCE.minDpr : Math.min(window.devicePixelRatio, PERFORMANCE.maxDpr);
  }, []);

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={dpr}
        camera={{ fov: 60, near: 0.1, far: 1000 }}
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={[THREE_COLORS.background]} />
        
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.15} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color={THREE_COLORS.cyan} />
          <pointLight position={[-10, 5, -10]} intensity={0.3} color={THREE_COLORS.magenta} />
          <pointLight position={[0, -10, 0]} intensity={0.2} color={THREE_COLORS.orange} />
          
          {/* Fog for depth */}
          <fog attach="fog" args={['#0a0a12', 15, 80]} />
          
          {/* Camera controller */}
          <CameraRig scrollProgress={scrollProgress} sectionIndex={sectionIndex} />
          
          {/* 3D World */}
          <World scrollProgress={scrollProgress} sectionIndex={sectionIndex} />
          
          {/* Post-processing effects */}
          <EffectComposer>
            <Bloom
              intensity={0.8}
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
            <Noise
              opacity={0.02}
              blendFunction={BlendFunction.OVERLAY}
            />
            <Vignette
              offset={0.3}
              darkness={0.6}
              blendFunction={BlendFunction.NORMAL}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
