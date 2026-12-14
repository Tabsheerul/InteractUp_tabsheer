import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroStageAudit3DProps {
  theme: 'daylight' | 'midnight';
  dropProgressRef: React.MutableRefObject<number>;
}

/**
 * Builds a dark HDR studio environment with bright window cards (MengTo `3d-metal-material`
 * technique) so conductors reflect crisp specular window edges instead of grey blur.
 */
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color().setRGB(0.035, 0.038, 0.048, THREE.LinearSRGBColorSpace);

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

  // 4x3 softbox window panes (crisp highlights on curved steel/brass)
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      addCard(
        0.95,
        1.1,
        [-4.5 + col * 1.22, 2.8 + row * 1.38, 4.6],
        [0, 0.2, 0],
        [3.4, 3.2, 2.8]
      );
    }
  }
  // Cool cyan/violet side strip
  addCard(2.8, 5.2, [6.2, 1.8, 2.2], [0, 0.2, 0], [0.55, 0.65, 1.05]);
  // Warm amber key-rim strip from behind
  addCard(2.2, 4.8, [2.2, 2.4, -5.6], [0, 0.2, 0], [1.6, 1.2, 0.8]);
  // Top overhead fill card
  addCard(7.5, 2.4, [0, 6.2, 0], [0, 0, 0], [0.6, 0.62, 0.72]);
  // Subtle warm floor bounce
  addCard(8.5, 8.5, [0, -4.2, 0], [0, 0, 0], [0.16, 0.12, 0.09]);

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

/** Procedural woven steel wire-mesh normal & roughness maps for the microphone grille. */
function createGrilleTextures(): { bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const size = 256;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = '#18181b';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#9a9a9a';
  rCtx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const grad = bCtx.createRadialGradient(
        x + step * 0.5,
        y + step * 0.5,
        1,
        x + step * 0.5,
        y + step * 0.5,
        step * 0.55
      );
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.65, '#888888');
      grad.addColorStop(1, '#101014');
      bCtx.fillStyle = grad;
      bCtx.beginPath();
      bCtx.arc(x + step * 0.5, y + step * 0.5, step * 0.46, 0, Math.PI * 2);
      bCtx.fill();

      rCtx.fillStyle = (x + y) % (step * 2) === 0 ? '#323232' : '#565656';
      rCtx.beginPath();
      rCtx.arc(x + step * 0.5, y + step * 0.5, step * 0.34, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(9, 6);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(9, 6);

  return { bumpMap, roughnessMap };
}

/** Procedural brushed anodized metal roughness texture (horizontal lathe streaks). */
function createBrushedTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#525252';
  ctx.fillRect(0, 0, w, h);

  for (let y = 0; y < h; y++) {
    const shade = 46 + Math.floor(Math.random() * 58);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, w, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  return tex;
}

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
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const envTex = buildStudioEnvironment(renderer);
    scene.environment = envTex;

    const hemiLight = new THREE.HemisphereLight('#eef2ff', '#11131c', 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff5e6', 2.4);
    keyLight.position.set(-4, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.SpotLight('#8b5cf6', 24, 20, Math.PI * 0.25, 0.65, 1.5);
    rimLight.position.set(4.5, 4, -3.5);
    scene.add(rimLight);

    // =====================================================
    // PHOTOREALISTIC STUDIO CONDENSER MICROPHONE RIG
    // =====================================================
    const micRig = new THREE.Group();
    micRig.position.set(1.8, -0.35, 0);
    micRig.rotation.set(0.08, -0.45, 0.04);
    scene.add(micRig);

    const { bumpMap: grilleBump, roughnessMap: grilleRough } = createGrilleTextures();
    const brushedMap = createBrushedTexture();

    // True conductor linear F0 materials (MengTo `3d-metal-material`)
    const steelMeshMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setRGB(0.58, 0.59, 0.62, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.36,
      roughnessMap: grilleRough,
      bumpMap: grilleBump,
      bumpScale: 0.032,
      envMap: envTex,
      envMapIntensity: 1.15,
    });

    const gunmetalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setRGB(0.18, 0.19, 0.22, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.28,
      roughnessMap: brushedMap,
      anisotropy: 0.85,
      envMap: envTex,
      envMapIntensity: 1.05,
    });

    const brassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setRGB(0.89, 0.72, 0.36, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.16,
      roughnessMap: brushedMap,
      clearcoat: 0.2,
      envMap: envTex,
      envMapIntensity: 1.1,
    });

    const mattePlinthMat = new THREE.MeshStandardMaterial({
      color: '#11131c',
      metalness: 0.12,
      roughness: 0.84,
      roughnessMap: brushedMap,
    });

    // 1. Acoustic Head Grille + Inner Dark Foam Pop Core
    const innerFoam = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.42, 0.62, 12, 32),
      new THREE.MeshStandardMaterial({ color: '#0b0c10', metalness: 0, roughness: 0.95 })
    );
    innerFoam.position.y = 1.18;
    micRig.add(innerFoam);

    const headGrille = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 0.68, 24, 48), steelMeshMat);
    headGrille.position.y = 1.18;
    headGrille.castShadow = true;
    micRig.add(headGrille);

    // Dual Protective Grille Rim Bands (Beveled Tori)
    const headBandMid = new THREE.Mesh(new THREE.TorusGeometry(0.485, 0.022, 18, 64), brassMat);
    headBandMid.rotation.x = Math.PI * 0.5;
    headBandMid.position.y = 1.16;
    const headCollar = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.03, 18, 64), brassMat);
    headCollar.rotation.x = Math.PI * 0.5;
    headCollar.position.y = 0.82;
    micRig.add(headBandMid, headCollar);

    // 2. Brushed Anodized Mic Body + Recessed Gain Dial & Live Status LED
    const micBody = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.39, 1.32, 48), gunmetalMat);
    micBody.position.y = 0.15;
    micBody.castShadow = true;
    micRig.add(micBody);

    const bodyBevelTop = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.45, 0.09, 48), gunmetalMat);
    bodyBevelTop.position.y = 0.78;
    const bodyBevelBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.31, 0.14, 48), brassMat);
    bodyBevelBottom.position.y = -0.56;
    micRig.add(bodyBevelTop, bodyBevelBottom);

    // Recessed Live Stage Indicator Ring + Knurled Gain Knob
    const statusLed = new THREE.Mesh(
      new THREE.TorusGeometry(0.445, 0.012, 12, 64),
      new THREE.MeshStandardMaterial({
        color: '#22c55e',
        emissive: '#22c55e',
        emissiveIntensity: 1.8,
      })
    );
    statusLed.rotation.x = Math.PI * 0.5;
    statusLed.position.y = 0.56;

    const gainKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 24), brassMat);
    gainKnob.rotation.x = Math.PI * 0.5;
    gainKnob.position.set(0, 0.22, 0.43);
    micRig.add(statusLed, gainKnob);

    // 3. Yoke U-Bracket + Thumb Screws + Heavy Weighted Stage Base
    const yokeArmL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1.25, 0.14), gunmetalMat);
    yokeArmL.position.set(-0.56, -0.05, 0);
    const yokeArmR = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1.25, 0.14), gunmetalMat);
    yokeArmR.position.set(0.56, -0.05, 0);
    const yokeCross = new THREE.Mesh(new THREE.BoxGeometry(1.19, 0.09, 0.16), gunmetalMat);
    yokeCross.position.set(0, -0.7, 0);

    const screwL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 20), brassMat);
    screwL.rotation.z = Math.PI * 0.5;
    screwL.position.set(-0.62, 0.18, 0);
    const screwR = screwL.clone();
    screwR.position.set(0.62, 0.18, 0);

    const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.65, 32), gunmetalMat);
    standStem.position.set(0, -1.04, 0);

    const deskBase = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.96, 0.14, 64), mattePlinthMat);
    deskBase.position.set(0, -1.42, 0);
    deskBase.receiveShadow = true;

    const baseBrassRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.016, 14, 72), brassMat);
    baseBrassRing.rotation.x = Math.PI * 0.5;
    baseBrassRing.position.set(0, -1.36, 0);

    micRig.add(
      yokeArmL,
      yokeArmR,
      yokeCross,
      screwL,
      screwR,
      standStem,
      deskBase,
      baseBrassRing
    );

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

      // Throttle subtle idle sway to ~30fps when pointer/scroll are settled; full 60fps during motion
      const isInteracting =
        now - lastInteractionTime < 900 || Math.abs(lerpedDrop - dropProgressRef.current) > 0.002;
      if (!isInteracting && now - lastRenderTime < 32) return;
      lastRenderTime = now;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const damp = prefersReduced ? 1 : 1 - Math.pow(1 - 0.1, delta * 60);

      pointer.lx = THREE.MathUtils.lerp(pointer.lx, pointer.x, damp);
      pointer.ly = THREE.MathUtils.lerp(pointer.ly, pointer.y, damp);
      lerpedDrop = THREE.MathUtils.lerp(lerpedDrop, dropProgressRef.current, damp);

      const isNarrow = container.clientWidth < 900;
      micRig.position.set(isNarrow ? 0.18 : 2.38, isNarrow ? -0.15 : 0.08, 0);
      micRig.scale.setScalar(isNarrow ? 0.65 : 0.88);

      // Photographic 50mm dolly move during Hero Drop scroll
      const camZ = 6.35 - lerpedDrop * 1.45;
      const camY = 0.68 + lerpedDrop * 0.7 + pointer.ly * 0.2;
      const camX = (isNarrow ? 0 : -0.12) + pointer.lx * 0.36;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(micRig.position.x * 0.46, 0.12 - lerpedDrop * 0.2, 0);

      if (!prefersReduced) {
        micRig.rotation.y = -0.45 + Math.sin(elapsed * 0.45) * 0.16 + pointer.lx * 0.3;
        micRig.rotation.x = 0.06 + pointer.ly * 0.12;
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
      grilleBump.dispose();
      grilleRough.dispose();
      brushedMap.dispose();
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-25 sm:opacity-45 lg:opacity-100 transition-opacity duration-300"
    />
  );
}
