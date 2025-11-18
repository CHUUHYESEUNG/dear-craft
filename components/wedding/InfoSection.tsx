'use client';

import Image from 'next/image';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { WeddingInfo } from '@/lib/types';
import { motion } from 'framer-motion';

interface InfoSectionProps {
  wedding: WeddingInfo;
}

export function InfoSection({ wedding }: InfoSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8 p-6"
    >
      {/* 대표 이미지 */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg">
        <Image
          src={wedding.main_image || '/placeholder.jpg'}
          alt="신랑신부"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* 신랑신부 정보 */}
      <div className="space-y-6 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-serif text-5xl font-light tracking-wider text-gray-900 md:text-6xl"
        >
          {wedding.groom_name}
          <span className="mx-4 text-pink-400">♥</span>
          {wedding.bride_name}
        </motion.h2>

        {(wedding.groom_parents || wedding.bride_parents) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-1 text-sm font-light text-gray-500"
          >
            {wedding.groom_parents && <p>{wedding.groom_parents}</p>}
            {wedding.bride_parents && <p>{wedding.bride_parents}</p>}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-3 pt-6"
        >
          <p className="font-serif text-3xl font-light tracking-wide text-gray-800">
            {format(wedding.date, 'yyyy년 MM월 dd일', { locale: ko })}
          </p>
          <p className="text-sm font-light uppercase tracking-widest text-gray-500">
            {format(wedding.date, 'EEEE', { locale: ko })}
          </p>
          <p className="text-xl font-light text-gray-600">{wedding.time}</p>
        </motion.div>
      </div>

      {/* 장소 정보 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="rounded-lg bg-gray-50 p-6 shadow-md"
      >
        <h3 className="mb-3 text-center text-xl font-bold text-gray-800">
          {wedding.hall_name}
        </h3>
        <p className="mb-4 text-center text-gray-600">{wedding.address}</p>

        {wedding.map_link && (
          <a
            href={wedding.map_link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-full bg-pink-500 py-3 text-center font-semibold text-white transition-colors hover:bg-pink-600"
          >
            지도 보기
          </a>
        )}
      </motion.div>

      {/* 교통편 안내 (선택) */}
      <div className="rounded-lg bg-blue-50 p-4 text-sm text-gray-700">
        <h4 className="mb-2 font-semibold">교통편 안내</h4>
        <ul className="space-y-1 text-xs">
          <li>• 지하철: 가까운 역에서 도보 5분</li>
          <li>• 버스: 정류장명 앞 하차</li>
          <li>• 주차: 건물 내 주차장 이용 가능</li>
        </ul>
      </div>
    </motion.section>
  );
}
