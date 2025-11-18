'use client';

import { useState, useRef, TouchEvent, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Petal } from '@/lib/types';

interface PetalTapProps {
  onScoreUpdate?: (score: number) => void;
}

export function PetalTap({ onScoreUpdate }: PetalTapProps) {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [score, setScore] = useState(0);
  const nextIdRef = useRef(0);

  const handleTap = (e: TouchEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>) => {
    let x: number, y: number;

    if ('touches' in e) {
      const touch = e.touches[0];
      const rect = e.currentTarget.getBoundingClientRect();
      x = touch.clientX - rect.left;
      y = touch.clientY - rect.top;
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    // 파티클 생성
    const newPetals: Petal[] = Array.from({ length: 10 }, (_, i) => ({
      id: nextIdRef.current++,
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
    }));

    setPetals((prev) => [...prev, ...newPetals]);

    // 점수 증가
    const newScore = score + 1;
    setScore(newScore);
    onScoreUpdate?.(newScore);

    // 파티클 정리 (1초 후)
    setTimeout(() => {
      setPetals((prev) =>
        prev.filter((p) => !newPetals.find((np) => np.id === p.id))
      );
    }, 1000);
  };

  return (
    <section className="space-y-6 p-6">
      <div className="text-center">
        <h2 className="mb-2 font-serif text-2xl font-bold text-gray-800">
          꽃잎 터트리기
        </h2>
        <p className="text-gray-600">
          화면을 터치하여 꽃잎을 날려보세요!
        </p>
      </div>

      {/* 점수 표시 */}
      <div className="text-center">
        <motion.div
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="inline-block rounded-full bg-pink-100 px-6 py-3"
        >
          <span className="text-2xl font-bold text-pink-600">{score}</span>
          <span className="ml-2 text-gray-600">탭</span>
        </motion.div>
      </div>

      {/* 게임 영역 */}
      <div
        className="relative h-[400px] overflow-hidden rounded-lg bg-gradient-to-br from-pink-50 to-purple-50 shadow-lg"
        onTouchStart={handleTap}
        onClick={handleTap}
      >
        <div className="flex h-full items-center justify-center text-gray-400">
          <p>탭하여 시작하기</p>
        </div>

        {/* 파티클들 */}
        <AnimatePresence>
          {petals.map((petal) => (
            <motion.div
              key={petal.id}
              initial={{ x: petal.x, y: petal.y, opacity: 1, scale: 1 }}
              animate={{
                x: petal.x + petal.vx * 50,
                y: petal.y + petal.vy * 50,
                opacity: 0,
                scale: 0.5,
                rotate: 360,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="pointer-events-none absolute text-2xl"
              style={{ left: 0, top: 0 }}
            >
              🌸
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 설명 */}
      <div className="rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-600">
        <p>화면을 터치하면 꽃잎이 터집니다.</p>
        <p>마음껏 터치해보세요!</p>
      </div>
    </section>
  );
}
