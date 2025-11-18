'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasParticles } from './CanvasParticles';
import Image from 'next/image';

interface PremiumIntroProps {
  brideName: string;
  groomName: string;
  mainImage?: string;
  onComplete: () => void;
}

export function PremiumIntro({
  brideName,
  groomName,
  mainImage,
  onComplete,
}: PremiumIntroProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Step 0 → 1: 이름 등장 (1초 후)
    const timer1 = setTimeout(() => setStep(1), 800);

    // Step 1 → 2: 하트 등장 (2초 후)
    const timer2 = setTimeout(() => setStep(2), 2000);

    // Step 2 → 3: 이미지 등장 (3.5초 후)
    const timer3 = setTimeout(() => setStep(3), 3500);

    // Step 3 → 완료 (6초 후)
    const timer4 = setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Canvas 파티클 배경 */}
      <CanvasParticles count={60} />

      {/* 메인 콘텐츠 */}
      <div className="relative z-10 px-6 text-center">
        <AnimatePresence mode="wait">
          {/* Step 0-1: 신랑 이름 */}
          {step >= 0 && (
            <motion.div
              key="groom"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1], // Custom easing
              }}
              className="mb-4"
            >
              <h2 className="font-serif text-5xl font-light tracking-wide text-gray-800 md:text-7xl">
                {groomName}
              </h2>
            </motion.div>
          )}

          {/* Step 1: 하트 */}
          {step >= 1 && (
            <motion.div
              key="heart"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.3,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="my-6"
            >
              <span className="text-6xl md:text-8xl">♥</span>
            </motion.div>
          )}

          {/* Step 1: 신부 이름 */}
          {step >= 1 && (
            <motion.div
              key="bride"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.5,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4"
            >
              <h2 className="font-serif text-5xl font-light tracking-wide text-gray-800 md:text-7xl">
                {brideName}
              </h2>
            </motion.div>
          )}

          {/* Step 2: 메시지 */}
          {step >= 2 && (
            <motion.div
              key="message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="mt-12"
            >
              <p className="font-light text-gray-600 text-xl md:text-2xl tracking-wider">
                함께하는 첫걸음
              </p>
            </motion.div>
          )}

          {/* Step 3: 메인 이미지 (있다면) */}
          {step >= 3 && mainImage && (
            <motion.div
              key="image"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12"
            >
              <div className="relative mx-auto h-96 w-full max-w-md overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={mainImage}
                  alt="신랑신부"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 하단 프로그레스 바 (선택) */}
      <motion.div
        className="absolute bottom-8 left-1/2 h-1 w-64 -translate-x-1/2 overflow-hidden rounded-full bg-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="h-full bg-pink-400"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 5, ease: 'linear' }}
        />
      </motion.div>
    </div>
  );
}
