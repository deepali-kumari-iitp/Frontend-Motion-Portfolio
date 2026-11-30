import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, Html } from "@react-three/drei";
import * as THREE from "three";
import { sceneState } from "../../lib/scene-state";

/**
 * Chamber 05 — Recognition Crystal Array (z = -50):
 * Five faceted obsidian & ember-bronze polyhedra representing Flipkart GRiD 8.0,
 * OpenCode'25 (#40, 27+ PRs), SSoC'26, Winter of Code, and GSSoC.
 */
export function TrophyField({ exploreMode }: { exploreMode: boolean }) {
  const group = useRef<THREE.Group>(null);
  const crystals = useRef<(THREE.Mesh | null)[]>([]);

  const items = useMemo(
    () => [
      { pos: [0, 0.25, 0] as [number, number, number], size: 0.72, label: "Flipkart GRiD 8.0" },
      { pos: [-1.85, 0.65, -0.5] as [number, number, number], size: 0.48, label: "OpenCode'25 #40" },
      { pos: [1.85, -0.35, -0.3] as [number, number, number], size: 0.44, label: "SSoC 2026" },
      { pos: [-1.25, -0.95, 0.6] as [number, number, number], size: 0.38, label: "Winter of Code" },
      { pos: [1.35, 0.95, 0.4] as [number, number, number], size: 0.36, label: "GSSoC" },
    ],
    [],
  );

  useFrame((state, delta) => {
    if (sceneState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
    }
    crystals.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.y += delta * (0.25 + i * 0.05);
      mesh.rotation.x += delta * 0.12;
      mesh.position.y = items[i].pos[1] + Math.sin(t * 0.8 + i * 1.1) * 0.08;
    });
  });

  return (
    <group ref={group} position={[0, 0.1, -50]}>
      {items.map((item, i) => (
        <mesh
          key={item.label}
          position={item.pos}
          ref={(el) => {
            crystals.current[i] = el;
          }}
        >
          <dodecahedronGeometry args={[item.size, 0]} />
          <meshPhysicalMaterial
            color="#190e09"
            metalness={0.92}
            roughness={0.16}
            clearcoat={1}
            emissive="#B85C27"
            emissiveIntensity={i === 0 ? 0.3 : 0.14}
          />
          <Edges threshold={14} color={i === 0 ? "#F0A76D" : "#D98242"} />
          {exploreMode && (
            <Html position={[0, item.size + 0.35, 0]} center distanceFactor={11}>
              <span className="pointer-events-none whitespace-nowrap rounded-full border border-cream/20 bg-ink/85 px-2.5 py-0.5 font-mono text-[9px] text-cream">
                {item.label}
              </span>
            </Html>
          )}
        </mesh>
      ))}

      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.0045, 6, 140]} />
        <meshBasicMaterial color="#F0A76D" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}
