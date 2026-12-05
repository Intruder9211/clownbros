'use client';

import { PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { Ocean, OceanEvents } from './engine';

function Sea({ events, low, calm, onReady }: { events: OceanEvents; low: boolean; calm: boolean; onReady: (ocean: Ocean) => void }) {
  const [ocean, setOcean] = useState<Ocean | null>(null);
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);

  useEffect(() => {
    const created = new Ocean(events, low, calm);
    const detach = created.attach(gl.domElement);
    // Created in an effect so GPU resources are paired with their disposal.
    const frame = requestAnimationFrame(() => {
      setOcean(created);
      onReady(created);
    });
    return () => {
      cancelAnimationFrame(frame);
      detach();
      created.dispose();
    };
  }, [events, low, calm, gl, onReady]);

  useEffect(() => {
    ocean?.resize(camera as THREE.PerspectiveCamera, size.width, size.height, dpr);
  }, [ocean, camera, size, dpr]);

  useFrame((_, delta) => ocean?.update(delta));

  return ocean ? <primitive object={ocean.group} /> : null;
}

export default function OceanScene({ events, low, calm, onReady, onLost }: { events: OceanEvents; low: boolean; calm: boolean; onReady: (ocean: Ocean) => void; onLost: () => void }) {
  const max = low ? 1.25 : 1.75;
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio, max));

  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 42, near: 0.5, far: 200, position: [0, 10.2, 20.6] }}
      gl={{ antialias: !low, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}
      aria-label="Interactive ocean with the numbers 4, 0 and 4 floating on it"
    >
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))} />
      <color attach="background" args={['#a2c8dc']} />
      <hemisphereLight args={['#d9f1ff', '#0b3b57', 1.5]} />
      <directionalLight position={[-6, 12, 9]} intensity={2.3} color="#fff0d4" />
      <directionalLight position={[8, 3, -6]} intensity={1.1} color="#6fd3ff" />
      <Sea events={events} low={low} calm={calm} onReady={onReady} />
    </Canvas>
  );
}
