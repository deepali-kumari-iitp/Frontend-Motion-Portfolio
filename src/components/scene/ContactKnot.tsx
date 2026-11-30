import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "../../lib/scene-state";

/**
 * Chamber 06 — Harmonic Signal Beacon (z = -59):
 * Luminous double-layered torus knot with radiating copper signal rings.
 */
export function ContactKnot() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const pulseRing = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (sceneState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.14;
      group.current.rotation.x = 0.2 + Math.sin(t * 0.25) * 0.18;
    }
    if (shell.current) {
      const s = 1.06 + Math.sin(t * 0.85) * 0.035;
      shell.current.scale.setScalar(s);
    }
    if (pulseRing.current) {
      const cycle = (t * 0.35) % 1;
      pulseRing.current.scale.setScalar(1 + cycle * 2.2);
      const mat = pulseRing.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.42;
    }
  });

  return (
    <group ref={group} position={[0, 0, -59]} scale={1.15}>
      <mesh>
        <torusKnotGeometry args={[1.5, 0.038, 240, 20, 2, 3]} />
        <meshStandardMaterial
          color="#D98242"
          emissive="#B85C27"
          emissiveIntensity={1.65}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      <mesh ref={shell} scale={1.06}>
        <torusKnotGeometry args={[1.5, 0.068, 120, 10, 2, 3]} />
        <meshBasicMaterial
          color="#F0A76D"
          wireframe
          transparent
          opacity={0.11}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={pulseRing}>
        <torusGeometry args={[1.65, 0.007, 6, 120]} />
        <meshBasicMaterial
          color="#F0A76D"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh scale={7}>
        <circleGeometry args={[1, 48]} />
        <meshBasicMaterial
          color="#B85C27"
          transparent
          opacity={0.055}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
