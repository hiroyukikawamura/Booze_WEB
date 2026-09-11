"use client";

import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, Mesh, MeshBasicMaterial, SRGBColorSpace } from "three";
import { useExperience } from "@/experience/store";
import { lerp, range } from "@/lib/easing";

export function PhotoStill() {
  const group = useRef<Group>(null);
  const mat = useRef<MeshBasicMaterial>(null);
  const mesh = useRef<Mesh>(null);
  const map = useTexture("/images/bhb-beer.jpg");
  map.colorSpace = SRGBColorSpace;
  const { progress, open, pointer } = useExperience();

  useFrame((_, delta) => {
    if (!group.current || !mat.current || !mesh.current) return;

    const appear = range(open, 0.18, 0.9);
    const grow = range(progress, 0.28, 0.78);
    const recede = range(progress, 0.72, 1);

    const tiltY = pointer.x * 0.12 + lerp(0.04, -0.1, progress);
    const tiltX = lerp(group.current.rotation.x, pointer.y * 0.06, 1 - Math.exp(-delta * 5));
    group.current.rotation.y = tiltY;
    group.current.rotation.x = tiltX;

    const base = lerp(1.15, 1.28, appear);
    const s = lerp(base, 4.6, grow);
    group.current.scale.setScalar(s);
    group.current.position.y = lerp(-0.08, 0.04, appear);
    group.current.position.z = lerp(0, -0.6, grow) - recede * 1.2;

    mat.current.opacity = appear * (1 - recede * 0.15);
    mat.current.color.setRGB(
      lerp(0.42, 0.62, grow),
      lerp(0.38, 0.58, grow),
      lerp(0.34, 0.52, grow),
    );
  });

  return (
    <group ref={group} scale={1.15}>
      <mesh ref={mesh}>
        <planeGeometry args={[1.62, 2.04]} />
        <meshBasicMaterial
          ref={mat}
          map={map}
          transparent
          opacity={0}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
