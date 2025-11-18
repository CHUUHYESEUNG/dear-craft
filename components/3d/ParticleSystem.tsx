'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemProps {
  count?: number;
}

export function ParticleSystem({ count = 50 }: ParticleSystemProps) {
  const particlesRef = useRef<THREE.Points>(null);

  // 파티클 위치 생성
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // 랜덤 위치 (상단에서 시작)
      positions[i * 3] = (Math.random() - 0.5) * 10; // x
      positions[i * 3 + 1] = Math.random() * 10 + 5; // y (위에서 시작)
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5; // z

      // 랜덤 속도
      velocities[i * 3] = (Math.random() - 0.5) * 0.02; // x velocity
      velocities[i * 3 + 1] = -Math.random() * 0.05 - 0.02; // y velocity (아래로)
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02; // z velocity
    }

    return { positions, velocities };
  }, [count]);

  // 애니메이션 루프
  useFrame(() => {
    if (!particlesRef.current) return;

    const positions = particlesRef.current.geometry.attributes.position
      .array as Float32Array;

    for (let i = 0; i < count; i++) {
      // 위치 업데이트
      positions[i * 3] += particles.velocities[i * 3];
      positions[i * 3 + 1] += particles.velocities[i * 3 + 1];
      positions[i * 3 + 2] += particles.velocities[i * 3 + 2];

      // 아래로 떨어지면 다시 위로
      if (positions[i * 3 + 1] < -2) {
        positions[i * 3 + 1] = 10;
        positions[i * 3] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      }
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;

    // 천천히 회전
    particlesRef.current.rotation.y += 0.001;
  });

  // BufferGeometry 생성
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(particles.positions, 3)
    );
    return geo;
  }, [particles.positions]);

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.15}
        color="#FFB6C1"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}
