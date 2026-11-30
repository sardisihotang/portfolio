import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { TabId } from '../data/types';

interface GlobalBackgroundCanvasProps {
  theme: 'dark' | 'light';
  activeTab: TabId;
  isSoftwareGl: boolean;
  isMobile: boolean;
  onContextLost: () => void;
}

const TAB_CAMERA_OFFSETS: Record<TabId, [number, number, number]> = {
  home: [0, 0.8, 12],
  about: [-1.4, 1.1, 11.4],
  skills: [1.5, 0.9, 11.8],
  projects: [0.6, 1.4, 10.8],
  certificates: [-1.1, 1.3, 11.6],
  contact: [0, 0.6, 12.6],
};

const _lookTarget = new THREE.Vector3(0, 0, 0);

function DeepSpaceField({
  theme,
  activeTab,
  isSoftwareGl,
  isMobile,
  isPaused,
}: {
  theme: 'dark' | 'light';
  activeTab: TabId;
  isSoftwareGl: boolean;
  isMobile: boolean;
  isPaused: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const shapesGroupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { camera, invalidate } = useThree();

  const count = isMobile ? 200 : 480;

  const { basePositions, livePositions } = useMemo(() => {
    const base = new Float32Array(count * 3);
    const live = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so layout is clean and repeatable
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 19341.123;
      const s3 = Math.sin(i * 39.425) * 28491.771;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      const x = (rx - 0.5) * 24;
      const y = (ry - 0.5) * 14;
      const z = (rz - 0.5) * 14 - 2;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      live[i * 3] = x;
      live[i * 3 + 1] = y;
      live[i * 3 + 2] = z;
    }
    return { basePositions: base, livePositions: live };
  }, [count]);

  const particlesGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(livePositions, 3));
    return geo;
  }, [livePositions]);

  const shapeGeos = useMemo(() => {
    const oct = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.15, 0));
    const ico = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.95, 0));
    const tet = new THREE.EdgesGeometry(new THREE.TetrahedronGeometry(0.85, 0));
    return { oct, ico, tet };
  }, []);

  useEffect(() => {
    return () => {
      particlesGeo.dispose();
      shapeGeos.oct.dispose();
      shapeGeos.ico.dispose();
      shapeGeos.tet.dispose();
    };
  }, [particlesGeo, shapeGeos]);

  useEffect(() => {
    const updatePointer = (clientX: number, clientY: number) => {
      pointerRef.current.x = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerRef.current.y = -((clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        pointerRef.current.x = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
        pointerRef.current.y = THREE.MathUtils.clamp((e.beta - 35) / 35, -1, 1);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, []);

  // Gentle paced renders on software WebGL when tab is visible
  useEffect(() => {
    if (!isSoftwareGl || isPaused) return;
    invalidate();
    const id = window.setInterval(() => {
      if (!document.hidden) invalidate();
    }, 220);
    return () => window.clearInterval(id);
  }, [isSoftwareGl, isPaused, activeTab, theme, invalidate]);

  useFrame((state, delta) => {
    if (isPaused) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speedFactor = theme === 'light' ? 0.55 : 1.0;

    // Tab-aware camera shift + pointer parallax
    const [tabX, tabY, tabZ] = TAB_CAMERA_OFFSETS[activeTab];
    const targetCamX = tabX + pointerRef.current.x * 0.85;
    const targetCamY = tabY + pointerRef.current.y * 0.55;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, tabZ, 3.2, dt);
    _lookTarget.set(tabX * 0.25, 0, -2);
    camera.lookAt(_lookTarget);

    // Interactive cursor particle repulsion with smooth damping
    const pts = pointsRef.current;
    if (pts) {
      const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const cursorWorldX = pointerRef.current.x * 9.5;
      const cursorWorldY = pointerRef.current.y * 5.5;
      const radiusSq = 12.25; // 3.5^2

      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix] + Math.sin(t * 0.25 * speedFactor + i * 0.3) * 0.16;
        const by = basePositions[ix + 1] + Math.cos(t * 0.22 * speedFactor + i * 0.5) * 0.14;
        const bz = basePositions[ix + 2];

        const dx = bx - cursorWorldX;
        const dy = by - cursorWorldY;
        const distSq = dx * dx + dy * dy;

        let tx = bx;
        let ty = by;
        if (distSq < radiusSq && distSq > 0.001) {
          const dist = Math.sqrt(distSq);
          const push = (1 - dist / 3.5) * 1.35;
          tx += (dx / dist) * push;
          ty += (dy / dist) * push;
        }

        arr[ix] = THREE.MathUtils.damp(arr[ix], tx, 6, dt);
        arr[ix + 1] = THREE.MathUtils.damp(arr[ix + 1], ty, 6, dt);
        arr[ix + 2] = bz;
      }
      attr.needsUpdate = true;
    }

    // Slow-drifting wireframe polyhedra
    if (shapesGroupRef.current) {
      shapesGroupRef.current.children.forEach((child, idx) => {
        child.rotation.x += dt * (0.09 + idx * 0.03) * speedFactor;
        child.rotation.y += dt * (0.12 - idx * 0.02) * speedFactor;
      });
    }
  });

  const bgColor = theme === 'dark' ? '#0A0F1C' : '#F5F8FF';
  const gridMain = theme === 'dark' ? '#243B6B' : '#BFD4FA';
  const gridSub = theme === 'dark' ? '#14203B' : '#DCE7FC';
  const particleColor = theme === 'dark' ? '#8CC8FF' : '#5E92F3';
  const primaryWire = theme === 'dark' ? '#4DA3FF' : '#6F9EF6';
  const secondaryWire = theme === 'dark' ? '#8B7CFF' : '#9C94F2';

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fogExp2 attach="fog" args={[bgColor, theme === 'dark' ? 0.048 : 0.042]} />

      {/* Perspective Wireframe Floor Grid */}
      <gridHelper
        args={[44, 36, gridMain, gridSub]}
        position={[0, -4.4, -4]}
      />

      {/* Floating Interactive Particle Field */}
      <points ref={pointsRef} geometry={particlesGeo}>
        <pointsMaterial
          color={particleColor}
          size={theme === 'dark' ? 0.075 : 0.065}
          sizeAttenuation
          transparent
          opacity={theme === 'dark' ? 0.72 : 0.48}
          depthWrite={false}
        />
      </points>

      {/* Slow-Drifting Wireframe Shapes */}
      <group ref={shapesGroupRef}>
        <lineSegments geometry={shapeGeos.oct} position={[-6.2, 2.4, -5.5]}>
          <lineBasicMaterial
            color={primaryWire}
            transparent
            opacity={theme === 'dark' ? 0.34 : 0.28}
          />
        </lineSegments>
        <lineSegments geometry={shapeGeos.ico} position={[6.5, -1.2, -6.2]}>
          <lineBasicMaterial
            color={secondaryWire}
            transparent
            opacity={theme === 'dark' ? 0.3 : 0.25}
          />
        </lineSegments>
        <lineSegments geometry={shapeGeos.tet} position={[3.8, 3.6, -8.5]}>
          <lineBasicMaterial
            color={primaryWire}
            transparent
            opacity={theme === 'dark' ? 0.24 : 0.22}
          />
        </lineSegments>
      </group>
    </>
  );
}

export default function GlobalBackgroundCanvas({
  theme,
  activeTab,
  isSoftwareGl,
  isMobile,
  onContextLost,
}: GlobalBackgroundCanvasProps) {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const onVisibility = () => {
      setIsPaused(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const frameloop = isPaused ? 'never' : isSoftwareGl ? 'demand' : 'always';

  return (
    <div data-testid="global-webgl-bg" className="h-full w-full">
      <Canvas
        dpr={isSoftwareGl ? 1 : [1, 1.5]}
        frameloop={frameloop}
        camera={{ position: [0, 0.8, 12], fov: 46, near: 0.1, far: 60 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              onContextLost();
            },
            false
          );
        }}
      >
        <DeepSpaceField
          theme={theme}
          activeTab={activeTab}
          isSoftwareGl={isSoftwareGl}
          isMobile={isMobile}
          isPaused={isPaused}
        />
      </Canvas>
    </div>
  );
}
