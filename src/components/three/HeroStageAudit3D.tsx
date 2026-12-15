import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroStageAudit3DProps {
  theme: 'daylight' | 'midnight';
  dropProgressRef: React.MutableRefObject<number>;
}

/**
 * Builds a dark HDR studio environment with bright window cards (MengTo `3d-metal-material`
 * technique) so sculpted conductors and refractive glass catch crisp architectural reflections.
 */
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color().setRGB(0.032, 0.036, 0.052, THREE.LinearSRGBColorSpace);

  const addCard = (
    w: number,
    h: number,
    pos: [number, number, number],
    look: [number, number, number],
    rgb: [number, number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2], THREE.LinearSRGBColorSpace),
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(look[0], look[1], look[2]);
    studio.add(mesh);
  };

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      addCard(
        0.95,
        1.1,
        [-4.5 + col * 1.22, 2.8 + row * 1.38, 4.6],
        [0, 0.1, 0],
        [3.3, 3.2, 3.0]
      );
    }
  }
  addCard(3.0, 5.2, [6.2, 1.6, 2.2], [0, 0, 0], [0.42, 0.95, 0.85]);
  addCard(2.4, 4.8, [-4.2, 2.2, -4.8], [0, 0, 0], [1.1, 0.55, 1.9]);
  addCard(7.5, 2.4, [0, 6.2, 0], [0, 0, 0], [0.7, 0.72, 0.88]);
  addCard(8.5, 8.5, [0, -4.2, 0], [0, 0, 0], [0.18, 0.14, 0.25]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const target = pmrem.fromScene(studio, 0.008);
  studio.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return target.texture;
}

/**
 * Interactive 3D Kinetic Voice & Campus Constellation Astrolabe:
 * Symbolizes voices radiating outward, intersecting debate & leadership circles,
 * and 45+ connected campus chapters orbiting an iridescent core.
 */
export function HeroStageAudit3D({ theme, dropProgressRef }: HeroStageAudit3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      40
    );

    const maxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(maxDpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const envTex = buildStudioEnvironment(renderer);
    scene.environment = envTex;

    const hemiLight = new THREE.HemisphereLight('#eef2ff', '#11131c', 0.5);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff5e6', 2.4);
    keyLight.position.set(-4, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.SpotLight('#8b5cf6', 26, 20, Math.PI * 0.28, 0.65, 1.4);
    rimLight.position.set(4.5, 4, -3.5);
    scene.add(rimLight);

    // =====================================================
    // KINETIC RESONANCE & CAMPUS CONSTELLATION ASTROLABE
    // =====================================================
    const rig = new THREE.Group();
    scene.add(rig);

    const indigoChromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setRGB(0.24, 0.22, 0.68, THREE.LinearSRGBColorSpace),
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.65,
      iridescenceIOR: 1.45,
      envMap: envTex,
      envMapIntensity: 1.25,
    });

    const obsidianSteelMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setRGB(0.14, 0.15, 0.22, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.18,
      clearcoat: 0.6,
      envMap: envTex,
      envMapIntensity: 1.15,
    });

    const brassGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setRGB(0.92, 0.75, 0.38, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.16,
      clearcoat: 0.4,
      envMap: envTex,
      envMapIntensity: 1.2,
    });

    const emeraldMat = new THREE.MeshStandardMaterial({
      color: '#22c55e',
      emissive: '#16a34a',
      emissiveIntensity: 1.25,
      roughness: 0.2,
      metalness: 0.3,
    });

    // 1. Layered Iridescent Voice Core + Glass Shell
    const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.56, 2), indigoChromeMat);
    const coreShell = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.38, 0.11, 128, 24, 2, 3),
      brassGoldMat
    );
    const innerGlowRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.015, 16, 72), emeraldMat);
    innerGlowRing.rotation.x = Math.PI * 0.42;
    rig.add(coreMesh, coreShell, innerGlowRing);

    // 2. Three Precision Gyroscopic Orbital Rings (Speaking, Debate, Live Projects)
    const outerGyro = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.032, 24, 96),
      obsidianSteelMat
    );
    outerGyro.add(outerRing);

    const midGyro = new THREE.Group();
    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.16, 0.026, 22, 84),
      brassGoldMat
    );
    midGyro.add(midRing);

    const innerGyro = new THREE.Group();
    const innerOrbitalRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.02, 20, 72),
      indigoChromeMat
    );
    innerGyro.add(innerOrbitalRing);

    // 8 Campus Milestone Nodes embedded onto the outer gyro ring
    const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16);
    for (let i = 0; i < 8; i++) {
      const theta = (i / 8) * Math.PI * 2;
      const bead = new THREE.Mesh(nodeGeo, i % 2 === 0 ? emeraldMat : brassGoldMat);
      bead.position.set(Math.cos(theta) * 1.42, Math.sin(theta) * 1.42, 0);
      outerGyro.add(bead);
    }

    rig.add(outerGyro, midGyro, innerGyro);

    // 3. Harmonic Kinetic Voice-Wave Halo (48 Instanced Audio-Frequency Pins around equator)
    const barCount = 48;
    const barGeo = new THREE.CapsuleGeometry(0.018, 0.14, 6, 12);
    const waveHalo = new THREE.InstancedMesh(barGeo, emeraldMat, barCount);
    const waveHaloGroup = new THREE.Group();
    waveHaloGroup.rotation.set(0.32, 0.18, -0.18);
    waveHaloGroup.add(waveHalo);
    rig.add(waveHaloGroup);

    const dummy = new THREE.Object3D();

    const pointer = { x: 0, y: 0, lx: 0, ly: 0 };
    let lerpedDrop = 0;
    let lastInteractionTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      lastInteractionTime = performance.now();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let isInView = true;
    let lastRenderTime = 0;

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!isInView || document.hidden) return;
      rafId = requestAnimationFrame(renderFrame);

      const isInteracting =
        now - lastInteractionTime < 900 || Math.abs(lerpedDrop - dropProgressRef.current) > 0.002;
      if (!isInteracting && now - lastRenderTime < 28) return;
      lastRenderTime = now;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damp = prefersReduced ? 1 : 1 - Math.pow(1 - 0.1, delta * 60);

      pointer.lx = THREE.MathUtils.lerp(pointer.lx, pointer.x, damp);
      pointer.ly = THREE.MathUtils.lerp(pointer.ly, pointer.y, damp);
      lerpedDrop = THREE.MathUtils.lerp(lerpedDrop, dropProgressRef.current, damp);

      const isNarrow = container.clientWidth < 900;
      rig.position.set(isNarrow ? 0.15 : 2.35, isNarrow ? 0.05 : 0.08, 0);
      rig.scale.setScalar(isNarrow ? 0.62 : 0.88);

      // Gentle camera parallax as the user scrolls straight down (no zoom trap)
      const camZ = 6.35 - lerpedDrop * 0.45;
      const camY = 0.25 + lerpedDrop * 0.45 + pointer.ly * 0.22;
      const camX = (isNarrow ? 0 : -0.1) + pointer.lx * 0.38;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(rig.position.x * 0.44, 0.05, 0);

      if (!prefersReduced) {
        const pointerBoost = Math.hypot(pointer.lx, pointer.ly) * 0.45;
        rig.rotation.y = pointer.lx * 0.42 + Math.sin(elapsed * 0.35) * 0.14;
        rig.rotation.x = pointer.ly * 0.25;

        coreMesh.rotation.y = elapsed * 0.28;
        coreShell.rotation.x = elapsed * 0.42;
        coreShell.rotation.z = -elapsed * 0.24;
        innerGlowRing.rotation.z = elapsed * 0.55;

        outerGyro.rotation.set(
          0.62 + Math.sin(elapsed * 0.4) * 0.15,
          elapsed * 0.22,
          0.25
        );
        midGyro.rotation.set(
          -0.48 + elapsed * 0.18,
          Math.cos(elapsed * 0.35) * 0.3,
          -0.55
        );
        innerGyro.rotation.set(
          0.95,
          -elapsed * 0.36,
          elapsed * 0.22
        );

        // Undulating 3D Acoustic Voice-Wave Halo around the astrolabe equator
        waveHaloGroup.rotation.y = elapsed * 0.16;
        for (let i = 0; i < barCount; i++) {
          const angle = (i / barCount) * Math.PI * 2;
          const radius = 1.66;
          const wave =
            0.75 +
            0.65 * Math.sin(angle * 4 - elapsed * (2.6 + pointerBoost)) +
            0.35 * Math.cos(angle * 7 + elapsed * 1.9);
          dummy.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 2 + elapsed * 1.4) * 0.09,
            Math.sin(angle) * radius
          );
          dummy.rotation.set(0, -angle, Math.sin(angle + elapsed) * 0.25);
          dummy.scale.set(1, Math.max(0.45, wave), 1);
          dummy.updateMatrix();
          waveHalo.setMatrixAt(i, dummy.matrix);
        }
        waveHalo.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!rafId && isInView && !document.hidden) {
        clock.getDelta();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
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
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [dropProgressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-20 sm:opacity-35 lg:opacity-85 transition-opacity duration-300"
    />
  );
}
