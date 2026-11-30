import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { sceneState } from "../../lib/scene-state";

/**
 * Chamber 04 — Helical Chronology Spine (z = -41):
 * Twin braided copper/cream splines with 4 rotating milestone rings representing
 * KrisLuxEco, She Safe, Dynamisers Solutions, and GameHub (WoC).
 */
export function TimelineHelix({ exploreMode }: { exploreMode: boolean }) {
  const group = useRef<THREE.Group>(null);

  const { geomA, geomB, milestones } = useMemo(() => {
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    const steps = 64;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 3.2;
      const y = (t - 0.5) * 4.4;
      const r = 1.15;
      ptsA.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      ptsB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r));
    }

    const curveA = new THREE.CatmullRomCurve3(ptsA);
    const curveB = new THREE.CatmullRomCurve3(ptsB);

    const geomA = new THREE.TubeGeometry(curveA, 96, 0.014, 8, false);
    const geomB = new THREE.TubeGeometry(curveB, 96, 0.01, 8, false);

    const milestones = [
      { label: "KrisLuxEco", y: 1.5 },
      { label: "She Safe", y: 0.5 },
      { label: "Dynamisers", y: -0.5 },
      { label: "GameHub · WoC", y: -1.5 },
    ];

    return { geomA, geomB, milestones };
  }, []);

  useFrame((_, delta) => {
    if (sceneState.reducedMotion || !group.current) return;
    group.current.rotation.y += delta * 0.16;
  });

  return (
    <group ref={group} position={[0, 0.1, -41]} rotation={[0.1, 0, 0.16]}>
      <mesh geometry={geomA}>
        <meshStandardMaterial color="#D98242" emissive="#B85C27" emissiveIntensity={0.6} metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh geometry={geomB}>
        <meshBasicMaterial color="#F5EDE4" transparent opacity={0.35} />
      </mesh>

      {milestones.map((m, i) => (
        <group key={m.label} position={[0, m.y, 0]} rotation={[Math.PI / 2, i * 0.4, 0]}>
          <mesh>
            <torusGeometry args={[1.38 - i * 0.05, 0.008, 8, 96]} />
            <meshBasicMaterial color={i === 0 ? "#F0A76D" : "#D98242"} transparent opacity={0.48} />
          </mesh>
          {exploreMode && (
            <Html position={[1.65, 0, 0]} center distanceFactor={11}>
              <span className="pointer-events-none whitespace-nowrap rounded bg-ink/85 px-2 py-0.5 font-mono text-[9px] text-cream border border-warm/30">
                {m.label}
              </span>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}
