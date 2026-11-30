import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { skillGroups } from "../../data/content";
import { sceneState } from "../../lib/scene-state";

/**
 * Chamber 02 — Interactive Neural Skills Constellation (z = -20.5):
 * Maps every technology across the 7 skill categories onto a Fibonacci sphere.
 * Synchronizes bidirectionally with Skills section hover states.
 */
export function SkillsCloud({ exploreMode }: { exploreMode: boolean }) {
  const group = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { nodes, linePositions } = useMemo(() => {
    const flat: { groupId: string; name: string; accent: string }[] = [];
    skillGroups.forEach((g) => {
      g.skills.forEach((s) => {
        flat.push({ groupId: g.id, name: s.name, accent: g.accent });
      });
    });

    const count = flat.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const nodes = flat.map((item, i) => {
      const y = 1 - (i / Math.max(1, count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const pos = new THREE.Vector3(
        Math.cos(theta) * radius,
        y,
        Math.sin(theta) * radius,
      ).multiplyScalar(3.15);
      return { ...item, pos };
    });

    const lines: number[] = [];
    nodes.forEach((a, i) => {
      const nearest = nodes
        .map((b, j) => ({ j, d: a.pos.distanceTo(b.pos), sameGroup: a.groupId === b.groupId }))
        .filter((entry) => entry.j !== i)
        .sort((p, q) => (p.sameGroup === q.sameGroup ? p.d - q.d : p.sameGroup ? -1 : 1))
        .slice(0, 3);
      nearest.forEach(({ j }) => {
        const b = nodes[j];
        lines.push(a.pos.x, a.pos.y, a.pos.z, b.pos.x, b.pos.y, b.pos.z);
      });
    });

    return { nodes, linePositions: new Float32Array(lines) };
  }, []);

  useFrame((state, delta) => {
    if (sceneState.reducedMotion) return;
    const t = state.clock.elapsedTime;
    const hoveredGroup = sceneState.hoveredSkillGroup;
    const hoveredName = sceneState.hoveredSkillName;

    if (group.current) {
      group.current.rotation.y += delta * (hoveredGroup ? 0.14 : 0.07);
      group.current.rotation.x = Math.sin(t * 0.16) * 0.16;
    }

    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const node = nodes[i];
      const match =
        (hoveredName && node.name === hoveredName) ||
        (hoveredGroup && node.groupId === hoveredGroup);

      const pulse = match
        ? 1.75 + Math.sin(t * 5 + i) * 0.25
        : 1 + Math.sin(t * 1.2 + i * 0.5) * 0.25;
      const s = THREE.MathUtils.lerp(mesh.scale.x, pulse, Math.min(1, delta * 9));
      mesh.scale.setScalar(s);

      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = hoveredGroup || hoveredName ? (match ? 1 : 0.22) : 0.82;
    });
  });

  return (
    <group ref={group} position={[0, 0.15, -20.5]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#C9713A"
          transparent
          opacity={0.26}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {nodes.map((node, i) => (
        <mesh
          key={`${node.groupId}-${node.name}`}
          position={node.pos}
          ref={(el) => {
            nodeRefs.current[i] = el;
          }}
        >
          <octahedronGeometry args={[i % 5 === 0 ? 0.1 : 0.06, 0]} />
          <meshBasicMaterial color={node.accent} transparent opacity={0.82} />
          {exploreMode && i % 4 === 0 && (
            <Html distanceFactor={11} center>
              <span className="pointer-events-none whitespace-nowrap rounded bg-ink/80 px-1.5 py-0.5 font-mono text-[9px] text-cream/85 border border-cream/15">
                {node.name}
              </span>
            </Html>
          )}
        </mesh>
      ))}

      <mesh>
        <icosahedronGeometry args={[0.72, 2]} />
        <meshBasicMaterial color="#D98242" wireframe transparent opacity={0.18} />
      </mesh>
    </group>
  );
}
