'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BankAccount } from '@/lib/types';

interface AccountInfoProps {
  accounts: BankAccount[];
}

export function AccountInfo({ accounts }: AccountInfoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  if (!accounts || accounts.length === 0) {
    return null;
  }

  const brideAccounts = accounts.filter((a) => a.owner === 'bride');
  const groomAccounts = accounts.filter((a) => a.owner === 'groom');

  const copyToClipboard = (account: string, id: string) => {
    navigator.clipboard.writeText(account);
    setCopiedAccount(id);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  return (
    <section className="space-y-4 p-6">
      <h2 className="text-center font-serif text-2xl font-bold text-gray-800">
        마음 전하실 곳
      </h2>

      {/* 토글 버튼 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full rounded-full bg-gray-200 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-300"
      >
        {isOpen ? '계좌번호 감추기' : '계좌번호 보기'}
      </button>

      {/* 계좌 정보 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 overflow-hidden"
          >
            {/* 신랑측 */}
            {groomAccounts.length > 0 && (
              <div className="rounded-lg bg-blue-50 p-4">
                <h3 className="mb-3 text-center font-bold text-gray-800">
                  신랑측
                </h3>
                {groomAccounts.map((acc, idx) => (
                  <AccountCard
                    key={idx}
                    account={acc}
                    onCopy={copyToClipboard}
                    isCopied={copiedAccount === `groom-${idx}`}
                    id={`groom-${idx}`}
                  />
                ))}
              </div>
            )}

            {/* 신부측 */}
            {brideAccounts.length > 0 && (
              <div className="rounded-lg bg-pink-50 p-4">
                <h3 className="mb-3 text-center font-bold text-gray-800">
                  신부측
                </h3>
                {brideAccounts.map((acc, idx) => (
                  <AccountCard
                    key={idx}
                    account={acc}
                    onCopy={copyToClipboard}
                    isCopied={copiedAccount === `bride-${idx}`}
                    id={`bride-${idx}`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// 계좌 카드 컴포넌트
function AccountCard({
  account,
  onCopy,
  isCopied,
  id,
}: {
  account: BankAccount;
  onCopy: (account: string, id: string) => void;
  isCopied: boolean;
  id: string;
}) {
  return (
    <div className="mb-3 rounded-lg bg-white p-4 shadow-sm last:mb-0">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold text-gray-800">{account.name}</span>
        <span className="text-sm text-gray-600">{account.bank}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-gray-700">
          {account.account}
        </span>
        <button
          onClick={() => onCopy(account.account, id)}
          className="rounded bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-300"
        >
          {isCopied ? '복사됨!' : '복사'}
        </button>
      </div>
    </div>
  );
}
