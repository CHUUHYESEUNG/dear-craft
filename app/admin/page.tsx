'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AdminPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    groomName: '',
    brideName: '',
    groomParents: '',
    brideParents: '',
    date: '',
    time: '',
    hallName: '',
    address: '',
    mapLink: '',
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    alert('청첩장이 생성되었습니다! (데모 모드)');
    // TODO: Firebase에 저장
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* 헤더 */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-serif text-2xl font-light text-gray-900">
              DearCraft
            </Link>
            <div className="text-sm font-light text-gray-600">
              Step {step} of 4
            </div>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="mx-auto max-w-4xl px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white p-8 shadow-xl md:p-12"
        >
          {/* 타이틀 */}
          <div className="mb-12 text-center">
            <h1 className="font-serif text-4xl font-light tracking-wide text-gray-900">
              {step === 1 && 'Basic Information'}
              {step === 2 && 'Wedding Details'}
              {step === 3 && 'Gallery & Photos'}
              {step === 4 && 'Preview & Publish'}
            </h1>
            <p className="mt-2 font-light text-gray-600">
              {step === 1 && '신랑신부 정보를 입력하세요'}
              {step === 2 && '결혼식 정보를 입력하세요'}
              {step === 3 && '사진을 업로드하세요'}
              {step === 4 && '미리보기 후 발행하세요'}
            </p>
          </div>

          {/* Step 1: 기본 정보 */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-light text-gray-700">
                    신랑 이름
                  </label>
                  <input
                    type="text"
                    value={formData.groomName}
                    onChange={(e) =>
                      setFormData({ ...formData, groomName: e.target.value })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                    placeholder="홍길동"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-light text-gray-700">
                    신부 이름
                  </label>
                  <input
                    type="text"
                    value={formData.brideName}
                    onChange={(e) =>
                      setFormData({ ...formData, brideName: e.target.value })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                    placeholder="김영희"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-gray-700">
                  신랑 부모님 (선택)
                </label>
                <input
                  type="text"
                  value={formData.groomParents}
                  onChange={(e) =>
                    setFormData({ ...formData, groomParents: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  placeholder="홍아버지 · 홍어머니의 아들"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-gray-700">
                  신부 부모님 (선택)
                </label>
                <input
                  type="text"
                  value={formData.brideParents}
                  onChange={(e) =>
                    setFormData({ ...formData, brideParents: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  placeholder="김아버지 · 김어머니의 딸"
                />
              </div>
            </div>
          )}

          {/* Step 2: 결혼식 정보 */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-light text-gray-700">
                    결혼식 날짜
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-light text-gray-700">
                    시간
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-gray-700">
                  웨딩홀 이름
                </label>
                <input
                  type="text"
                  value={formData.hallName}
                  onChange={(e) =>
                    setFormData({ ...formData, hallName: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  placeholder="서울 웨딩홀"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-gray-700">
                  주소
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  placeholder="서울시 강남구..."
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-gray-700">
                  지도 링크 (카카오맵/네이버맵)
                </label>
                <input
                  type="url"
                  value={formData.mapLink}
                  onChange={(e) =>
                    setFormData({ ...formData, mapLink: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
                  placeholder="https://..."
                />
              </div>
            </div>
          )}

          {/* Step 3: 갤러리 */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
                <div className="mb-4 text-6xl">📸</div>
                <h3 className="mb-2 font-light text-gray-900">
                  사진 업로드
                </h3>
                <p className="mb-4 text-sm font-light text-gray-600">
                  대표 사진과 갤러리 사진을 업로드하세요
                </p>
                <button className="rounded-full bg-pink-500 px-6 py-3 font-light text-white transition-colors hover:bg-pink-600">
                  파일 선택
                </button>
              </div>
              <p className="text-center text-sm font-light text-gray-500">
                * 이미지는 최대 10MB, 최대 10장까지 업로드 가능합니다
              </p>
            </div>
          )}

          {/* Step 4: 미리보기 */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="rounded-xl bg-gray-50 p-8 text-center">
                <h3 className="mb-4 font-serif text-2xl font-light text-gray-900">
                  {formData.groomName && formData.brideName
                    ? `${formData.groomName} ♥ ${formData.brideName}`
                    : '청첩장 미리보기'}
                </h3>
                <p className="font-light text-gray-600">
                  {formData.date || '날짜 미입력'}
                </p>
                <p className="font-light text-gray-600">
                  {formData.hallName || '장소 미입력'}
                </p>
              </div>

              <Link
                href="/wedding/demo"
                className="block rounded-full bg-blue-500 py-4 text-center font-light text-white transition-colors hover:bg-blue-600"
              >
                데모 청첩장 보기
              </Link>
            </div>
          )}

          {/* 버튼 */}
          <div className="mt-12 flex gap-4">
            {step > 1 && (
              <button
                onClick={handlePrev}
                className="flex-1 rounded-full border-2 border-gray-300 py-4 font-light text-gray-700 transition-colors hover:bg-gray-50"
              >
                이전
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 py-4 font-light text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
              >
                다음
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 py-4 font-light text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
              >
                청첩장 발행하기
              </button>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
