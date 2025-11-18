// 데모용 더미 데이터
import { WeddingInfo, GuestbookEntry } from './types';

export const DEMO_WEDDING: WeddingInfo = {
  id: 'demo',

  // 신랑신부 정보
  bride_name: '김지은',
  groom_name: '이준호',
  bride_parents: '김태현 · 박미경의 딸',
  groom_parents: '이상훈 · 정수연의 아들',

  // 결혼식 정보
  date: new Date('2025-06-14T14:00:00'),
  time: '오후 2시',
  hall_name: '그랜드 하얏트 서울 그랜드볼룸',
  address: '서울특별시 용산구 소월로 322',
  map_link: 'https://map.kakao.com',

  // 이미지 (플레이스홀더)
  main_image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=1200&fit=crop',
  gallery_images: [
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1594234379548-806e5163f9e2?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=600&fit=crop',
  ],

  // 스토리
  story_blocks: [
    {
      title: '첫 만남',
      content: '2020년 봄, 친구의 소개로 처음 만났습니다.\n낯선 자리였지만 편안하고 즐거운 시간이었습니다.',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop',
    },
    {
      title: '함께한 시간',
      content: '함께 웃고, 함께 울고, 함께 성장했습니다.\n서로에게 가장 든든한 버팀목이 되어주었습니다.',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop',
    },
    {
      title: '프러포즈',
      content: '2024년 겨울, 처음 만난 그 카페에서\n영원히 함께하자는 약속을 했습니다.',
      image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&h=600&fit=crop',
    },
  ],

  // 계좌
  bank_accounts: [
    {
      owner: 'groom',
      bank: '국민은행',
      account: '123-456-789012',
      name: '이준호',
    },
    {
      owner: 'groom',
      bank: '우리은행',
      account: '1002-123-456789',
      name: '이상훈 (신랑 부)',
    },
    {
      owner: 'bride',
      bank: '신한은행',
      account: '110-123-456789',
      name: '김지은',
    },
    {
      owner: 'bride',
      bank: 'KB국민은행',
      account: '456-789-012345',
      name: '김태현 (신부 부)',
    },
  ],

  // 설정
  theme: 'premium',
  settings: {
    enable_3d: true,
    enable_games: true,
    enable_photobooth: false,
  },

  // 메타
  created_at: new Date('2025-01-01'),
  updated_at: new Date('2025-01-15'),
};

export const DEMO_GUESTBOOK_ENTRIES: GuestbookEntry[] = [
  {
    id: '1',
    wedding_id: 'demo',
    user_name: '홍길동',
    message: '결혼을 진심으로 축하합니다! 항상 행복하세요! 🎉',
    timestamp: new Date('2025-01-10T10:30:00'),
  },
  {
    id: '2',
    wedding_id: 'demo',
    user_name: '박영희',
    message: '두 분의 아름다운 모습 보기 좋습니다. 백년해로 하세요! ❤️',
    timestamp: new Date('2025-01-11T14:20:00'),
  },
  {
    id: '3',
    wedding_id: 'demo',
    user_name: '최민수',
    message: '축하해요! 예쁜 신부 멋진 신랑 오래오래 행복하게 사세요!',
    score: 95,
    timestamp: new Date('2025-01-12T16:45:00'),
  },
  {
    id: '4',
    wedding_id: 'demo',
    user_name: '김영수',
    message: '결혼 축하드립니다! 항상 웃음이 가득한 가정 이루시길 바랍니다.',
    timestamp: new Date('2025-01-13T09:15:00'),
  },
  {
    id: '5',
    wedding_id: 'demo',
    user_name: '이서연',
    message: '와 청첩장 너무 예뻐요! 3D 인트로 대박이에요! 결혼 축하합니다! 🌸',
    score: 100,
    timestamp: new Date('2025-01-14T11:30:00'),
  },
];
