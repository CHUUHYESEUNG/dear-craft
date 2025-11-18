'use client';

import { useRef, useEffect, useState, TouchEvent, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
}

export function PetalTapCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const comboTimerRef = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 캔버스 크기 설정
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 애니메이션 루프
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 파티클 업데이트 및 그리기
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.3; // 중력
        particle.life--;
        particle.rotation += particle.rotationSpeed;

        const alpha = particle.life / particle.maxLife;

        if (particle.life <= 0) return false;

        // 꽃잎 그리기
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.globalAlpha = alpha;

        // 꽃잎 모양 (타원)
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, particle.size, particle.size * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        return true;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const handleTap = (e: TouchEvent<HTMLCanvasElement> | MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let x: number, y: number;

    if ('touches' in e) {
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      x = touch.clientX - rect.left;
      y = touch.clientY - rect.top;
    } else {
      const rect = canvas.getBoundingClientRect();
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    // 파티클 생성
    const colors = ['#FFB6C1', '#FFC0CB', '#FFE4E1', '#FFF0F5', '#FF69B4'];
    const particleCount = 15 + Math.floor(Math.random() * 10);

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
      const speed = 3 + Math.random() * 5;

      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        life: 60,
        maxLife: 60,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
      });
    }

    // 점수 및 콤보
    setScore((prev) => prev + 1);
    setCombo((prev) => prev + 1);

    // 콤보 타이머 리셋
    if (comboTimerRef.current) {
      clearTimeout(comboTimerRef.current);
    }
    comboTimerRef.current = setTimeout(() => {
      setCombo(0);
    }, 1000);
  };

  return (
    <section className="space-y-8 px-6 py-16">
      {/* 타이틀 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="font-serif text-4xl font-light tracking-wider text-gray-900 md:text-5xl">
          Make a Wish
        </h2>
        <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        <p className="mt-4 font-light text-gray-600">
          화면을 터치하여 축복의 꽃잎을 날려보세요
        </p>
      </motion.div>

      {/* 점수 및 콤보 */}
      <div className="flex justify-center gap-4">
        <motion.div
          key={`score-${score}`}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="rounded-full bg-gradient-to-r from-pink-100 to-purple-100 px-6 py-3 shadow-md"
        >
          <span className="font-serif text-3xl font-light text-pink-600">{score}</span>
          <span className="ml-2 text-sm font-light text-gray-600">wishes</span>
        </motion.div>

        {combo > 5 && (
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            className="rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 px-4 py-3 shadow-md"
          >
            <span className="text-xl font-bold text-orange-600">{combo}x</span>
          </motion.div>
        )}
      </div>

      {/* 캔버스 게임 영역 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-2xl shadow-2xl"
      >
        <canvas
          ref={canvasRef}
          onTouchStart={handleTap}
          onClick={handleTap}
          className="h-[400px] w-full cursor-pointer bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 md:h-[500px]"
          style={{ touchAction: 'none' }}
        />
      </motion.div>

      {/* 설명 */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm font-light text-gray-500"
      >
        <p>터치할수록 더 많은 꽃잎이 피어납니다</p>
        <p className="mt-1">신랑 신부에게 축복을 전해주세요</p>
      </motion.div>
    </section>
  );
}
