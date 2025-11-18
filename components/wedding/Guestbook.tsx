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
    <section className="space-y-12 px-6 py-16">
      {/* 타이틀 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="font-serif text-4xl font-light tracking-wider text-gray-900 md:text-5xl">
          Guestbook
        </h2>
        <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        <p className="mt-4 font-light text-gray-600">
          축하의 메시지를 남겨주세요
        </p>
      </motion.div>

      {/* 방명록 작성 폼 */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl bg-gradient-to-br from-gray-50 to-pink-50/30 p-8 shadow-lg"
      >
        <div>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border-2 border-gray-200 bg-white px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
            disabled={isSubmitting}
            maxLength={20}
          />
        </div>

        <div>
          <textarea
            placeholder="Leave your wishes and blessings..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="w-full rounded-xl border-2 border-gray-200 bg-white px-6 py-4 font-light transition-all focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
            disabled={isSubmitting}
            maxLength={500}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500 py-4 font-light tracking-wider text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl disabled:bg-gray-400 disabled:hover:scale-100"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </motion.form>

      {/* 방명록 목록 */}
      <div className="space-y-6">
        {entries.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center font-light text-gray-400"
          >
            Be the first to leave a message
          </motion.p>
        ) : (
          entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-serif text-lg font-light text-gray-900">
                  {entry.user_name}
                </span>
                <span className="text-xs font-light text-gray-400">
                  {format(entry.timestamp, 'MMM dd, yyyy', { locale: ko })}
                </span>
              </div>
              <p className="font-light leading-relaxed text-gray-700 whitespace-pre-wrap">
                {entry.message}
              </p>
              {entry.score !== undefined && (
                <div className="mt-4 inline-block rounded-full bg-pink-50 px-4 py-1 text-sm font-light text-pink-600">
                  🎮 {entry.score} points
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
}
