'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { GuestbookEntry } from '@/lib/types';
import { addGuestbookEntry } from '@/lib/db';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface GuestbookProps {
  weddingId: string;
  entries: GuestbookEntry[];
  onEntryAdded?: (entry: GuestbookEntry) => void;
}

export function Guestbook({
  weddingId,
  entries,
  onEntryAdded,
}: GuestbookProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      alert('이름과 메시지를 모두 입력해주세요.');
      return;
    }

    setIsSubmitting(true);

    try {
      // 데모 모드인 경우 DB에 저장하지 않고 로컬만 업데이트
      if (weddingId === 'demo') {
        const newEntry: GuestbookEntry = {
          id: `demo-${Date.now()}`,
          wedding_id: weddingId,
          user_name: name.trim(),
          message: message.trim(),
          timestamp: new Date(),
        };

        onEntryAdded?.(newEntry);

        // 폼 초기화
        setName('');
        setMessage('');
        alert('축하 메시지가 등록되었습니다! (데모 모드)');
        setIsSubmitting(false);
        return;
      }

      // 실제 DB에 저장
      const entryId = await addGuestbookEntry({
        wedding_id: weddingId,
        user_name: name.trim(),
        message: message.trim(),
      });

      const newEntry: GuestbookEntry = {
        id: entryId,
        wedding_id: weddingId,
        user_name: name.trim(),
        message: message.trim(),
        timestamp: new Date(),
      };

      onEntryAdded?.(newEntry);

      // 폼 초기화
      setName('');
      setMessage('');
      alert('축하 메시지가 등록되었습니다!');
    } catch (error) {
      console.error('Error submitting guestbook entry:', error);
      alert('메시지 등록에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="space-y-6 p-6">
      <h2 className="text-center font-serif text-2xl font-bold text-gray-800">
        방명록
      </h2>

      {/* 방명록 작성 폼 */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg bg-gray-50 p-6 shadow-md"
      >
        <div>
          <input
            type="text"
            placeholder="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-pink-500 focus:outline-none"
            disabled={isSubmitting}
            maxLength={20}
          />
        </div>

        <div>
          <textarea
            placeholder="축하 메시지를 남겨주세요"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-pink-500 focus:outline-none"
            disabled={isSubmitting}
            maxLength={500}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-pink-500 py-3 font-semibold text-white transition-colors hover:bg-pink-600 disabled:bg-gray-400"
        >
          {isSubmitting ? '등록 중...' : '작성하기'}
        </button>
      </form>

      {/* 방명록 목록 */}
      <div className="space-y-4">
        {entries.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            첫 번째 축하 메시지를 남겨주세요!
          </p>
        ) : (
          entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-lg bg-white p-4 shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-semibold text-gray-800">
                  {entry.user_name}
                </span>
                <span className="text-xs text-gray-500">
                  {format(entry.timestamp, 'yyyy.MM.dd HH:mm', { locale: ko })}
                </span>
              </div>
              <p className="whitespace-pre-wrap text-gray-700">
                {entry.message}
              </p>
              {entry.score !== undefined && (
                <div className="mt-2 text-sm text-pink-600">
                  게임 점수: {entry.score}점
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
}
