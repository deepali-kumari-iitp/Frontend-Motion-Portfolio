import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { coreFragment, coreVertex } from "./shaders";
import { sceneState } from "../../lib/scene-state";

/**
 * Chamber 00 — Interactive Molten Astrolabe Core:
 * Physical obsidian-copper nucleus + GLSL Simplex displaced wireframe plasma shell +
 * 3-axis precision gimbal rings with instanced degree ticks + click shockwave ripple.
 */
export function Core() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.Group>(null);
  const orbits = useRef<THREE.Group>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const isMobile = useMemo(
    () => typeof window !== "undefined" && window.innerWidth < 768,
    [],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 1 },
      uPulse: { value: 0 },
      uColorA: { value: new THREE.Color("#52230f") },
      uColorB: { value: new THREE.Color("#F0A76D") },
    }),
    [],
  );

  const tickCount = 48;

  useEffect(() => {
    if (!ticksRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const r = 2.08;
      dummy.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      dummy.rotation.set(0, -a, 0);
      dummy.scale.set(i % 4 === 0 ? 1.8 : 0.8, 1, 1);
      dummy.updateMatrix();
      ticksRef.current.setMatrixAt(i, dummy.matrix);
    }
    ticksRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const satellites = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const radius = 2.06 + (i % 3) * 0.18;
        return {
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 2.1) * 0.34,
            Math.sin(angle) * radius,
          ] as [number, number, number],
          size: 0.014 + (i % 4) * 0.008,
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const nowSec = performance.now() * 0.001;
    const pulseAge = nowSec - sceneState.pulseTimestamp;
    const pulseDecay = pulseAge >= 0 && pulseAge < 2.2 ? Math.exp(-pulseAge * 2.2) : 0;

    const reduce = sceneState.reducedMotion;

    if (material.current) {
      material.current.uniforms.uTime.value = t;
      material.current.uniforms.uPulse.value = pulseDecay;
      material.current.uniforms.uAmp.value = 1 + Math.min(0.45, sceneState.pointerSpeed * 0.35) + pulseDecay * 0.55;
    }

    if (group.current) {
      if (!reduce) group.current.rotation.y += delta * (0.11 + pulseDecay * 0.65);
      const p = sceneState.progress;
      const scale = (sceneState.exploreMode ? 1 : 1 - Math.min(0.35, p * 2.1)) * (isMobile ? 0.78 : 1);
      group.current.scale.setScalar(scale * (1 + pulseDecay * 0.05));
      if (!reduce) {
        group.current.position.y = 0.12 + Math.sin(t * 0.55) * 0.07;
        group.current.rotation.x = 0.12 + sceneState.pointerY * 0.12;
        group.current.rotation.z = -sceneState.pointerX * 0.08;
      }
    }

    if (shell.current && !reduce) {
      const breathe = 1.02 + Math.sin(t * 0.9) * 0.014 + pulseDecay * 0.08;
      shell.current.scale.setScalar(breathe);
    }

    if (cage.current && !reduce) {
      cage.current.rotation.y -= delta * 0.055;
      cage.current.rotation.x += delta * 0.022;
    }

    if (orbits.current && !reduce) {
      orbits.current.rotation.z += delta * (0.16 + pulseDecay * 0.8);
      orbits.current.rotation.x = 0.42 + Math.sin(t * 0.22) * 0.14;
    }
  });

  const triggerPulse = () => {
    sceneState.pulseTimestamp = performance.now() * 0.001;
  };

  return (
    <group
      ref={group}
      position={isMobile ? [0.45, 0.25, -2.4] : [2.15, 0.22, -0.65]}
      rotation={[0.12, -0.2, 0]}
      onClick={triggerPulse}
    >
      {/* Physical obsidian-bronze core */}
      <mesh>
        <icosahedronGeometry args={[0.98, 28]} />
        <meshPhysicalMaterial
          color="#170c07"
          metalness={0.94}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.12}
          iridescence={0.45}
          emissive="#B85C27"
          emissiveIntensity={0.28}
        />
      </mesh>

      {/* Inner warm glow filament sphere */}
      <mesh scale={0.72}>
        <icosahedronGeometry args={[1, 4]} />
        <meshBasicMaterial color="#F0A76D" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Displaced GLSL plasma shell */}
      <mesh ref={shell} scale={1.02}>
        <icosahedronGeometry args={[1.44, 46]} />
        <shaderMaterial
          ref={material}
          vertexShader={coreVertex}
          fragmentShader={coreFragment}
          uniforms={uniforms}
          wireframe
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Sparse architectural geodesic cage */}
      <group ref={cage}>
        <mesh>
          <icosahedronGeometry args={[2.32, 1]} />
          <meshBasicMaterial
            color="#D98242"
            wireframe
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0.6, 0.4, 0]}>
          <icosahedronGeometry args={[2.62, 1]} />
          <meshBasicMaterial
            color="#F5EDE4"
            wireframe
            transparent
            opacity={0.06}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Gimbal rings + instanced degree tick notches */}
      <group ref={orbits}>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.08, 0.008, 8, 160]} />
          <meshStandardMaterial color="#F0A76D" metalness={0.9} roughness={0.2} emissive="#B85C27" emissiveIntensity={0.4} />
        </mesh>

        <instancedMesh ref={ticksRef} args={[undefined, undefined, tickCount]} rotation={[Math.PI / 2.4, 0, 0]}>
          <boxGeometry args={[0.045, 0.006, 0.008]} />
          <meshBasicMaterial color="#F5EDE4" transparent opacity={0.65} />
        </instancedMesh>

        <mesh rotation={[Math.PI / 1.7, 0.5, 0.4]}>
          <torusGeometry args={[2.38, 0.005, 6, 160]} />
          <meshBasicMaterial color="#B85C27" transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[Math.PI / 3.1, -0.6, 0.9]}>
          <torusGeometry args={[1.78, 0.004, 6, 140]} />
          <meshBasicMaterial color="#F5EDE4" transparent opacity={0.22} />
        </mesh>

        {satellites.map((s, i) => (
          <mesh key={i} position={s.position}>
            <sphereGeometry args={[s.size, 8, 8]} />
            <meshBasicMaterial color={i % 4 === 0 ? "#F5EDE4" : "#F0A76D"} />
          </mesh>
        ))}
      </group>

      {/* Atmospheric halo */}
      <mesh position={[0, 0, -1.6]} scale={5.4}>
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial
          color="#B85C27"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight color="#D98242" intensity={24} distance={12} decay={2} position={[1.6, 1.4, 2.4]} />
      <pointLight color="#F5EDE4" intensity={12} distance={9} decay={2} position={[-2.4, -1.2, 1.6]} />
    </group>
  );
}
