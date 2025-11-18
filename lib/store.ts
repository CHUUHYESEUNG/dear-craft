// Zustand 상태 관리 스토어
import { create } from 'zustand';
import { WeddingInfo, GuestbookEntry } from './types';

interface WeddingStore {
  // 현재 청첩장 데이터
  wedding: WeddingInfo | null;
  setWedding: (wedding: WeddingInfo | null) => void;

  // 방명록 데이터
  guestbookEntries: GuestbookEntry[];
  setGuestbookEntries: (entries: GuestbookEntry[]) => void;
  addGuestbookEntry: (entry: GuestbookEntry) => void;

  // 3D 인트로 상태
  introComplete: boolean;
  setIntroComplete: (complete: boolean) => void;

  // 로딩 상태
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // 게임 점수
  gameScore: number;
  setGameScore: (score: number) => void;

  // 사용자 이름 (방명록/게임용)
  userName: string;
  setUserName: (name: string) => void;
}

export const useWeddingStore = create<WeddingStore>((set) => ({
  // 초기 상태
  wedding: null,
  guestbookEntries: [],
  introComplete: false,
  isLoading: false,
  gameScore: 0,
  userName: '',

  // 액션
  setWedding: (wedding) => set({ wedding }),

  setGuestbookEntries: (entries) => set({ guestbookEntries: entries }),

  addGuestbookEntry: (entry) =>
    set((state) => ({
      guestbookEntries: [entry, ...state.guestbookEntries],
    })),

  setIntroComplete: (complete) => set({ introComplete: complete }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setGameScore: (score) => set({ gameScore: score }),

  setUserName: (name) => set({ userName: name }),
}));
