'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Characters } from './Characters';
import { ParticleSystem } from './ParticleSystem';
import { SimpleLoader } from './LoadingScreen';

interface IntroSceneProps {
  onComplete: () => void;
}

// 카메라 애니메이션
function CameraRig() {
  // TODO: 카메라 이동 애니메이션 추가
  return null;
}

// 조명 설정
function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.3} intensity={1} />
      <spotLight position={[-10, 10, 10]} angle={0.3} intensity={0.5} />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />
    </>
  );
}

// 바닥 (선택)
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#f5f5f5" />
    </mesh>
  );
}

export function IntroScene({ onComplete }: IntroSceneProps) {
  return (
    <div className="h-screen w-full">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 50 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={<SimpleLoader />}>
          {/* 조명 */}
          <Lights />

          {/* 환경 */}
          {/* <Environment preset="sunset" /> */}

          {/* 바닥 */}
          <Ground />

          {/* 캐릭터 */}
          <Characters onAnimationComplete={onComplete} />

          {/* 파티클 시스템 */}
          <ParticleSystem count={50} />

          {/* 카메라 컨트롤 (개발용 - 나중에 제거) */}
          {process.env.NODE_ENV === 'development' && <OrbitControls />}

          {/* 카메라 애니메이션 */}
          <CameraRig />
        </Suspense>
      </Canvas>
    </div>
  );
}
