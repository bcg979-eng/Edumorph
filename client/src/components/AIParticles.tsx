import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AIParticles() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const root = ref.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, root.clientWidth / root.clientHeight, 0.1, 1000);
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(root.clientWidth, root.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    root.appendChild(renderer.domElement);

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(1200);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 34;
      positions[i + 1] = (Math.random() - 0.5) * 18;
      positions[i + 2] = (Math.random() - 0.5) * 18;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: "#4df2d7", size: 0.055, transparent: true, opacity: 0.75 });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      particles.rotation.y += 0.0009;
      particles.rotation.x += 0.00035;
      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      camera.aspect = root.clientWidth / root.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(root.clientWidth, root.clientHeight);
    };
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      root.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="pointer-events-none absolute inset-0 opacity-70" />;
}
