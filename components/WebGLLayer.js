"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float noise(vec2 p) {
    return sin(p.x) * sin(p.y);
  }

  void main() {
    vec2 uv = vUv * 2.5;
    float wave = sin(uv.x * 4.0 + uTime * 0.8) * 0.2
               + sin(uv.y * 6.0 - uTime * 0.6) * 0.15;
    float n = noise(uv + wave);
    float mixVal = smoothstep(0.1, 0.9, n * 0.5 + 0.5);
    vec3 color = mix(uColorA, uColorB, mixVal);
    gl_FragColor = vec4(color, 0.9);
  }
`;

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin((position.x + position.y) * 2.0 + uTime * 0.8) * 0.08;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

function Ribbon() {
  const mesh = useRef();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#cfe1ff") },
      uColorB: { value: new THREE.Color("#9bc2ff") },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.material.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <planeGeometry args={[8, 4, 64, 64]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function WebGLLayer() {
  return (
    <div className="webgl-wrap" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 38 }}
        gl={{ antialias: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.6} />
        <Ribbon />
      </Canvas>
    </div>
  );
}
