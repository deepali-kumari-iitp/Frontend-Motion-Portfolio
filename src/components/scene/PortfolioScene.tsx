import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { Core } from "./Core";
import { Dust } from "./Dust";
import { Tunnel } from "./Tunnel";
import { HorizonFloor } from "./HorizonFloor";
import { SceneEnvironment } from "./SceneEnvironment";
import { AboutMonolith } from "./AboutMonolith";
import { SkillsCloud } from "./SkillsCloud";
import { PrismStack } from "./PrismStack";
import { TimelineHelix } from "./TimelineHelix";
import { TrophyField } from "./TrophyField";
import { ContactKnot } from "./ContactKnot";
import { CHAMBERS, prefersReducedMotion, sceneState } from "../../lib/scene-state";

/**
 * Dual-mode camera controller:
 * - Scroll mode: flies along a smooth CatmullRomCurve3 spline through all 7 chambers
 * - Explore mode: hands over to OrbitControls and teleports cleanly on chamber selection
 */
function CameraRig({ exploreMode }: { exploreMode: boolean }) {
  const { camera } = useThree();
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const lookAt = useRef(new THREE.Vector3(0.65, 0.05, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const lastExploreIdx = useRef(-1);
  const transitioning = useRef(false);

  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints = CHAMBERS.map((c) => new THREE.Vector3(...c.cameraPos));
    const lookPoints = CHAMBERS.map((c) => new THREE.Vector3(...c.lookAt));
    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, "catmullrom", 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.45),
    };
  }, []);

  useEffect(() => {
    if (exploreMode) {
      lastExploreIdx.current = -1;
    }
  }, [exploreMode]);

  useFrame((_, delta) => {
    if (sceneState.reducedMotion && !exploreMode) return;

    if (exploreMode) {
      const idx = sceneState.exploreChamberIndex;
      if (idx !== lastExploreIdx.current) {
        lastExploreIdx.current = idx;
        transitioning.current = true;
      }

      if (transitioning.current && orbitRef.current) {
        const chamber = CHAMBERS[idx] ?? CHAMBERS[0];
        targetPos.current.set(...chamber.cameraPos);
        targetLook.current.set(...chamber.lookAt);

        const damp = Math.min(1, delta * 4.5);
        camera.position.lerp(targetPos.current, damp);
        orbitRef.current.target.lerp(targetLook.current, damp);
        orbitRef.current.update();

        if (
          camera.position.distanceTo(targetPos.current) < 0.06 &&
          orbitRef.current.target.distanceTo(targetLook.current) < 0.06
        ) {
          transitioning.current = false;
        }
      }
      return;
    }

    const p = THREE.MathUtils.clamp(sceneState.progress, 0, 1);
    posCurve.getPointAt(p, targetPos.current);
    lookCurve.getPointAt(p, targetLook.current);

    const damp = Math.min(1, delta * 3.6);
    const px = sceneState.pointerX;
    const py = sceneState.pointerY;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetPos.current.x + px * 0.72, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetPos.current.y - py * 0.48, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetPos.current.z, Math.min(1, delta * 4.4));

    lookAt.current.lerp(
      targetLook.current.add(new THREE.Vector3(px * 0.35, -py * 0.2, 0)),
      damp,
    );
    camera.lookAt(lookAt.current);

    sceneState.pointerSpeed = THREE.MathUtils.lerp(sceneState.pointerSpeed, 0, Math.min(1, delta * 4));
  });

  if (!exploreMode) return null;

  return (
    <OrbitControls
      ref={orbitRef}
      enableDamping
      dampingFactor={0.07}
      enablePan
      minDistance={2.2}
      maxDistance={26}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}

export function PortfolioScene({ exploreMode }: { exploreMode: boolean }) {
  const reduced = useMemo(() => prefersReducedMotion(), []);

  useEffect(() => {
    sceneState.reducedMotion = reduced;
    sceneState.ready = true;

    if (reduced) return;

    let prevX = 0;
    let prevY = 0;
    const onPointer = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      const dist = Math.hypot(nx - prevX, ny - prevY);
      sceneState.pointerSpeed = Math.min(2, sceneState.pointerSpeed + dist * 6);
      prevX = nx;
      prevY = ny;
      sceneState.pointerX = nx;
      sceneState.pointerY = ny;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, [reduced]);

  return (
    <div
      className={`fixed inset-0 z-0 ${exploreMode ? "pointer-events-auto cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0.35, 0.2, 6.8], fov: 42, near: 0.1, far: 140 }}
        dpr={[1, 1.75]}
        frameloop={reduced && !exploreMode ? "demand" : "always"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={({ gl }) => gl.setClearAlpha(0)}
      >
        <fog attach="fog" args={["#090909", 15, 62]} />
        <ambientLight intensity={0.48} />
        <directionalLight position={[5, 7, 6]} intensity={1.6} color="#FFE3C8" />
        <directionalLight position={[-6, -2, 3]} intensity={0.65} color="#B85C27" />
        <directionalLight position={[0, 2, -10]} intensity={0.85} color="#F5EDE4" />

        <Suspense fallback={null}>
          <SceneEnvironment />
          <HorizonFloor />
          <Tunnel count={32} />
          <Dust count={reduced ? 700 : 2400} />
          <Core />
          <AboutMonolith exploreMode={exploreMode} />
          <SkillsCloud exploreMode={exploreMode} />
          <PrismStack exploreMode={exploreMode} />
          <TimelineHelix exploreMode={exploreMode} />
          <TrophyField exploreMode={exploreMode} />
          <ContactKnot />
        </Suspense>

        <CameraRig exploreMode={exploreMode} />
      </Canvas>
    </div>
  );
}
