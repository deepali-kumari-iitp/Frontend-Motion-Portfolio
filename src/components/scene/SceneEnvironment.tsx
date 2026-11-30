import { Environment, Lightformer } from "@react-three/drei";

/**
 * Procedural studio lighting environment rendered completely offline into a cubemap.
 * Gives obsidian, brushed copper, and glass materials authentic warm highlights.
 */
export function SceneEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer
          form="ring"
          intensity={3.5}
          color="#F0A76D"
          scale={10}
          position={[0, 5, -4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F5EDE4"
          scale={[12, 3, 1]}
          position={[6, 4, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#B85C27"
          scale={[10, 4, 1]}
          position={[-7, -2, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={1.2}
          color="#D98242"
          scale={6}
          position={[0, -6, 0]}
          target={[0, 0, 0]}
        />
      </group>
    </Environment>
  );
}

