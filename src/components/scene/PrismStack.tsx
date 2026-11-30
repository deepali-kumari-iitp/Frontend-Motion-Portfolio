import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Edges, Html } from "@react-three/drei";
import { sceneState } from "../../lib/scene-state";

const RELICS = [
  { id: "cardiovision", label: "01 CardioVision 3D" },
  { id: "typeup", label: "02 TYPEUP" },
  { id: "aegis", label: "03 AEGIS" },
  { id: "aurashield", label: "04 AuraShield AI" },
];

/**
 * Chamber 03 — Architectural Relic Vault (z = -31):
 * Four obsidian & hammered-copper monolith slabs synchronized to the
 * currently inspected flagship project.
 */
export function PrismStack({ exploreMode }: { exploreMode: boolean }) {
  const group = useRef<THREE.Group>(null);
  const plates = useRef<(THREE.Group | null)[]>([]);
  const materials = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);

  const slabs = useMemo(
    () =>
      RELICS.map((r, i) => ({
        ...r,
        y: (i - 1.5) * 0.78,
        z: i * 0.22,
        rotation: (i % 2 === 0 ? 1 : -1) * (0.16 + i * 0.04),
        width: 3.35 - i * 0.14,
        depth: 2.25 - i * 0.1,
      })),
    [],
  );

  useFrame((state, delta) => {
    if (sceneState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = -0.3 + Math.sin(t * 0.18) * 0.16;
      group.current.rotation.z = 0.04 + Math.sin(t * 0.11) * 0.035;
    }

    plates.current.forEach((plate, i) => {
      if (!plate) return;
      const active = sceneState.selectedProjectId === slabs[i].id;
      plate.rotation.z += delta * (active ? 0.14 : i % 2 === 0 ? 0.03 : -0.025);
      const targetScale = active ? 1.12 : 0.96;
      const targetX = active ? 0.45 : 0;
      plate.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 5));
      plate.position.x = THREE.MathUtils.lerp(plate.position.x, targetX, Math.min(1, delta * 5));
      plate.position.y = slabs[i].y + Math.sin(t * 0.55 + i * 0.85) * 0.05;
      const mat = materials.current[i];
      if (mat) {
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, active ? 0.35 : 0.06, Math.min(1, delta * 6));
      }
    });
  });

  return (
    <group ref={group} position={[0, 0.05, -31]}>
      {slabs.map((slab, i) => {
        return (
          <group
            key={slab.id}
            position={[0, slab.y, slab.z]}
            rotation={[0, 0, slab.rotation]}
            ref={(el) => {
              plates.current[i] = el;
            }}
          >
            <mesh>
              <boxGeometry args={[slab.width, 0.055, slab.depth]} />
              <meshPhysicalMaterial
                ref={(el) => {
                  materials.current[i] = el;
                }}
                color="#140c08"
                metalness={0.92}
                roughness={0.22}
                clearcoat={0.8}
                emissive="#D98242"
                emissiveIntensity={0.08}
              />
              <Edges threshold={15} color="#D98242" />
            </mesh>
          </group>
        );
      })}

      <mesh position={[0, 0, -1.5]} scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#B85C27" wireframe transparent opacity={0.13} />
      </mesh>

      {exploreMode && (
        <Html position={[0, 2.3, 0]} center distanceFactor={11}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-warm/40 bg-ink/85 px-3 py-1 font-mono text-[10px] tracking-widest text-cream backdrop-blur-md">
            4 FLAGSHIP RELICS · 13 SYSTEMS
          </div>
        </Html>
      )}

      <pointLight color="#D98242" intensity={18} distance={10} decay={2} position={[2, 1.5, 2]} />
    </group>
  );
}
