import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { StreakTier } from '../../data/interactupData';

interface TrophyForge3DProps {
  tier: StreakTier;
  streakCount: number;
}

export function TrophyForge3D({ tier, streakCount }: TrophyForge3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tierRef = useRef(tier);
  const countRef = useRef(streakCount);

  useEffect(() => {
    tierRef.current = tier;
  }, [tier]);

  useEffect(() => {
    countRef.current = streakCount;
  }, [streakCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.3, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTex.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const dirLight = new THREE.DirectionalLight('#fff8eb', 2.6);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    const accentLight = new THREE.PointLight('#E85D2F', 12, 20);
    accentLight.position.set(-3, -2, 3);
    scene.add(accentLight);

    const crestGroup = new THREE.Group();
    scene.add(crestGroup);

    const medalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(tierRef.current.materialColor),
      emissive: new THREE.Color(tierRef.current.emissiveColor),
      emissiveIntensity: 0.35,
      metalness: tierRef.current.metalness,
      roughness: tierRef.current.roughness,
    });

    const coreOcta = new THREE.Mesh(new THREE.OctahedronGeometry(1.18, 2), medalMat);
    crestGroup.add(coreOcta);

    const outerBezel = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.09, 24, 96), medalMat);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.03, 16, 96), medalMat);
    outerBezel.rotation.x = 0.25;
    innerRing.rotation.set(-0.4, 0.3, 0);
    crestGroup.add(outerBezel, innerRing);

    const glassShield = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.42, 1),
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        transmission: 0.85,
        roughness: 0.1,
        ior: 1.5,
        dispersion: 1.0,
        transparent: true,
        opacity: 0.36,
      })
    );
    crestGroup.add(glassShield);

    // Pointer drag spin
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotVelX = 0;
    let rotVelY = 0.008;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      rotVelY = dx * 0.006;
      rotVelX = dy * 0.004;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    const targetColor = new THREE.Color();
    const targetEmissive = new THREE.Color();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const damp = 1 - Math.pow(1 - 0.08, delta * 60);

      targetColor.set(tierRef.current.materialColor);
      targetEmissive.set(tierRef.current.emissiveColor);
      medalMat.color.lerp(targetColor, damp);
      medalMat.emissive.lerp(targetEmissive, damp);
      medalMat.metalness = THREE.MathUtils.lerp(medalMat.metalness, tierRef.current.metalness, damp);
      medalMat.roughness = THREE.MathUtils.lerp(medalMat.roughness, tierRef.current.roughness, damp);

      crestGroup.rotation.y += rotVelY + delta * 0.45;
      crestGroup.rotation.x = THREE.MathUtils.lerp(crestGroup.rotation.x, rotVelX * 6, damp);
      rotVelX *= 0.94;
      rotVelY *= 0.94;

      const scaleTarget = 1 + Math.min(countRef.current, 6) * 0.035;
      crestGroup.scale.setScalar(THREE.MathUtils.lerp(crestGroup.scale.x, scaleTarget, damp));
      outerBezel.rotation.z += delta * 0.4;
      innerRing.rotation.y -= delta * 0.6;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
      envTex.dispose();
      renderer.dispose();
      if (el.parentNode === container) container.removeChild(el);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[320px] sm:h-[380px] cursor-grab active:cursor-grabbing relative"
      title="Drag to inspect 3D Streak Medallion"
    />
  );
}
