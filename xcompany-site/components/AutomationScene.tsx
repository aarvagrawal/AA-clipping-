"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AutomationScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      root.classList.add("scene-fallback");
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(root.clientWidth, root.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    root.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, root.clientWidth / Math.max(root.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0, 9.8);
    scene.add(new THREE.AmbientLight(0xc7ffd0, 1.2));

    const key = new THREE.PointLight(0xcaff70, 26, 18);
    key.position.set(3, 3, 5);
    scene.add(key);
    const mint = new THREE.PointLight(0x5bd9b0, 18, 16);
    mint.position.set(-4, -2, 3);
    scene.add(mint);

    const group = new THREE.Group();
    scene.add(group);
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 5),
      new THREE.MeshPhysicalMaterial({
        color: 0x18382d, roughness: 0.18, metalness: 0.42, transmission: 0.13,
        thickness: 1.1, clearcoat: 1, clearcoatRoughness: 0.12,
        emissive: 0x183c26, emissiveIntensity: 0.32,
      })
    );
    group.add(core);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.02, 3),
      new THREE.MeshBasicMaterial({ color: 0xcaff70, wireframe: true, transparent: true, opacity: 0.23 })
    );
    group.add(inner);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.72, 2),
      new THREE.MeshBasicMaterial({ color: 0xb9ff65, wireframe: true, transparent: true, opacity: 0.1 })
    );
    shell.rotation.set(0.26, 0.1, 0.4);
    group.add(shell);

    const rings: THREE.Mesh[] = [];
    [
      { r: 2.22, x: 0.9, y: 0.25, z: -0.28, color: 0xcaff70 },
      { r: 2.48, x: 1.28, y: -0.7, z: 0.6, color: 0x67d9ad },
      { r: 1.96, x: 0.1, y: 1.2, z: 1.05, color: 0x8effbf },
    ].forEach((spec) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.r, 0.01, 8, 180),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: 0.56 })
      );
      ring.rotation.set(spec.x, spec.y, spec.z);
      group.add(ring);
      rings.push(ring);
    });

    const positions = [
      new THREE.Vector3(-3.05, 0.7, 0.2),
      new THREE.Vector3(2.88, 1.2, -0.3),
      new THREE.Vector3(2.72, -1.65, 0.5),
      new THREE.Vector3(-2.7, -1.45, -0.4),
    ];
    const nodes: THREE.Mesh[] = [];
    positions.forEach((position, index) => {
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([position.clone(), new THREE.Vector3(position.x * 0.35, position.y * 0.35, 0)]),
        new THREE.LineBasicMaterial({ color: index % 2 ? 0x70dcb1 : 0xcaff70, transparent: true, opacity: 0.35 })
      );
      group.add(line);

      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0xcaff70, emissive: 0x9ee94b, emissiveIntensity: 1.4 })
      );
      node.position.copy(position);
      group.add(node);
      nodes.push(node);

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.17, 0.008, 6, 32),
        new THREE.MeshBasicMaterial({ color: 0xcaff70, transparent: true, opacity: 0.52 })
      );
      halo.position.copy(position);
      halo.lookAt(camera.position);
      group.add(halo);
    });

    const count = 360;
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      data[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(data, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xd6ff9a, size: 0.017, transparent: true, opacity: 0.62 })
    );
    group.add(particles);

    let tick = 0;
    let raf = 0;
    const draw = () => {
      if (!reduced) {
        tick += 0.004;
        group.rotation.y = Math.sin(tick * 0.7) * 0.14 + tick * 0.08;
        group.rotation.x = Math.sin(tick * 0.55) * 0.08;
        core.rotation.y -= 0.0018;
        inner.rotation.y += 0.0024;
        inner.rotation.x += 0.0011;
        shell.rotation.z += 0.0007;
        rings.forEach((ring, index) => {
          ring.rotation.z += (index % 2 ? -1 : 1) * 0.0011;
          ring.rotation.x += 0.0005;
        });
        particles.rotation.y -= 0.0007;
        nodes.forEach((node, index) => node.scale.setScalar(1 + Math.sin(tick * 2.2 + index * 1.7) * 0.15));
        key.intensity = 25 + Math.sin(tick * 1.5) * 4;
      }
      renderer.render(scene, camera);
      if (!reduced && !document.hidden) raf = requestAnimationFrame(draw);
    };
    draw();

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) draw();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const resize = () => {
      camera.aspect = root.clientWidth / Math.max(root.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(root.clientWidth, root.clientHeight);
      if (reduced) renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="automation-scene" role="img" aria-label="Animated three-dimensional network of connected AI systems" />;
}