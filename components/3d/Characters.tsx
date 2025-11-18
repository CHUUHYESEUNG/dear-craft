'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface CharactersProps {
  onAnimationComplete?: () => void;
}

// 간단한 캐릭터 플레이스홀더 (GLTF 모델이 없을 때)
function SimpleBride({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* 머리 */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#FFE4E1" />
      </mesh>
      {/* 몸 */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.1, 0.3, 0.8, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      {/* 드레스 디테일 */}
      <mesh position={[0, 0.6, 0]}>
        <coneGeometry args={[0.4, 0.6, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

function SimpleGroom({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* 머리 */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#FFE4E1" />
      </mesh>
      {/* 몸 */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.15, 0.8, 32]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* 바지 */}
      <group position={[0, 0.3, 0]}>
        <mesh position={[-0.08, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 0.6, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.08, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 0.6, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>
    </group>
  );
}

export function Characters({ onAnimationComplete }: CharactersProps) {
  const brideRef = useRef<THREE.Group>(null);
  const groomRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const animationDoneRef = useRef(false);

  useFrame((state, delta) => {
    timeRef.current += delta;

    if (!brideRef.current || !groomRef.current) return;

    // 10초 애니메이션
    const duration = 10;
    const progress = Math.min(timeRef.current / duration, 1);

    // 왼쪽에서 중앙으로 이동
    const startX = -3;
    const endX = 0;
    const currentX = startX + (endX - startX) * progress;

    brideRef.current.position.x = currentX + 0.5;
    groomRef.current.position.x = currentX - 0.5;

    // 걷는 애니메이션 (약간의 바운스)
    const bounce = Math.sin(timeRef.current * 8) * 0.05;
    brideRef.current.position.y = bounce;
    groomRef.current.position.y = bounce;

    // 애니메이션 완료
    if (progress >= 1 && !animationDoneRef.current) {
      animationDoneRef.current = true;
      setTimeout(() => {
        onAnimationComplete?.();
      }, 1000);
    }
  });

  return (
    <group>
      <group ref={brideRef} position={[-3.5, 0, 0]}>
        <SimpleBride position={[0, 0, 0]} />
      </group>
      <group ref={groomRef} position={[-3.5, 0, 0]}>
        <SimpleGroom position={[0, 0, 0]} />
      </group>
    </group>
  );
}

// GLTF 모델을 사용하는 버전 (나중에 구현)
export function GLTFCharacters({ onAnimationComplete }: CharactersProps) {
  // TODO: useGLTF로 실제 모델 로드
  // const { scene: brideScene } = useGLTF('/models/bride.glb');
  // const { scene: groomScene } = useGLTF('/models/groom.glb');

  return <Characters onAnimationComplete={onAnimationComplete} />;
}
