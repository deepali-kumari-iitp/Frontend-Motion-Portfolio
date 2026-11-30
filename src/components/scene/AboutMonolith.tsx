import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, Html, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { sceneState } from "../../lib/scene-state";

/**
 * Chamber 01 — IIT Patna 3D Portrait Monolith (z = -10.5):
 * Maps Deepali's portrait (532x1024) onto a beveled obsidian-and-copper gallery
 * monolith using UV cropping aligned to the upper-body portrait zone, encircled
 * by 3 orbital principle rings.
 */
export function AboutMonolith({ exploreMode }: { exploreMode: boolean }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const portraitTex = useTexture("/images/deepali-portrait.jpg");

  useEffect(() => {
    portraitTex.colorSpace = THREE.SRGBColorSpace;
    // Portrait image is 532x1024 (aspect 0.5195). Frame is 4:5 (aspect 0.80).
    // Crop to upper ~65% so face/shoulders center cleanly and floor tiles stay excluded.
    portraitTex.repeat.set(1, 0.64);
    portraitTex.offset.set(0, 0.33);
    portraitTex.needsUpdate = true;
  }, [portraitTex]);

  useFrame((state, delta) => {
    if (sceneState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.35) * 0.28 + sceneState.pointerX * 0.14;
      group.current.position.y = 0.15 + Math.sin(t * 0.7) * 0.08;
    }

    rings.current.forEach((ring, i) => {
      if (!ring) return;
      const idxStr = String(i + 1).padStart(2, "0");
      const active = sceneState.hoveredPrincipleIndex === idxStr;
      ring.rotation.z += delta * (active ? 0.9 : 0.16 * (i % 2 === 0 ? 1 : -1));
      const targetScale = active ? 1.12 : 1.0;
      ring.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 6));
    });
  });

  return (
    <group ref={group} position={[-1.45, 0.15, -10.5]}>
      {/* Dark obsidian monolith chassis */}
      <mesh>
        <boxGeometry args={[1.68, 2.1, 0.14]} />
        <meshPhysicalMaterial
          color="#120b08"
          metalness={0.92}
          roughness={0.16}
          clearcoat={1}
          emissive="#B85C27"
          emissiveIntensity={0.08}
        />
        <Edges threshold={12} color="#D98242" />
      </mesh>

      {/* Portrait gallery plane mounted slightly proud of front face */}
      <mesh position={[0, 0, 0.075]}>
        <planeGeometry args={[1.52, 1.92]} />
        <meshBasicMaterial map={portraitTex} toneMapped={false} />
      </mesh>

      {/* Rear copper emblem geometry for 360-degree Explore 3D inspection */}
      <mesh position={[0, 0, -0.09]} rotation={[0, Math.PI, 0]} scale={0.58}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#D98242" wireframe transparent opacity={0.4} />
      </mesh>

      {/* 3 Principle Rings orbiting the portrait monolith */}
      {[1.55, 1.92, 2.28].map((radius, i) => (
        <mesh
          key={radius}
          ref={(el) => {
            rings.current[i] = el;
          }}
          rotation={[Math.PI / 2.6 + i * 0.42, i * 0.45, 0]}
        >
          <torusGeometry args={[radius, 0.006, 8, 128]} />
          <meshBasicMaterial
            color={i === 1 ? "#F5EDE4" : "#D98242"}
            transparent
            opacity={0.44 - i * 0.08}
          />
        </mesh>
      ))}

      {exploreMode && (
        <Html position={[0, 1.55, 0]} center distanceFactor={10}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-warm/45 bg-ink/90 px-3 py-1 font-mono text-[10px] tracking-widest text-cream backdrop-blur-md">
            DEEPALI KUMARI · IIT PATNA · 9.0 CPI
          </div>
        </Html>
      )}
    </group>
  );
}
