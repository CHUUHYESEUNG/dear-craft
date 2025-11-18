'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { PremiumIntro } from '@/components/intro/PremiumIntro';
import { LoadingScreen } from '@/components/3d/LoadingScreen';
import { InfoSection } from '@/components/wedding/InfoSection';
import { Gallery } from '@/components/wedding/Gallery';
import { AccountInfo } from '@/components/wedding/AccountInfo';
import { Guestbook } from '@/components/wedding/Guestbook';
import { PetalTapCanvas } from '@/components/games/PetalTapCanvas';
import { useWeddingStore } from '@/lib/store';
import { getWedding, getGuestbookEntries } from '@/lib/db';
import { GuestbookEntry } from '@/lib/types';
import { DEMO_WEDDING, DEMO_GUESTBOOK_ENTRIES } from '@/lib/mockData';

export default function WeddingPage() {
  const params = useParams();
  const weddingId = params.id as string;

  const {
    wedding,
    setWedding,
    introComplete,
    setIntroComplete,
    isLoading,
    setIsLoading,
    guestbookEntries,
    setGuestbookEntries,
    addGuestbookEntry,
  } = useWeddingStore();

  // 데이터 로드
  useEffect(() => {
    const loadWeddingData = async () => {
      setIsLoading(true);

      try {
        // "demo" ID인 경우 더미 데이터 사용
        if (weddingId === 'demo') {
          setWedding(DEMO_WEDDING);
          setGuestbookEntries(DEMO_GUESTBOOK_ENTRIES);
          setIsLoading(false);
          return;
        }

        // 실제 청첩장 정보 로드
        const weddingData = await getWedding(weddingId);
        if (weddingData) {
          setWedding(weddingData);

          // 방명록 로드
          const entries = await getGuestbookEntries(weddingId);
          setGuestbookEntries(entries);
        } else {
          console.error('Wedding not found');
        }
      } catch (error) {
        console.error('Error loading wedding data:', error);
        // Firebase 에러 발생 시 데모 데이터로 폴백
        if (weddingId === 'demo') {
          setWedding(DEMO_WEDDING);
          setGuestbookEntries(DEMO_GUESTBOOK_ENTRIES);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadWeddingData();
  }, [weddingId, setWedding, setGuestbookEntries, setIsLoading]);

  // 방명록 추가 핸들러
  const handleGuestbookEntryAdded = (entry: GuestbookEntry) => {
    // 데모 모드에서는 로컬에만 추가 (실제 DB에 저장하지 않음)
    if (weddingId === 'demo') {
      addGuestbookEntry(entry);
      return;
    }
    addGuestbookEntry(entry);
  };

  // 로딩 중
  if (isLoading) {
    return <LoadingScreen />;
  }

  // 청첩장 데이터가 없을 경우
  if (!wedding) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-gray-800">
            청첩장을 찾을 수 없습니다
          </h1>
          <p className="text-gray-600">
            잘못된 링크이거나 삭제된 청첩장입니다.
          </p>
        </div>
      </div>
    );
  }

  // 3D 인트로가 활성화되어 있고 아직 완료되지 않은 경우
  const show3DIntro = wedding.settings.enable_3d && !introComplete;

  return (
    <div className="min-h-screen bg-white">
      {/* 프리미엄 2D 인트로 */}
      <AnimatePresence>
        {show3DIntro && (
          <div className="fixed inset-0 z-50">
            <PremiumIntro
              groomName={wedding.groom_name}
              brideName={wedding.bride_name}
              mainImage={wedding.main_image}
              onComplete={() => setIntroComplete(true)}
            />
          </div>
        )}
      </AnimatePresence>

      {/* 메인 콘텐츠 */}
      {(!wedding.settings.enable_3d || introComplete) && (
        <div className="mx-auto max-w-2xl">
          {/* 기본 정보 */}
          <InfoSection wedding={wedding} />

          {/* 갤러리 */}
          {wedding.gallery_images && wedding.gallery_images.length > 0 && (
            <Gallery images={wedding.gallery_images} />
          )}

          {/* 게임 (활성화된 경우) */}
          {wedding.settings.enable_games && (
            <div className="border-t border-gray-100">
              <PetalTapCanvas />
            </div>
          )}

          {/* 계좌 정보 */}
          {wedding.bank_accounts && wedding.bank_accounts.length > 0 && (
            <div className="border-t border-gray-200">
              <AccountInfo accounts={wedding.bank_accounts} />
            </div>
          )}

          {/* 방명록 */}
          <div className="border-t border-gray-200">
            <Guestbook
              weddingId={weddingId}
              entries={guestbookEntries}
              onEntryAdded={handleGuestbookEntryAdded}
            />
          </div>

          {/* 푸터 */}
          <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
            <p>© DearCraft - Premium Wedding Invitation</p>
          </footer>
        </div>
      )}
    </div>
  );
}
