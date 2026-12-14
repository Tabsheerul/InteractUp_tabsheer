import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { CommitteeMember } from '../../data/interactupData';

interface CommitteeOrbital3DProps {
  members: CommitteeMember[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function CommitteeOrbital3D({ members, activeIndex, onSelect }: CommitteeOrbital3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIdxRef = useRef(activeIndex);
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 2.2, 8.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTex.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const dirLight = new THREE.DirectionalLight('#fff5e4', 2.2);
    dirLight.position.set(5, 8, 5);
    scene.add(dirLight);

    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Central Governance Sun
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.85, 2),
      new THREE.MeshStandardMaterial({
        color: '#E5A93C',
        emissive: '#9a5b0c',
        emissiveIntensity: 0.45,
        metalness: 0.94,
        roughness: 0.16,
      })
    );
    orbitGroup.add(core);

    const trackRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.02, 12, 120),
      new THREE.MeshStandardMaterial({ color: '#5B7CFA', metalness: 0.85, roughness: 0.25 })
    );
    trackRing.rotation.x = Math.PI * 0.5;
    orbitGroup.add(trackRing);

    // 11 Member Satellites
    const nodeGeo = new THREE.OctahedronGeometry(0.34, 1);
    const interactiveMeshes: THREE.Mesh[] = [];
    members.forEach((m, idx) => {
      const isLeader = m.role === 'President' || m.role === "Founder's Office";
      const mat = new THREE.MeshStandardMaterial({
        color: isLeader ? '#E85D2F' : '#5B7CFA',
        emissive: isLeader ? '#7c2d12' : '#1e3a8a',
        emissiveIntensity: 0.35,
        metalness: 0.85,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const angle = (idx / members.length) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 3.2, Math.sin(angle * 2) * 0.38, Math.sin(angle) * 3.2);
      mesh.userData.index = idx;
      interactiveMeshes.push(mesh);
      orbitGroup.add(mesh);
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.index;
        if (typeof hitIdx === 'number') {
          onSelectRef.current(hitIdx);
        }
      }
    };
    renderer.domElement.addEventListener('click', onClick);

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

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const damp = 1 - Math.pow(1 - 0.08, delta * 60);

      orbitGroup.rotation.y += delta * 0.22;
      core.rotation.y -= delta * 0.4;

      interactiveMeshes.forEach((mesh, idx) => {
        const isActive = idx === activeIdxRef.current;
        const targetScale = isActive ? 1.65 : 1.0;
        mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, damp));
        mesh.rotation.y += delta * (isActive ? 1.4 : 0.4);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, isActive ? 1.4 : 0.3, damp);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('click', onClick);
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
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [members]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[300px] sm:h-[360px] cursor-pointer"
      title="Click any orbital 3D node to inspect Core Committee member"
    />
  );
}
