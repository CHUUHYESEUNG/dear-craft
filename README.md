# DearCraft - 프리미엄 모바일 청첩장

프리미엄 2D 인터랙티브 애니메이션으로 차별화된 모바일 청첩장 플랫폼

## 주요 기능

- ✨ **프리미엄 2D 인트로**: Framer Motion 기반 우아한 애니메이션
- 🎨 **Canvas 파티클**: 가볍고 부드러운 꽃잎 효과
- 🎮 **인터랙티브 게임**: Canvas 2D 기반 고성능 꽃잎 터트리기
- 📜 **스크롤 인터랙션**: GSAP 기반 부드러운 섹션 전환
- 🌸 **방명록**: 프리미엄 디자인의 축하 메시지
- 📸 **갤러리**: 호버 효과가 있는 고급 이미지 슬라이더
- 💌 **계좌 정보**: 깔끔한 정보 전달
- 🎨 **관리자 페이지**: 4단계 폼으로 쉬운 청첩장 제작

## 기술 스택

- **Frontend**: Next.js 16 (App Router)
- **Animation**: Framer Motion, GSAP
- **Graphics**: Canvas 2D (가벼운 파티클 시스템)
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore + Storage)
- **Language**: TypeScript

## 차별화 포인트

- ✅ 3D 대신 **프리미엄 2D 애니메이션**으로 성능 최적화
- ✅ **Canvas 2D**로 모바일에서도 부드러운 60fps
- ✅ **Apple 이벤트 페이지** 수준의 고급스러운 디자인
- ✅ **GSAP 스크롤 인터랙션**으로 차별화된 UX
- ✅ 빠른 로딩 속도 (< 2초)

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
- [x] 프리미엄 2D 인트로 구현
- [x] Canvas 2D 파티클 시스템
- [x] Firebase 연동 구조

### Phase 2: MVP ✅
- [x] 관리자 페이지 (4단계 폼)
- [x] Canvas 2D 꽃잎 게임
- [x] GSAP 스크롤 인터랙션
- [x] 프리미엄 UI/UX 디자인
- [x] 방명록 및 갤러리

### Phase 3: 런칭 준비
- [ ] 템플릿 확장
- [ ] 결제 시스템
- [ ] 성능 최적화
- [ ] 베타 테스트

## 성능 목표

- ✅ 모바일 60fps 달성 (Canvas 2D 최적화)
- ✅ 빠른 로딩 (3D 제거로 2초 이내)
- ✅ 빌드 성공 및 최적화 완료
- 🎯 Lighthouse 점수 90+ 목표

## 라이선스

© 2025 DearCraft by 액시랩

## 참고 문서

자세한 개발 가이드는 [CLAUDE.md](./CLAUDE.md)를 참고하세요.
