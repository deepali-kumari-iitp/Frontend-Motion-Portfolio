import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "../../lib/scene-state";

/**
 * Concentric structural rings receding along the entire Z-axis corridor.
 */
export function Tunnel({ count = 32 }: { count?: number }) {
  const rings = useRef<(THREE.Mesh | null)[]>([]);

  const ringData = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        z: 8 - i * 2.35,
        radius: 4.55 - (i % 5) * 0.24 + Math.sin(i * 1.6) * 0.32,
        opacity: 0.08 + (i % 4) * 0.022,
        speed: (i % 2 === 0 ? 1 : -1) * (0.02 + (i % 3) * 0.012),
        rotation: (i / count) * Math.PI,
      })),
    [count],
  );

  useFrame((state, delta) => {
    if (sceneState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    rings.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.z += delta * ringData[i].speed;
      const breathe = 1 + Math.sin(t * 0.5 + i * 0.5) * 0.018;
      mesh.scale.set(breathe, breathe, 1);
    });
  });

  return (
    <group position={[0, 0, -26]}>
      {ringData.map((ring, i) => (
        <mesh
          key={i}
          ref={(el) => {
            rings.current[i] = el;
          }}
          position={[0, 0, ring.z]}
          rotation={[0, 0, ring.rotation]}
        >
          <torusGeometry args={[ring.radius, 0.004, 4, 128]} />
          <meshBasicMaterial
            color={i % 6 === 0 ? "#F5EDE4" : "#C9713A"}
            transparent
            opacity={ring.opacity}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Structural axial rails tying all 7 chambers together */}
      {Array.from({ length: 4 }, (_, i) => {
        const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <mesh
            key={`rail-${i}`}
            position={[Math.cos(angle) * 4.7, Math.sin(angle) * 4.7, -34]}
            rotation={[Math.PI / 2, 0, angle]}
          >
            <cylinderGeometry args={[0.0024, 0.0024, 86, 4]} />
            <meshBasicMaterial color="#B85C27" transparent opacity={0.16} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
}
