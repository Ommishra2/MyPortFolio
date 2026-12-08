'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { MotionValue } from 'framer-motion';

// Small deterministic value-noise so the range looks the same on every load.
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// Ridged fbm: sharp crests like Himalayan aretes.
function ridged(x: number, y: number) {
  let sum = 0, amp = 0.5, freq = 1, prev = 1;
  for (let i = 0; i < 6; i++) {
    let n = 1 - Math.abs(noise(x * freq, y * freq) * 2 - 1);
    n *= n;
    sum += n * amp * prev;
    prev = n;
    freq *= 2.03;
    amp *= 0.5;
  }
  return sum;
}

export function MountainScene({ progress }: { progress: MotionValue<number> }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color('#0b1426');
    scene.background = skyColor;
    scene.fog = new THREE.FogExp2(skyColor, 0.0105);

    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 400);

    // Terrain
    const SIZE = 220, SEG = 260;
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const rock = new THREE.Color('#1b2333'), scree = new THREE.Color('#3b4458'), snow = new THREE.Color('#eef4ff');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      // Massif rises toward the back (negative z) with a dominant summit.
      const back = THREE.MathUtils.smoothstep(-z, -60, 90);
      const summit = Math.exp(-((x - 6) ** 2 + (z + 70) ** 2) / 900) * 26;
      const h = ridged(x * 0.018 + 10, z * 0.018 + 4) * (8 + back * 34) + summit - 6;
      pos.setY(i, h);
      const t = THREE.MathUtils.clamp((h - 6) / 14, 0, 1);
      tmp.copy(rock).lerp(scree, Math.min(1, t * 2));
      if (h > 13) tmp.lerp(snow, THREE.MathUtils.clamp((h - 13) / 6, 0, 1));
      colors.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const terrain = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, flatShading: true }),
    );
    scene.add(terrain);

    // Lights: cold sky fill + low warm alpenglow sun.
    scene.add(new THREE.HemisphereLight('#9ec5ff', '#0a0f1c', 0.55));
    const sun = new THREE.DirectionalLight('#ffb37a', 2.4);
    sun.position.set(-80, 40, -60);
    scene.add(sun);
    const rim = new THREE.DirectionalLight('#7dd3fc', 0.6);
    rim.position.set(60, 30, 40);
    scene.add(rim);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(1500 * 3);
    for (let i = 0; i < 1500; i++) {
      const r = 180, th = Math.random() * Math.PI * 2, ph = Math.random() * Math.PI * 0.45;
      starPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) + 10, r * Math.sin(ph) * Math.sin(th)], i * 3);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#cfe3ff', size: 0.6, sizeAttenuation: true, fog: false, transparent: true, opacity: 0.85 }));
    scene.add(stars);

    // Snowfall
    const FLAKES = reduce ? 0 : 1800;
    const snowGeo = new THREE.BufferGeometry();
    const snowPos = new Float32Array(FLAKES * 3);
    for (let i = 0; i < FLAKES; i++) snowPos.set([(Math.random() - 0.5) * 120, Math.random() * 50, (Math.random() - 0.5) * 120], i * 3);
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const flakes = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.18, transparent: true, opacity: 0.8, depthWrite: false }));
    scene.add(flakes);

    // Pointer parallax
    const pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer);

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // Pause rendering when hero is off-screen.
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(mount);

    const start = new THREE.Vector3(0, 9, 70), end = new THREE.Vector3(4, 30, -18);
    const look = new THREE.Vector3();
    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const p = THREE.MathUtils.smootherstep(progress.get(), 0, 1);
      eased.x += (pointer.x - eased.x) * 0.04;
      eased.y += (pointer.y - eased.y) * 0.04;

      camera.position.lerpVectors(start, end, p);
      camera.position.x += eased.x * 4;
      camera.position.y += -eased.y * 1.5 + (reduce ? 0 : Math.sin(t * 0.4) * 0.15);
      look.set(6 + eased.x * 6, 16 + p * 6, -70);
      camera.lookAt(look);

      // Sky shifts from night blue to dawn as you climb.
      sun.intensity = 1.6 + p * 2.2;
      sun.position.y = 25 + p * 45;
      stars.material.opacity = 0.85 - p * 0.55;

      if (FLAKES) {
        const arr = snowGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < FLAKES; i++) {
          arr[i * 3 + 1] -= 0.05 + (i % 7) * 0.006;
          arr[i * 3] += Math.sin(t + i) * 0.01 + 0.015;
          if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 50;
        }
        snowGeo.attributes.position.needsUpdate = true;
        flakes.position.copy(camera.position).setY(0);
      }
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      starGeo.dispose();
      snowGeo.dispose();
      (terrain.material as THREE.Material).dispose();
      stars.material.dispose();
      (flakes.material as THREE.Material).dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [progress]);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden />;
}
