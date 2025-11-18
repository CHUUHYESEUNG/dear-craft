'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <main className="mx-auto max-w-4xl px-6 py-12 text-center">
        {/* 로고/타이틀 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="mb-4 font-serif text-6xl font-bold text-gray-800">
            DearCraft
          </h1>
          <p className="mb-8 text-xl text-gray-600">
            3D + 게임 + 인터랙티브 요소로 차별화된
            <br />
            프리미엄 모바일 청첩장
          </p>
        </motion.div>

        {/* 특징 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12 grid gap-6 md:grid-cols-3"
        >
          <FeatureCard
            emoji="✨"
            title="3D 인트로"
            description="신랑신부가 등장하는 3D 애니메이션"
          />
          <FeatureCard
            emoji="🎮"
            title="미니게임"
            description="방문자가 참여하는 재미있는 게임"
          />
          <FeatureCard
            emoji="🌸"
            title="인터랙티브"
            description="터치하고 즐기는 특별한 경험"
          />
        </motion.div>

        {/* CTA 버튼 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-4"
        >
          <Link
            href="/admin"
            className="inline-block rounded-full bg-pink-500 px-8 py-4 font-semibold text-white shadow-lg transition-all hover:bg-pink-600 hover:shadow-xl"
          >
            청첩장 만들기
          </Link>

          <p className="text-sm text-gray-500">
            데모 청첩장 보기: <Link href="/wedding/demo" className="text-pink-600 underline">예시 보기</Link>
          </p>
        </motion.div>

        {/* 푸터 */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-sm text-gray-500"
        >
          <p>© 2025 DearCraft by 액시랩</p>
        </motion.footer>
      </main>
    </div>
  );
}

function FeatureCard({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md transition-transform hover:scale-105">
      <div className="mb-3 text-4xl">{emoji}</div>
      <h3 className="mb-2 font-bold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
