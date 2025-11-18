# DearCraft - 프리미엄 모바일 청첩장

3D + 게임 + 인터랙티브 요소로 차별화된 프리미엄 모바일 청첩장 플랫폼

## 주요 기능

- ✨ **3D 인트로**: 신랑신부가 등장하는 3D 애니메이션
- 🎮 **미니게임**: 꽃잎 터트리기 등 재미있는 인터랙티브 요소
- 🌸 **방명록**: 방문자들이 축하 메시지를 남길 수 있는 공간
- 📸 **갤러리**: 아름다운 사진 갤러리
- 💌 **계좌 정보**: 마음을 전할 수 있는 계좌 정보

## 기술 스택

- **Frontend**: Next.js 16 (App Router)
- **3D**: React Three Fiber, @react-three/drei
- **Animation**: Framer Motion
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore + Storage)
- **Language**: TypeScript

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```bash
# Firebase 설정
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

예제 파일은 `.env.local.example`을 참고하세요.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
dearcraft/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 랜딩
│   ├── wedding/[id]/      # 청첩장 뷰어
│   └── admin/             # 관리자 페이지
├── components/
│   ├── 3d/                # React Three Fiber 컴포넌트
│   │   ├── IntroScene.tsx
│   │   ├── ParticleSystem.tsx
│   │   └── Characters.tsx
│   ├── games/             # 게임 컴포넌트
│   │   └── PetalTap.tsx
│   └── wedding/           # 청첩장 섹션
│       ├── InfoSection.tsx
│       ├── Gallery.tsx
│       ├── AccountInfo.tsx
│       └── Guestbook.tsx
├── lib/
│   ├── firebase.ts        # Firebase 설정
│   ├── db.ts              # DB 헬퍼
│   ├── store.ts           # Zustand 스토어
│   └── types.ts           # TypeScript 타입
└── public/
    └── models/            # 3D 모델 (GLTF)
```

## 데이터베이스 구조

### Wedding Info
- 신랑/신부 정보
- 결혼식 날짜, 시간, 장소
- 대표 이미지 및 갤러리
- 계좌 정보
- 설정 (3D, 게임 활성화 등)

### Guestbook
- 방문자 이름
- 축하 메시지
- 게임 점수 (선택)
- 작성 시간

## 개발 로드맵

### Phase 1: Prototype ✅
- [x] 프로젝트 초기화
- [x] 3D 인트로 기본 구현
- [x] 기본 UI 컴포넌트
- [x] Firebase 연동 구조

### Phase 2: MVP
- [ ] 관리자 페이지 구현
- [ ] GLTF 모델 추가
- [ ] 추가 게임 (OX 퀴즈, 부케 캐치)
- [ ] 3D 포토부스

### Phase 3: 런칭 준비
- [ ] 템플릿 확장
- [ ] 결제 시스템
- [ ] 성능 최적화
- [ ] 베타 테스트

## 성능 목표

- 모바일 30fps 유지
- 총 GLTF 용량 3MB 이하
- 첫 로딩 3초 이내
- Lighthouse 점수 90+ 목표

## 라이선스

© 2025 DearCraft by 액시랩

## 참고 문서

자세한 개발 가이드는 [CLAUDE.md](./CLAUDE.md)를 참고하세요.
