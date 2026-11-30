import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Html, Line, OrbitControls, RoundedBox } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { Expand, Minimize2, Radio, ShieldAlert, ShieldCheck, Activity, Keyboard, RotateCcw } from "lucide-react";
import { SceneEnvironment } from "./SceneEnvironment";
import { audioFieldFragment, audioFieldVertex } from "./shaders";
import { sceneState } from "../../lib/scene-state";

type FlagshipId = "cardiovision" | "typeup" | "aegis" | "aurashield";

/* -------------------------------------------------------------------------- */
/*  01. CARDIOVISION 3D — Beating Multi-Chamber Heart & Coronary SHAP Tree    */
/* -------------------------------------------------------------------------- */

function CardioVisionModel({ xray, showShap }: { xray: boolean; showShap: boolean }) {
  const heartRef = useRef<THREE.Group>(null);

  const { aortaGeo, ladGeo, rcaGeo, lcxGeo, shapPins } = useMemo(() => {
    const aortaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, 0.55, 0.05),
      new THREE.Vector3(-0.08, 1.18, 0.12),
      new THREE.Vector3(0.28, 1.48, -0.18),
      new THREE.Vector3(0.45, 0.95, -0.45),
      new THREE.Vector3(0.32, -0.65, -0.42),
    ]);
    const ladCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, 0.58, 0.45),
      new THREE.Vector3(-0.05, 0.18, 0.72),
      new THREE.Vector3(-0.22, -0.38, 0.64),
      new THREE.Vector3(-0.18, -0.88, 0.34),
    ]);
    const lcxCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.12, 0.52, 0.38),
      new THREE.Vector3(0.55, 0.25, 0.36),
      new THREE.Vector3(0.68, -0.25, -0.08),
      new THREE.Vector3(0.48, -0.68, -0.32),
    ]);
    const rcaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.48, 0.32),
      new THREE.Vector3(-0.62, 0.12, 0.28),
      new THREE.Vector3(-0.66, -0.38, -0.05),
      new THREE.Vector3(-0.36, -0.78, -0.25),
    ]);

    return {
      aortaGeo: new THREE.TubeGeometry(aortaCurve, 44, 0.16, 14, false),
      ladGeo: new THREE.TubeGeometry(ladCurve, 36, 0.036, 10, false),
      lcxGeo: new THREE.TubeGeometry(lcxCurve, 32, 0.03, 10, false),
      rcaGeo: new THREE.TubeGeometry(rcaCurve, 32, 0.032, 10, false),
      shapPins: [
        { label: "ST Depression +0.34", pos: [-0.25, 0.25, 0.85] as [number, number, number] },
        { label: "Chest Pain +0.28", pos: [0.75, 0.15, 0.45] as [number, number, number] },
        { label: "Cholesterol +0.16", pos: [-0.72, -0.25, 0.35] as [number, number, number] },
      ],
    };
  }, []);

  useFrame((state, delta) => {
    if (!heartRef.current) return;
    if (!sceneState.reducedMotion) {
      const t = state.clock.elapsedTime * 1.2;
      // Double systolic-diastolic pulse curve (approx 72 BPM)
      const beat = Math.pow(Math.max(0, Math.sin(t)), 6) * 0.09 + Math.pow(Math.max(0, Math.sin(t + 0.55)), 10) * 0.045;
      heartRef.current.scale.setScalar(1 + beat);
      heartRef.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group ref={heartRef} position={[0, -0.1, 0]}>
      {/* Left Ventricle / Myocardium */}
      <mesh position={[0.12, -0.15, 0.08]} scale={[0.72, 1.05, 0.68]} rotation={[0.1, 0, 0.24]}>
        <icosahedronGeometry args={[0.85, 4]} />
        <meshPhysicalMaterial
          color={xray ? "#D98242" : "#2e120a"}
          wireframe={xray}
          transparent={xray}
          opacity={xray ? 0.28 : 1}
          metalness={0.45}
          roughness={0.28}
          clearcoat={0.8}
          emissive="#B85C27"
          emissiveIntensity={xray ? 0.3 : 0.18}
        />
      </mesh>

      {/* Right Chamber */}
      <mesh position={[-0.36, -0.05, 0.12]} scale={[0.56, 0.88, 0.54]} rotation={[0.05, 0, -0.22]}>
        <icosahedronGeometry args={[0.78, 4]} />
        <meshPhysicalMaterial
          color={xray ? "#F0A76D" : "#1c0d09"}
          wireframe={xray}
          transparent={xray}
          opacity={xray ? 0.24 : 1}
          metalness={0.5}
          roughness={0.3}
          clearcoat={0.7}
          emissive="#8d3d16"
          emissiveIntensity={0.14}
        />
      </mesh>

      {/* Ascending Aortic Arch */}
      <mesh geometry={aortaGeo}>
        <meshPhysicalMaterial
          color="#461e11"
          wireframe={xray}
          metalness={0.6}
          roughness={0.25}
          emissive="#B85C27"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* LAD / LCX / RCA Coronary Arteries */}
      <mesh geometry={ladGeo}>
        <meshStandardMaterial color="#F0A76D" emissive="#D98242" emissiveIntensity={1.15} roughness={0.2} />
      </mesh>
      <mesh geometry={lcxGeo}>
        <meshStandardMaterial color="#D98242" emissive="#B85C27" emissiveIntensity={0.85} roughness={0.2} />
      </mesh>
      <mesh geometry={rcaGeo}>
        <meshStandardMaterial color="#F5EDE4" emissive="#D98242" emissiveIntensity={0.6} roughness={0.25} />
      </mesh>

      {/* Telemetry calibration ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.05, 0]}>
        <torusGeometry args={[1.35, 0.008, 8, 96]} />
        <meshBasicMaterial color="#D98242" transparent opacity={0.4} />
      </mesh>

      {/* SHAP Feature Attribution 3D Pins */}
      {showShap &&
        shapPins.map((pin) => (
          <group key={pin.label} position={pin.pos}>
            <mesh>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color="#F5EDE4" />
            </mesh>
            <Html distanceFactor={6} center>
              <span className="pointer-events-none whitespace-nowrap rounded-full border border-warm/45 bg-ink/90 px-2.5 py-0.5 font-mono text-[9px] text-cream shadow-lg backdrop-blur-md">
                {pin.label}
              </span>
            </Html>
          </group>
        ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. TYPEUP — Interactive 3D Mechanical Key Matrix + 30-Day Velocity Curve */
/* -------------------------------------------------------------------------- */

const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

function TypeUpModel({ pressedKeys, showCurve }: { pressedKeys: Set<string>; showCurve: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const keyMeshes = useRef<Record<string, THREE.Mesh | null>>({});

  const keys = useMemo(() => {
    const list: { char: string; pos: [number, number, number] }[] = [];
    KEY_ROWS.forEach((row, rIdx) => {
      const offset = rIdx * 0.16;
      row.forEach((char, cIdx) => {
        const x = (cIdx - (row.length - 1) / 2) * 0.34 + offset * 0.35;
        const z = (rIdx - 1) * 0.35;
        list.push({ char, pos: [x, 0, z] });
      });
    });
    return list;
  }, []);

  const curvePoints = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const t = i / 17;
        const x = (t - 0.5) * 3.2;
        const y = 0.72 + Math.pow(t, 0.75) * 0.72 + Math.sin(t * 7) * 0.05;
        const z = -0.85;
        return [x, y, z] as [number, number, number];
      }),
    [],
  );

  useFrame((state, delta) => {
    if (groupRef.current && !sceneState.reducedMotion) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.16;
    }

    const t = state.clock.elapsedTime;
    const autoIndex = Math.floor(t * 6.5) % keys.length;

    keys.forEach((k, idx) => {
      const mesh = keyMeshes.current[k.char];
      if (!mesh) return;
      const isDown = pressedKeys.has(k.char) || (pressedKeys.size === 0 && idx === autoIndex);
      const targetY = isDown ? -0.075 : 0;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, Math.min(1, delta * 18));

      const mat = mesh.material as THREE.MeshPhysicalMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, isDown ? 0.9 : 0.06, Math.min(1, delta * 14));
    });
  });

  return (
    <group ref={groupRef} rotation={[0.35, -0.25, 0]} position={[0, -0.2, 0]}>
      {/* Machined obsidian chassis */}
      <RoundedBox args={[3.95, 0.16, 1.65]} radius={0.05} position={[0, -0.14, 0.08]}>
        <meshPhysicalMaterial color="#120c09" metalness={0.88} roughness={0.25} clearcoat={0.6} />
        <Edges threshold={15} color="#D98242" />
      </RoundedBox>

      {/* 26 Interactive Mechanical Keys */}
      {keys.map((k) => (
        <RoundedBox
          key={k.char}
          ref={(el) => {
            keyMeshes.current[k.char] = el;
          }}
          args={[0.28, 0.14, 0.28]}
          radius={0.03}
          position={k.pos}
        >
          <meshPhysicalMaterial
            color="#201510"
            metalness={0.65}
            roughness={0.32}
            emissive="#D98242"
            emissiveIntensity={0.06}
          />
          <Edges threshold={15} color="#F0A76D" />
        </RoundedBox>
      ))}

      {/* Sculpted Spacebar */}
      <RoundedBox args={[1.65, 0.13, 0.26]} radius={0.03} position={[0, 0, 0.68]}>
        <meshPhysicalMaterial color="#291a13" metalness={0.7} roughness={0.3} emissive="#B85C27" emissiveIntensity={0.14} />
        <Edges threshold={15} color="#D98242" />
      </RoundedBox>

      {/* 30-Day WPM Telemetry Curve */}
      {showCurve && (
        <group>
          <Line points={curvePoints} color="#F0A76D" lineWidth={2} />
          {curvePoints.filter((_, i) => i % 4 === 0 || i === curvePoints.length - 1).map((pt, i) => (
            <mesh key={i} position={pt}>
              <sphereGeometry args={[0.04, 10, 10]} />
              <meshBasicMaterial color="#F5EDE4" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. AEGIS — Offline-First P2P Mesh Topology & Encrypted Packet Router     */
/* -------------------------------------------------------------------------- */

const PEERS: [number, number, number][] = [
  [-1.35, 0.6, 0.45],
  [-0.4, 1.05, -0.35],
  [0.85, 0.85, 0.55],
  [1.45, 0.05, -0.25],
  [0.75, -0.9, 0.5],
  [-0.5, -1.05, -0.3],
  [-1.4, -0.45, -0.4],
  [0.05, 0.05, 0.1], // Central relay node (index 7)
];

const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0],
  [0, 7], [1, 7], [2, 7], [4, 7], [5, 7],
  [1, 3], [4, 6], [0, 5], [2, 4],
];

function AegisMeshModel({
  droppedNode,
  onToggleNode,
}: {
  droppedNode: number | null;
  onToggleNode: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);

  const activeEdges = useMemo(
    () => EDGES.filter(([a, b]) => a !== droppedNode && b !== droppedNode),
    [droppedNode],
  );

  useFrame((state, delta) => {
    if (groupRef.current && !sceneState.reducedMotion) {
      groupRef.current.rotation.y += delta * 0.16;
    }

    const t = state.clock.elapsedTime;
    packetRefs.current.forEach((pkt, i) => {
      if (!pkt || activeEdges.length === 0) return;
      const edge = activeEdges[(i * 3) % activeEdges.length];
      const pA = PEERS[edge[0]];
      const pB = PEERS[edge[1]];
      const u = (t * (0.65 + (i % 3) * 0.18) + i * 0.31) % 1;
      pkt.position.set(
        THREE.MathUtils.lerp(pA[0], pB[0], u),
        THREE.MathUtils.lerp(pA[1], pB[1], u),
        THREE.MathUtils.lerp(pA[2], pB[2], u),
      );
    });
  });

  return (
    <group ref={groupRef}>
      {/* Active mDNS / WebRTC Links */}
      {activeEdges.map(([a, b]) => (
        <Line
          key={`${a}-${b}`}
          points={[PEERS[a], PEERS[b]]}
          color={a === 7 || b === 7 ? "#F0A76D" : "#B85C27"}
          lineWidth={1.3}
          transparent
          opacity={0.55}
        />
      ))}

      {/* Peer Nodes (Clickable to test Mesh Rerouting) */}
      {PEERS.map((pos, i) => {
        const offline = i === droppedNode;
        return (
          <group key={i} position={pos}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onToggleNode(i);
              }}
            >
              <octahedronGeometry args={[i === 7 ? 0.18 : 0.12, 0]} />
              <meshPhysicalMaterial
                color={offline ? "#221a18" : i === 7 ? "#F0A76D" : "#D98242"}
                emissive={offline ? "#33120c" : "#B85C27"}
                emissiveIntensity={offline ? 0.1 : 0.75}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
            {offline && (
              <Html distanceFactor={6} center>
                <span className="pointer-events-none whitespace-nowrap rounded-full border border-burnt/60 bg-ink/90 px-2 py-0.5 font-mono text-[8px] text-ember">
                  NODE OFFLINE · REROUTED
                </span>
              </Html>
            )}
          </group>
        );
      })}

      {/* Encrypted AES-GCM Packets */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={`pkt-${i}`}
          ref={(el) => {
            packetRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshBasicMaterial color="#F5EDE4" />
        </mesh>
      ))}

      {/* Mesh boundary */}
      <mesh>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial color="#D98242" wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. AURASHIELD AI — 3D Mel-Spectrogram Audio Field & UPI Lockdown Shield  */
/* -------------------------------------------------------------------------- */

function AuraShieldModel({ threatMode }: { threatMode: boolean }) {
  const shieldRef = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uThreat: { value: 0 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (material.current) {
      material.current.uniforms.uTime.value = t;
      material.current.uniforms.uThreat.value = THREE.MathUtils.lerp(
        material.current.uniforms.uThreat.value,
        threatMode ? 1 : 0,
        Math.min(1, delta * 5),
      );
    }
    if (shieldRef.current && !sceneState.reducedMotion) {
      shieldRef.current.rotation.y += delta * (threatMode ? 0.55 : 0.16);
      shieldRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
  });

  return (
    <group position={[0, -0.15, 0]}>
      {/* Live 3D Mel-Spectrogram Surface */}
      <mesh rotation={[0.28, 0.35, 0]} position={[0, -0.35, 0]}>
        <planeGeometry args={[3.2, 2.4, 56, 42]} />
        <shaderMaterial
          ref={material}
          vertexShader={audioFieldVertex}
          fragmentShader={audioFieldFragment}
          uniforms={uniforms}
          wireframe
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Geodesic Acoustic Defense Dome */}
      <mesh ref={shieldRef}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial
          color={threatMode ? "#F0A76D" : "#7ee0a8"}
          wireframe
          transparent
          opacity={threatMode ? 0.34 : 0.18}
        />
      </mesh>

      {/* Biometric / UPI Shield Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.012, 8, 120]} />
        <meshBasicMaterial color={threatMode ? "#D98242" : "#7ee0a8"} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

function LabCameraController({
  projectId,
  fullscreen,
}: {
  projectId: FlagshipId;
  fullscreen: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    const presets: Record<FlagshipId, [number, number, number]> = {
      cardiovision: [0, 0.25, 3.6],
      typeup: [0.35, 1.35, 3.85],
      aegis: [0, 0.25, 4.1],
      aurashield: [0.4, 0.55, 3.95],
    };
    camera.position.set(...presets[projectId]);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [projectId, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      enableZoom={fullscreen}
      minDistance={2.2}
      maxDistance={6.5}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  PROJECT 3D LAB CONTAINER                                                  */
/* -------------------------------------------------------------------------- */

export function Project3DLab({ projectId }: { projectId: FlagshipId }) {
  const [fullscreen, setFullscreen] = useState(false);

  // Per-project interactive simulation states
  const [xray, setXray] = useState(false);
  const [showShap, setShowShap] = useState(true);
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [showCurve, setShowCurve] = useState(true);
  const [keystrokes, setKeystrokes] = useState(0);
  const [droppedNode, setDroppedNode] = useState<number | null>(null);
  const [threatMode, setThreatMode] = useState(true);

  useEffect(() => {
    if (projectId !== "typeup") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const ch = e.key.toUpperCase();
      if (/^[A-Z]$/.test(ch)) {
        setPressedKeys((prev) => new Set(prev).add(ch));
        setKeystrokes((n) => n + 1);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      const ch = e.key.toUpperCase();
      setPressedKeys((prev) => {
        if (!prev.has(ch)) return prev;
        const next = new Set(prev);
        next.delete(ch);
        return next;
      });
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [projectId]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-4 z-[80] flex flex-col overflow-hidden rounded-2xl border border-warm/40 bg-[#0b0807]/98 shadow-[0_30px_100px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:inset-8"
          : "relative flex h-[430px] w-full flex-col overflow-hidden rounded-xl border border-cream/12 bg-[#0c0807]/90 sm:h-[500px]"
      }
      data-cursor="DRAG 3D"
    >
      {/* Top 3D Viewport Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-cream/10 bg-ink/70 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="dot-pulse" />
          <span className="mono-label text-[0.52rem] text-cream/75">
            {projectId === "cardiovision" && "CardioVision 3D · Coronary Mesh & SHAP"}
            {projectId === "typeup" && "TYPEUP · 3D Mechanical Matrix (Try Typing!)"}
            {projectId === "aegis" && "AEGIS · Live Mesh Routing Simulation"}
            {projectId === "aurashield" && "AuraShield AI · 500ms Mel-Spectrogram"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setFullscreen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-2.5 py-1 text-[0.62rem] text-cream/70 transition-colors hover:border-warm/60 hover:text-cream"
          aria-label={fullscreen ? "Minimize 3D Lab" : "Expand 3D Lab"}
        >
          {fullscreen ? <Minimize2 size={12} /> : <Expand size={12} />}
          <span className="mono-label hidden text-[0.46rem] sm:inline">
            {fullscreen ? "Exit Fullscreen" : "Fullscreen 3D"}
          </span>
        </button>
      </div>

      {/* Live WebGL 3D Canvas */}
      <div className="relative flex-1 cursor-grab active:cursor-grabbing">
        <Canvas
          camera={{ position: [0, 0.35, 3.85], fov: 42, near: 0.1, far: 40 }}
          dpr={[1, 1.75]}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 5, 4]} intensity={1.8} color="#FFE5CC" />
          <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#B85C27" />
          <Suspense fallback={null}>
            <SceneEnvironment />
            {projectId === "cardiovision" && <CardioVisionModel xray={xray} showShap={showShap} />}
            {projectId === "typeup" && <TypeUpModel pressedKeys={pressedKeys} showCurve={showCurve} />}
            {projectId === "aegis" && (
              <AegisMeshModel
                droppedNode={droppedNode}
                onToggleNode={(idx) => setDroppedNode((prev) => (prev === idx ? null : idx))}
              />
            )}
            {projectId === "aurashield" && <AuraShieldModel threatMode={threatMode} />}
          </Suspense>
          <LabCameraController projectId={projectId} fullscreen={fullscreen} />
        </Canvas>

        {/* Bottom Interactive Engineering Controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-ink via-ink/80 to-transparent px-4 pb-3 pt-8">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            {projectId === "cardiovision" && (
              <>
                <button
                  type="button"
                  onClick={() => setXray((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${xray
                      ? "border-warm bg-warm/20 text-cream"
                      : "border-cream/15 bg-ink/80 text-cream/65 hover:border-warm/45"
                    }`}
                >
                  <Activity size={11} className="text-warm" />
                  {xray ? "Solid Tissue" : "X-Ray Vessels"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowShap((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${showShap
                      ? "border-warm bg-warm/20 text-cream"
                      : "border-cream/15 bg-ink/80 text-cream/65 hover:border-warm/45"
                    }`}
                >
                  SHAP Pins {showShap ? "On" : "Off"}
                </button>
              </>
            )}

            {projectId === "typeup" && (
              <>
                <button
                  type="button"
                  onClick={() => setShowCurve((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${showCurve
                      ? "border-warm bg-warm/20 text-cream"
                      : "border-cream/15 bg-ink/80 text-cream/65 hover:border-warm/45"
                    }`}
                >
                  <Keyboard size={11} className="text-warm" />
                  30-Day Ribbon
                </button>
                <span className="rounded-full border border-cream/12 bg-ink/85 px-3 py-1 font-mono text-[10px] text-cream/70">
                  Live Keys Typed: <strong className="text-warm">{keystrokes}</strong>
                </span>
              </>
            )}

            {projectId === "aegis" && (
              <>
                <button
                  type="button"
                  onClick={() => setDroppedNode((prev) => (prev === 7 ? null : 7))}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${droppedNode !== null
                      ? "border-ember bg-burnt/30 text-cream"
                      : "border-cream/15 bg-ink/80 text-cream/75 hover:border-warm/50"
                    }`}
                >
                  <Radio size={11} className="text-warm" />
                  {droppedNode !== null ? "Restore Relay Node" : "Drop Central Relay"}
                </button>
                {droppedNode !== null && (
                  <button
                    type="button"
                    onClick={() => setDroppedNode(null)}
                    className="inline-flex items-center gap-1 rounded-full border border-cream/15 bg-ink/80 px-2.5 py-1 font-mono text-[10px] text-cream/65 hover:text-cream"
                  >
                    <RotateCcw size={10} /> Reset Mesh
                  </button>
                )}
              </>
            )}

            {projectId === "aurashield" && (
              <>
                <button
                  type="button"
                  onClick={() => setThreatMode(false)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${!threatMode
                      ? "border-[#7ee0a8]/70 bg-[#7ee0a8]/15 text-cream"
                      : "border-cream/15 bg-ink/80 text-cream/65 hover:border-cream/40"
                    }`}
                >
                  <ShieldCheck size={11} className="text-[#7ee0a8]" />
                  Authentic Voice
                </button>
                <button
                  type="button"
                  onClick={() => setThreatMode(true)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${threatMode
                      ? "border-warm bg-burnt/35 text-cream"
                      : "border-cream/15 bg-ink/80 text-cream/65 hover:border-warm/50"
                    }`}
                >
                  <ShieldAlert size={11} className="text-warm" />
                  Deepfake Alert · UPI Lock
                </button>
              </>
            )}
          </div>

          <span className="mono-label hidden text-[0.46rem] text-cream/40 sm:inline">
            Drag to orbit 360°{fullscreen ? " · Scroll to zoom" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}