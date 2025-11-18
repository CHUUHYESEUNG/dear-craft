// 데이터베이스 스키마 타입 정의

export interface WeddingInfo {
  id: string;

  // 신랑신부 정보
  bride_name: string;
  groom_name: string;
  bride_parents?: string;
  groom_parents?: string;

  // 결혼식 정보
  date: Date;
  time: string;
  hall_name: string;
  address: string;
  map_link?: string;

  // 이미지
  main_image: string;          // Storage URL
  gallery_images: string[];    // Storage URLs

  // 스토리
  story_blocks: StoryBlock[];

  // 계좌
  bank_accounts: BankAccount[];

  // 설정
  theme: 'clean' | 'premium' | 'game';
  settings: WeddingSettings;

  // 메타
  created_at: Date;
  updated_at: Date;
}

export interface StoryBlock {
  title: string;
  content: string;
  image?: string;
}

export interface BankAccount {
  owner: 'bride' | 'groom';
  bank: string;
  account: string;
  name: string;
}

export interface WeddingSettings {
  enable_3d: boolean;
  enable_games: boolean;
  enable_photobooth: boolean;
}

export interface GuestbookEntry {
  id: string;
  wedding_id: string;
  user_name: string;
  message: string;
  score?: number;              // 게임 점수 (선택)
  timestamp: Date;
}

export interface GameResult {
  id: string;
  wedding_id: string;
  guest_id: string;
  quiz_score?: number;
  bouquet_score?: number;
  timestamp: Date;
}

// 게임 관련 타입
export interface QuizQuestion {
  text: string;
  correct: boolean;
}

export interface Bouquet {
  id: number;
  x: number;
  y: number;
  speed: number;
}

export interface Petal {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}
