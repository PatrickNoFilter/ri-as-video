import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";

const Route: React.FC = () => {
  const line = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.15, 0.72, 0.62),
      new THREE.Vector3(0.1, 2.05, 0.2),
      new THREE.Vector3(0.95, -0.55, 0.86)
    );
    const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(120));
    const mat = new THREE.LineDashedMaterial({ color: "#E8B04B", dashSize: 0.06, gapSize: 0.045 });
    const l = new THREE.Line(geo, mat);
    l.computeLineDistances();
    return l;
  }, []);
  return (
    <group>
      <primitive object={line} />
      <mesh position={[-1.15, 0.72, 0.62]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color="#E8B04B" />
      </mesh>
      <mesh position={[0.95, -0.55, 0.86]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color="#E8B04B" />
      </mesh>
    </group>
  );
};

export const Globe3D: React.FC<{ size?: number }> = ({ size = 420 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <div style={{ width: size, height: size }}>
      <ThreeCanvas
        width={size}
        height={size}
        camera={{ fov: 40, position: [0, 0, 4.8] }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 3, 5]} intensity={1.5} color="#FFE3B0" />
        <pointLight position={[-4, -2, 3]} intensity={0.6} color="#5FD3A6" />
        <group rotation={[0.28, t * 0.28, 0.08]}>
          <mesh>
            <sphereGeometry args={[1.35, 64, 64]} />
            <meshStandardMaterial color="#10141A" roughness={0.45} metalness={0.4} />
          </mesh>
          <mesh>
            <sphereGeometry args={[1.36, 24, 24]} />
            <meshBasicMaterial color="#3A3F47" wireframe transparent opacity={0.35} />
          </mesh>
          <mesh rotation={[Math.PI / 2.15, 0.35, 0]}>
            <torusGeometry args={[1.8, 0.006, 12, 220]} />
            <meshBasicMaterial color="#E8B04B" transparent opacity={0.75} />
          </mesh>
          <Route />
        </group>
      </ThreeCanvas>
    </div>
  );
};
