/**
 * Shared mutable store bridging DOM scroll/pointer interactions and the WebGL scene
 * without causing React re-renders on every animation frame.
 */

export const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "work",
  "experience",
  "recognition",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export type ChamberMeta = {
  id: SectionId;
  index: string;
  label: string;
  z: number;
  progress: number;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
};

export const CHAMBERS: ChamberMeta[] = [
  {
    id: "hero",
    index: "00",
    label: "Astrolabe Core",
    z: 0,
    progress: 0,
    cameraPos: [0.35, 0.2, 6.8],
    lookAt: [0.65, 0.05, 0],
  },
  {
    id: "about",
    index: "01",
    label: "IIT-P Monolith",
    z: -10,
    progress: 0.16,
    cameraPos: [-0.8, 0.35, -3.5],
    lookAt: [0, 0.1, -10.5],
  },
  {
    id: "skills",
    index: "02",
    label: "Neural Graph",
    z: -20,
    progress: 0.34,
    cameraPos: [0.65, 0.15, -13.2],
    lookAt: [0, 0.15, -20.5],
  },
  {
    id: "work",
    index: "03",
    label: "Artifact Vault",
    z: -31,
    progress: 0.54,
    cameraPos: [-0.55, 0.3, -24.0],
    lookAt: [0, 0.05, -31.0],
  },
  {
    id: "experience",
    index: "04",
    label: "Chrono Helix",
    z: -41,
    progress: 0.72,
    cameraPos: [0.7, 0.25, -34.2],
    lookAt: [0, 0.1, -41.0],
  },
  {
    id: "recognition",
    index: "05",
    label: "Honor Prisms",
    z: -50,
    progress: 0.86,
    cameraPos: [-0.45, 0.2, -43.5],
    lookAt: [0, 0.1, -50.0],
  },
  {
    id: "contact",
    index: "06",
    label: "Signal Beacon",
    z: -59,
    progress: 1.0,
    cameraPos: [0.0, 0.12, -52.2],
    lookAt: [0, 0, -59.0],
  },
];

export const sceneState = {
  /** 0 -> 1 across the document */
  progress: 0,
  /** normalised pointer (-1 -> 1) */
  pointerX: 0,
  pointerY: 0,
  /** smoothed pointer velocity for kinetic response */
  pointerSpeed: 0,
  /** current active section id */
  section: "hero" as SectionId,
  /** free-look interactive 3D exploration mode */
  exploreMode: false,
  /** target chamber index when jumping in explore mode */
  exploreChamberIndex: 0,
  /** bidirectional DOM <-> 3D sync */
  hoveredSkillGroup: null as string | null,
  hoveredSkillName: null as string | null,
  selectedProjectId: "cardiovision" as string,
  hoveredPrincipleIndex: null as string | null,
  /** timestamp (in seconds) of last click impulse on the core */
  pulseTimestamp: -10,
  reducedMotion: false,
  ready: false,
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
