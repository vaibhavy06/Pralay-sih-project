import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface TopographicCanvasProps {
  interactive?: boolean;
  rainIntensity?: number;
  height?: string;
}

export const TopographicCanvas: React.FC<TopographicCanvasProps> = ({
  interactive = true,
  rainIntensity = 50,
  height = "100%"
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || window.innerWidth;
    const heightPx = containerRef.current.clientHeight || 500;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080c14');
    scene.fog = new THREE.FogExp2('#080c14', 0.015);

    const camera = new THREE.PerspectiveCamera(45, width / heightPx, 0.1, 1000);
    camera.position.set(0, 45, 65);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // 1. Create Terrain Geometry (Himalayan Ridge Model)
    const gridWidth = 100;
    const gridHeight = 100;
    const geometry = new THREE.PlaneGeometry(80, 80, gridWidth - 1, gridHeight - 1);
    geometry.rotateX(-Math.PI / 2);

    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // Sinusoidal Himalayan ridge generation
      const elevation =
        Math.sin(x * 0.1) * Math.cos(z * 0.1) * 8.0 +
        Math.sin(x * 0.25 + z * 0.2) * 3.5 +
        Math.cos(x * 0.05) * 5.0;
      pos.setY(i, Math.max(elevation, -2.0));
    }
    geometry.computeVertexNormals();

    // Wireframe contour material + solid wireframe
    const terrainMaterial = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      roughness: 0.8
    });

    const terrainMesh = new THREE.Mesh(geometry, terrainMaterial);
    scene.add(terrainMesh);

    // 2. River Flow Path (Blue line)
    const riverPoints = [];
    for (let t = -40; t <= 40; t += 2) {
      const rx = Math.sin(t * 0.15) * 12;
      const rz = t;
      const ry = 0.5;
      riverPoints.push(new THREE.Vector3(rx, ry, rz));
    }
    const riverGeometry = new THREE.BufferGeometry().setFromPoints(riverPoints);
    const riverMaterial = new THREE.LineBasicMaterial({ color: 0x06b6d4, linewidth: 3 });
    const riverLine = new THREE.Line(riverGeometry, riverMaterial);
    scene.add(riverLine);

    // 3. Rain Particle System
    const particleCount = 1200;
    const rainGeometry = new THREE.BufferGeometry();
    const rainPositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * 90;
      rainPositions[i * 3 + 1] = Math.random() * 60;
      rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 90;
    }

    rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    const rainMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.35,
      transparent: true,
      opacity: 0.6
    });

    const rainParticles = new THREE.Points(rainGeometry, rainMaterial);
    scene.add(rainParticles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight.position.set(20, 50, 20);
    scene.add(dirLight);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Slow terrain rotation
      if (interactive) {
        terrainMesh.rotation.y += delta * 0.05;
        riverLine.rotation.y += delta * 0.05;
      }

      // Rain drop update
      const positions = rainParticles.geometry.attributes.position.array as Float32Array;
      const speed = (rainIntensity / 50.0) * 45.0;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] -= speed * delta;
        if (positions[i * 3 + 1] < 0) {
          positions[i * 3 + 1] = 60;
        }
      }
      rainParticles.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const newW = containerRef.current.clientWidth;
      const newH = containerRef.current.clientHeight || 500;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [interactive, rainIntensity]);

  return (
    <div
      ref={containerRef}
      className="w-full relative overflow-hidden rounded-xl bg-slate-950/40 border border-slate-800/60"
      style={{ height }}
    />
  );
};
