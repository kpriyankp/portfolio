import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_PATH_POINTS, CAMERA_LOOK_AT_POINTS } from '@/lib/constants';

interface CameraRigProps {
  scrollProgress: number;
  sectionIndex: number;
}

export default function CameraRig({ scrollProgress }: CameraRigProps) {
  const { camera } = useThree();
  const currentPosition = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3());
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  // Create smooth spline curves from control points
  const positionCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(CAMERA_PATH_POINTS, false, 'catmullrom', 0.5);
  }, []);

  const lookAtCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(CAMERA_LOOK_AT_POINTS, false, 'catmullrom', 0.5);
  }, []);

  useFrame((_, delta) => {
    // Get target position and look-at from spline based on scroll progress
    positionCurve.getPoint(scrollProgress, targetPosition.current);
    lookAtCurve.getPoint(scrollProgress, targetLookAt.current);

    // Smooth interpolation for camera movement
    const smoothing = 1 - Math.pow(0.001, delta);
    
    currentPosition.current.lerp(targetPosition.current, smoothing);
    currentLookAt.current.lerp(targetLookAt.current, smoothing);

    // Apply to camera
    camera.position.copy(currentPosition.current);
    camera.lookAt(currentLookAt.current);

    // Add subtle floating motion
    const time = Date.now() * 0.001;
    camera.position.y += Math.sin(time * 0.5) * 0.05;
    camera.position.x += Math.cos(time * 0.3) * 0.03;
  });

  return null;
}
