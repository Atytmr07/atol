"use client";

import { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Aurora — fragment shader on a fullscreen plane. Mouse-reactive turquoise
 * wave that's barely visible on white, lush on dark.
 */
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uDark;
  uniform vec3 uAccent;
  uniform vec3 uAccentDeep;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2(uv.x * aspect, uv.y);
    vec2 m = vec2(uMouse.x * aspect, uMouse.y);
    float dm = distance(p, m);

    float t = uTime * 0.12;
    vec2 q = p * 1.6 + vec2(0.0, t);
    q += vec2(fbm(q * 1.3 + t), fbm(q * 1.1 - t)) * 0.6;
    float n = fbm(q);

    float band = sin((p.x + p.y) * 3.0 + t * 4.0 + n * 3.0) * 0.5 + 0.5;
    band = pow(band, 2.6);

    float halo = smoothstep(0.55, 0.0, dm);
    float intensity = band * (0.4 + halo * 0.9);

    vec3 col = mix(uAccentDeep, uAccent, intensity);
    float baseAlpha = mix(0.06, 0.32, uDark);
    float a = intensity * baseAlpha + halo * 0.05;

    float vign = smoothstep(1.2, 0.2, length(uv - 0.5));
    a *= mix(0.6, 1.0, vign);

    gl_FragColor = vec4(col, a);
  }
`;

function AuroraPlane({ darkRef }: { darkRef: React.MutableRefObject<number> }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5));

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetMouse.current.set(
        e.clientX / window.innerWidth,
        1 - e.clientY / window.innerHeight
      );
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uDark: { value: 0 },
      uAccent: { value: new THREE.Color(0.353, 0.765, 0.784) },
      uAccentDeep: { value: new THREE.Color(0.106, 0.322, 0.396) }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((_, delta) => {
    if (!matRef.current) return;
    const u = matRef.current.uniforms;
    u.uTime.value += delta;
    u.uResolution.value.set(size.width, size.height);
    u.uDark.value = darkRef.current;
    mouseRef.current.lerp(targetMouse.current, 0.06);
    u.uMouse.value.copy(mouseRef.current);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function HeroAurora() {
  const darkRef = useRef(0);

  useEffect(() => {
    const sync = () => {
      const t = document.documentElement.getAttribute("data-theme");
      darkRef.current = t === "dark" ? 1 : 0;
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
    return () => obs.disconnect();
  }, []);

  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 1], near: 0, far: 2 }}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      dpr={[1, 1.5]}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <AuroraPlane darkRef={darkRef} />
    </Canvas>
  );
}
