import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { horizonFragment, horizonVertex } from "./shaders";
import { sceneState } from "../../lib/scene-state";

/**
 * Infinite architectural wireframe contour terrain beneath the camera spline.
 */
export function HorizonFloor() {
  const material = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLineColor: { value: new THREE.Color("#7a3a18") },
      uGlowColor: { value: new THREE.Color("#F0A76D") },
    }),
    [],
  );

  useFrame((state) => {
    if (material.current && !sceneState.reducedMotion) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, -4.1, -28]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[54, 92, 96, 140]} />
      <shaderMaterial
        ref={material}
        vertexShader={horizonVertex}
        fragmentShader={horizonFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

