"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Mesh, MeshBasicMaterial, NoToneMapping, Vector3 } from "three";
import { PhotoStill } from "@/components/webgl/models/BeerCan";
import { useExperience } from "@/experience/store";
import { lerp, range } from "@/lib/easing";

function CameraRig() {
  const { camera } = useThree();
  const { progress, open, pointer } = useExperience();
  const current = useRef(new Vector3(0, 0.08, 4.2));
  const target = useRef(new Vector3(0, 0.08, 4.2));

  useFrame(() => {
    const appear = range(open, 0, 1);
    const closer = range(progress, 0.05, 0.4);
    const pull = range(progress, 0.55, 1);
    target.current.set(
      pointer.x * 0.12,
      lerp(0.12, 0.02, appear) + pull * 0.08,
      lerp(4.4, 3.55, appear) - closer * 0.55 + pull * 1.1,
    );
    current.current.lerp(target.current, 0.06);
    camera.position.copy(current.current);
    camera.lookAt(0, 0.02, 0);
  });

  return null;
}

function BlackCover() {
  const ref = useRef<Mesh>(null);
  const mat = useRef<MeshBasicMaterial>(null);
  const { progress } = useExperience();

  useFrame(() => {
    const t = range(progress, 0.42, 0.64);
    const fade = 1 - range(progress, 0.64, 0.8);
    if (ref.current) ref.current.scale.setScalar(0.08 + t * 14);
    if (mat.current) mat.current.opacity = t * 0.96 * fade;
  });

  return (
    <mesh ref={ref} position={[0, 0.05, 1.2]}>
      <circleGeometry args={[1, 64]} />
      <meshBasicMaterial ref={mat} color="#070605" transparent opacity={0} toneMapped={false} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#070605"]} />
      <PhotoStill />
      <BlackCover />
      <CameraRig />
    </>
  );
}

export function WebGLCanvas() {
  return (
    <div className="webgl-root">
      <Canvas
        camera={{ position: [0, 0.08, 4.2], fov: 28 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: NoToneMapping,
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
