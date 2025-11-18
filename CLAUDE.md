# 디어크래프트 | 게임형 모바일 청첩장 개발 가이드

## 프로젝트 개요

**프로젝트명**: 디어크래프트 (DearCraft)
**목적**: 3D + 게임 + 인터랙티브 요소로 차별화된 프리미엄 모바일 청첩장 제작
**개발 기간**: 2.5개월 (Phase 1-3)

---

## 핵심 가치

- 보는 즉시 "와!" 반응이 나오는 3D 연출
- 가볍게 참여할 수 있는 상호작용
- SNS 공유를 통한 자연스러운 바이럴
- 템플릿 기반의 반복 판매 구조
- 웨딩 업계와의 확장 여지

---

## 기술 스택

### Frontend
- **Next.js** (웹앱)
- **React Three Fiber** (3D 렌더링)
- **@react-three/drei** (R3F 헬퍼)
- **@react-three/postprocessing** (효과)
- **Framer Motion** (2D 애니메이션)
- **Zustand** (상태관리)
- **Tailwind CSS** (스타일링)

### 3D 모델링
- **Blender** (간단 모델 제작)
- **Mixamo** (캐릭터 애니메이션)
- **GLTF 포맷** (최적화된 로딩)
- **Draco 압축** (용량 최적화)

### Backend
- **Express.js** (API 서버)
- **Firebase/Supabase** (DB + 이미지 저장)
- **Firebase Storage / S3** (이미지)
- **간단한 이벤트 트래킹** (로그)

---

## 프로젝트 구조

```
dearcraft/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # 메인 랜딩
│   │   ├── wedding/[id]/      # 청첩장 뷰어
│   │   └── admin/             # 관리자 페이지
│   ├── components/
│   │   ├── 3d/                # React Three Fiber 컴포넌트
│   │   │   ├── IntroScene.tsx # 3D 입장 시퀀스
│   │   │   ├── ParticleSystem.tsx
│   │   │   ├── Characters.tsx
│   │   │   └── PhotoBooth.tsx
│   │   ├── games/             # 게임 컴포넌트
│   │   │   ├── OXQuiz.tsx
│   │   │   ├── BouquetCatch.tsx
│   │   │   └── PetalTap.tsx
│   │   ├── wedding/           # 청첩장 섹션
│   │   │   ├── InfoSection.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── StorySection.tsx
│   │   │   ├── Guestbook.tsx
│   │   │   └── AccountInfo.tsx
│   │   └── admin/             # 관리자 UI
│   │       ├── WeddingForm.tsx
│   │       ├── ImageUploader.tsx
│   │       └── PreviewPanel.tsx
│   ├── lib/
│   │   ├── firebase.ts        # Firebase 설정
│   │   ├── db.ts              # DB 헬퍼
│   │   └── store.ts           # Zustand 스토어
│   └── public/
│       └── models/            # 3D 모델 (GLTF)
├── package.json
└── README.md
```

---

## 데이터베이스 스키마

### wedding_info
```typescript
interface WeddingInfo {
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
  story_blocks: {
    title: string;
    content: string;
    image?: string;
  }[];
  
  // 계좌
  bank_accounts: {
    owner: 'bride' | 'groom';
    bank: string;
    account: string;
    name: string;
  }[];
  
  // 설정
  theme: 'clean' | 'premium' | 'game';
  settings: {
    enable_3d: boolean;
    enable_games: boolean;
    enable_photobooth: boolean;
  };
  
  // 메타
  created_at: Date;
  updated_at: Date;
}
```

### guestbook
```typescript
interface GuestbookEntry {
  id: string;
  wedding_id: string;
  user_name: string;
  message: string;
  score?: number;              // 게임 점수 (선택)
  timestamp: Date;
}
```

### game_results
```typescript
interface GameResult {
  id: string;
  wedding_id: string;
  guest_id: string;
  quiz_score?: number;
  bouquet_score?: number;
  timestamp: Date;
}
```

---

## 주요 기능 명세

### 1. 3D 입장 시퀀스 (핵심!)

**목표**: 2~3초 로딩 후 10초간 3D 애니메이션

**구현 요소**:
- 신랑·신부 캐릭터 GLTF 모델 (Mixamo)
- 걷기 애니메이션
- 카메라 이동 경로 (왼쪽 → 중앙 → 클로즈업)
- 꽃잎 파티클 시스템 (60개 이하)
- 라이트 애니메이션 (스포트라이트 → 부드러운 빛)

**성능 목표**:
- 모바일 30fps 유지
- 총 GLTF 용량 3MB 이하
- 첫 로딩 3초 이내

**코드 예시**:
```typescript
// src/components/3d/IntroScene.tsx
import { Canvas } from '@react-three/fiber'
import { useGLTF, PresentationControls } from '@react-three/drei'
import { Suspense } from 'react'

export function IntroScene({ onComplete }: { onComplete: () => void }) {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
      <Suspense fallback={<LoadingScreen />}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.3} />
        
        <Characters onAnimationComplete={onComplete} />
        <ParticleSystem count={50} />
      </Suspense>
    </Canvas>
  )
}
```

---

### 2. 정보 화면 (기본 청첩장 섹션)

**필수 항목**:
- 대표 이미지 업로드 (신랑·신부 사진)
- 신랑/신부 이름, 부모님 성함
- 결혼식 날짜 및 시간
- 웨딩홀 위치 및 지도 (카카오맵/네이버맵 링크)
- 교통편 안내
- 계좌번호 안내 (토글로 감추기/보이기)
- 갤러리 (사진 업로드 3~10장)
- 영상 업로드 (선택)

**추가 요소**:
- 타임라인 섹션
- 포토 카드형 레이아웃
- RSVP 기능 (참석/불참)
- 방명록 (댓글)
- SNS 공유 버튼 (카카오톡/인스타/링크복사)
- 모바일 미리보기 UI

**코드 예시**:
```typescript
// src/components/wedding/InfoSection.tsx
export function InfoSection({ wedding }: { wedding: WeddingInfo }) {
  return (
    <section className="space-y-8 p-6">
      {/* 대표 이미지 */}
      <div className="relative w-full aspect-[3/4]">
        <Image 
          src={wedding.main_image} 
          alt="신랑신부"
          fill
          className="object-cover rounded-lg"
        />
      </div>
      
      {/* 신랑신부 정보 */}
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-serif">
          {wedding.groom_name} ♥ {wedding.bride_name}
        </h2>
        <p className="text-gray-600">
          {format(wedding.date, 'yyyy년 MM월 dd일 (EEE)', { locale: ko })}
        </p>
        <p className="text-gray-600">{wedding.time}</p>
      </div>
      
      {/* 장소 정보 */}
      <div className="space-y-2">
        <h3 className="font-bold">{wedding.hall_name}</h3>
        <p className="text-gray-600">{wedding.address}</p>
        <a 
          href={wedding.map_link} 
          className="text-blue-600 underline"
        >
          지도 보기
        </a>
      </div>
      
      {/* 계좌번호 */}
      <AccountInfo accounts={wedding.bank_accounts} />
    </section>
  )
}
```

---

### 3. 인터랙티브 스토리 섹션

**구성**:
- 스크롤 기반 러브스토리 (연애 시작 → 프러포즈)
- 각 구간에 3D 효과 삽입
- 스크롤 시 꽃잎 터지거나 빛이 따라오는 파티클

**코드 예시**:
```typescript
// src/components/wedding/StorySection.tsx
import { useScroll } from 'framer-motion'

export function StorySection({ story }: { story: StoryBlock[] }) {
  const { scrollYProgress } = useScroll()
  
  return (
    <section className="space-y-16 py-20">
      {story.map((block, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <StoryCard {...block} />
          {/* 3D 파티클 효과 */}
          <ParticleEffect progress={scrollYProgress} index={i} />
        </motion.div>
      ))}
    </section>
  )
}
```

---

### 4. 미니게임 (선택형)

#### Game A: 신랑신부 OX 퀴즈
- 5~10문항
- 점수 표시
- 방명록과 연동 (점수 기록)

```typescript
// src/components/games/OXQuiz.tsx
export function OXQuiz({ questions, onComplete }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  
  const handleAnswer = (answer: boolean) => {
    if (answer === questions[currentQ].correct) {
      setScore(score + 1)
    }
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      onComplete(score)
    }
  }
  
  return (
    <div className="quiz-container">
      <h3>{questions[currentQ].text}</h3>
      <div className="buttons">
        <button onClick={() => handleAnswer(true)}>O</button>
        <button onClick={() => handleAnswer(false)}>X</button>
      </div>
      <p>점수: {score} / {questions.length}</p>
    </div>
  )
}
```

#### Game B: 부케 캐치 게임
- 좌우 드래그
- 부케가 떨어지고 잡으면 축하 이펙트
- 성공 시 "축하 메시지 남기기" 유도

```typescript
// src/components/games/BouquetCatch.tsx
export function BouquetCatch({ onSuccess }: GameProps) {
  const [position, setPosition] = useState(50)
  const [bouquets, setBouquets] = useState<Bouquet[]>([])
  
  useFrame(() => {
    // 부케 떨어지는 로직
    setBouquets(prev => prev.map(b => ({
      ...b,
      y: b.y + b.speed
    })))
    
    // 충돌 감지
    bouquets.forEach(b => {
      if (Math.abs(b.x - position) < 20 && Math.abs(b.y - 90) < 10) {
        onSuccess()
      }
    })
  })
  
  return (
    <div 
      className="game-area"
      onTouchMove={(e) => {
        const x = e.touches[0].clientX
        setPosition(x / window.innerWidth * 100)
      }}
    >
      {/* 부케들 렌더링 */}
      {bouquets.map(b => (
        <Bouquet key={b.id} x={b.x} y={b.y} />
      ))}
      
      {/* 플레이어 */}
      <Player x={position} />
    </div>
  )
}
```

#### Game C: 꽃잎 터트리기
- 화면을 탭하면 파티클이 터짐
- 참여 진입 장벽 거의 없음 (핵심!)

```typescript
// src/components/games/PetalTap.tsx
export function PetalTap() {
  const [petals, setPetals] = useState<Petal[]>([])
  
  const handleTap = (e: React.TouchEvent) => {
    const x = e.touches[0].clientX
    const y = e.touches[0].clientY
    
    // 파티클 생성
    const newPetals = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      x, y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
    }))
    
    setPetals([...petals, ...newPetals])
  }
  
  return (
    <div 
      className="tap-area"
      onTouchStart={handleTap}
    >
      {petals.map(p => (
        <motion.div
          key={p.id}
          initial={{ x: p.x, y: p.y, opacity: 1 }}
          animate={{ 
            x: p.x + p.vx * 50, 
            y: p.y + p.vy * 50, 
            opacity: 0 
          }}
          transition={{ duration: 1 }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  )
}
```

---

### 5. 3D 포토부스

**기능**:
- 모바일 카메라 연동
- 3D 왕관/꽃필터/반지 애니메이션
- 캡쳐 후 SNS 공유

```typescript
// src/components/3d/PhotoBooth.tsx
export function PhotoBooth() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [filter, setFilter] = useState<'crown' | 'flower' | 'ring'>('crown')
  
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      })
  }, [])
  
  const capture = () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // 비디오 + 3D 필터 합성
    ctx?.drawImage(videoRef.current!, 0, 0)
    
    // 다운로드 또는 공유
    const dataUrl = canvas.toDataURL()
    shareToSocial(dataUrl)
  }
  
  return (
    <div className="photobooth">
      <video ref={videoRef} autoPlay playsInline />
      
      {/* 3D 필터 */}
      <Canvas>
        <Filter type={filter} />
      </Canvas>
      
      <button onClick={capture}>📸 촬영</button>
    </div>
  )
}
```

---

### 6. 방명록

**기본 구조**: 텍스트 댓글 리스트
**확장**: 3D "메시지 구슬"로 떠다니는 방명록

```typescript
// src/components/wedding/Guestbook.tsx
export function Guestbook({ weddingId, mode }: GuestbookProps) {
  const [messages, setMessages] = useState<GuestbookEntry[]>([])
  
  if (mode === '3d') {
    return <Guestbook3D messages={messages} />
  }
  
  return (
    <div className="guestbook">
      <form onSubmit={handleSubmit}>
        <input placeholder="이름" />
        <textarea placeholder="축하 메시지" />
        <button>작성하기</button>
      </form>
      
      <div className="messages">
        {messages.map(m => (
          <div key={m.id} className="message-card">
            <p className="name">{m.user_name}</p>
            <p className="content">{m.message}</p>
            {m.score && <p className="score">🎮 {m.score}점</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

// 3D 방명록
function Guestbook3D({ messages }: { messages: GuestbookEntry[] }) {
  return (
    <Canvas>
      {messages.map((m, i) => (
        <MessageOrb 
          key={m.id}
          position={getRandomPosition(i)}
          message={m}
        />
      ))}
    </Canvas>
  )
}
```

---

### 7. 관리자 페이지 (예비부부용)

**기능**:
1. 대표 사진 업로드
2. 신랑/신부 정보 입력
3. 결혼식 정보 입력 (날짜/장소/지도링크)
4. 계좌 정보 추가/삭제
5. 포토 갤러리 업로드
6. 러브스토리 블록 추가 (텍스트/이미지)
7. 게임 활성화 ON/OFF
8. 포토부스 활성화 ON/OFF
9. 미리보기 (모바일 화면)
10. 발행 (링크 생성)

**UI 형식**:
- 카드 기반 입력폼
- 이미지 업로드 컴포넌트 (썸네일 미리보기)
- 스텝 기반 UI (좌측 메뉴)
- 실시간 저장 자동화

```typescript
// src/app/admin/page.tsx
export default function AdminPage() {
  const [step, setStep] = useState(1)
  const [wedding, setWedding] = useState<WeddingInfo>()
  
  return (
    <div className="admin-layout">
      {/* 좌측 메뉴 */}
      <Sidebar currentStep={step} onStepChange={setStep} />
      
      {/* 메인 입력 영역 */}
      <main>
        {step === 1 && <BasicInfoForm />}
        {step === 2 && <ImageUploadForm />}
        {step === 3 && <StoryForm />}
        {step === 4 && <AccountForm />}
        {step === 5 && <SettingsForm />}
        {step === 6 && <PreviewPanel wedding={wedding} />}
      </main>
      
      {/* 우측 미리보기 */}
      <aside>
        <MobilePreview wedding={wedding} />
      </aside>
    </div>
  )
}
```

---

## UX 플로우 (하객 입장에서 30초 기준)

### 0~3초
- 로딩 + 신랑신부 3D 등장
- → 바로 시각적 충격

### 3~10초
- 기본 정보 스크롤
- → 날짜/장소 확인

### 10~20초
- 사진/러브스토리 가볍게 확인

### 20~30초
- 가벼운 상호작용 1회
- (꽃잎 터트리기 또는 퀴즈 1문제)

### 이후
- 하객 대부분 여기서 종료
- 5~10%는 게임까지 참여
- 2~5%는 포토부스 사용 및 SNS 공유

---

## 템플릿 구성

### Template 1: 클린 화이트
- 카드형 섹션
- 대표 이미지 업로드 영역
- 정보 정렬은 PNG 기반 그대로
- 3D 인트로: 간소화 버전

### Template 2: 3D 프리미엄
- 인트로 풀 3D
- 중간중간 3D 장식
- 포토부스 포함
- 고급스러운 파티클

### Template 3: 게임 강화형
- OX 퀴즈 강조
- 방명록/점수 보드 UI
- 게임 리더보드

---

## 성능 최적화

### 3D 최적화
```typescript
// Draco 압축 사용
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader'

const dracoLoader = new DRACOLoader()
dracoLoader.setDecoderPath('/draco/')
```

### 이미지 최적화
```typescript
// Next.js Image 컴포넌트 사용
import Image from 'next/image'

<Image 
  src={imageUrl}
  width={800}
  height={600}
  quality={85}
  placeholder="blur"
/>
```

### Lazy Loading
```typescript
// 게임 컴포넌트는 필요할 때만 로드
const OXQuiz = dynamic(() => import('./games/OXQuiz'), {
  loading: () => <LoadingSpinner />,
  ssr: false
})
```

### 성능 목표
- 모바일 30fps 유지
- 총 GLTF 용량 3MB 이하
- 첫 로딩 3초 이내
- Lighthouse 점수 90+ 목표

---

## 개발 일정

### Phase 1: Prototype (2주)
- [x] 프로젝트 초기화
- [ ] 3D 인트로 완성
- [ ] 기본 UI 1개 템플릿
- [ ] Firebase 연동

### Phase 2: MVP (4주)
- [ ] 정보 입력 + 갤러리 + 계좌 + 방명록
- [ ] 3D 인트로 + 가벼운 미니게임 1개
- [ ] 관리자 페이지 기본 기능
- [ ] 모바일 최적화

### Phase 3: 런칭 준비 (4주)
- [ ] 템플릿 확장 3종
- [ ] 서버 배포
- [ ] 결제 기능 추가
- [ ] 베타 테스트 10쌍

**총 2.5개월**

---

## 환경 변수 설정

`.env.local`:
```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=

# 카카오맵
NEXT_PUBLIC_KAKAO_MAP_KEY=

# 결제 (나중에)
NEXT_PUBLIC_TOSS_CLIENT_KEY=
```

---

## 시작하기

### 1. 프로젝트 초기화
```bash
npx create-next-app@latest dearcraft --typescript --tailwind --app
cd dearcraft
```

### 2. 의존성 설치
```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing
npm install framer-motion zustand
npm install firebase
npm install date-fns
```

### 3. 개발 서버 실행
```bash
npm run dev
```

---

## To-Do List (우선순위)

### 🔥 High Priority
- [ ] 3D 입장 시퀀스 구현
- [ ] 기본 정보 섹션 UI
- [ ] Firebase 프로젝트 생성 및 연동
- [ ] 관리자 페이지 기본 폼

### 🟡 Medium Priority
- [ ] 게임 1개 (OX 퀴즈 or 꽃잎 터트리기)
- [ ] 갤러리 컴포넌트
- [ ] 방명록 기능
- [ ] 계좌번호 섹션

### 🟢 Low Priority (나중에)
- [ ] 3D 포토부스
- [ ] 3D 방명록
- [ ] 부케 캐치 게임
- [ ] 결제 시스템

---

## 참고 자료

### React Three Fiber
- 공식 문서: https://docs.pmnd.rs/react-three-fiber
- drei 라이브러리: https://github.com/pmndrs/drei
- 예제: https://codesandbox.io/examples/package/@react-three/fiber

### 3D 모델
- Mixamo: https://www.mixamo.com (캐릭터 + 애니메이션)
- Sketchfab: https://sketchfab.com (무료 모델)
- Poly Pizza: https://poly.pizza (심플한 모델)

### 최적화
- GLTF Pipeline: https://github.com/KhronosGroup/glTF-Pipeline
- Draco Compression: https://google.github.io/draco/

---

## 경쟁 우위 (핵심 차별점)

1. **3D 입장 애니메이션** → 국내 청첩장 앱 중 사실상 없음
2. **게임형 청첩장** → 콘셉트 레벨에서 베타버전 존재 없음
3. **포토부스 + AR 필터** → 하객 바이럴 확률↑
4. **프리미엄 가격 전략 가능** → 일반 청첩장 대비 최소 3배 프리미엄 가능
5. **개발 난이도 덕분에 경쟁자 진입 어려움**

---

## 수익 모델

### 가격 전략
- **일반 모바일 청첩장**: 무료~39,900원
- **보자기 등**: 무료

**우리 (3D/게임)**:
- 기본: 19,900원
- 프리미엄: 39,900원
- 커스텀: 79,900원

**이유**: "세상에 하나뿐인 3D 청첩장" → MZ는 기꺼이 냄

---

## 마케팅 전략

### Phase 1: 베타 테스트
- 예비부부 커뮤니티 (네이버 카페, 인스타)
- 무료로 10쌍 제공
- 피드백 수집
- SNS 공유 유도

### Phase 2: 바이럴
- 인스타그램 릴스 (3D 인트로 영상)
- 틱톡 (#청첩장 #웨딩 #결혼준비)
- 웨딩 박람회 부스

### Phase 3: B2B
- 웨딩 플래너 제휴
- 스튜디오 협업
- 월 구독 모델


<use_interesting_fonts>
Typography instantly signals quality. Avoid using boring, generic fonts.

Never use: Inter, Roboto, Open Sans, Lato, default system fonts

Here are some examples of good, impactful choices:
- Code aesthetic: JetBrains Mono, Fira Code, Space Grotesk
- Editorial: Playfair Display, Crimson Pro
- Technical: IBM Plex family, Source Sans 3
- Distinctive: Bricolage Grotesque, Newsreader

Pairing principle: High contrast = interesting. Display + monospace, serif + geometric sans, variable font across weights.

Use extremes: 100/200 weight vs 800/900, not 400 vs 600. Size jumps of 3x+, not 1.5x.

Pick one distinctive font, use it decisively. Load from Google Fonts.
</use_interesting_fonts>
+ 웹 아티팩트 빌더 기술 (skills) 사용해줘
+ frontend-design 플러그인 사용해줘

---

## 문의 및 지원

**프로젝트 관리**: 장혜승 (액시랩)
**버전**: 1.0
**최종 수정**: 2025년 11월

---

## 다음 단계

**즉시 시작**:
1. Firebase 프로젝트 생성
2. Next.js 프로젝트 초기화
3. 3D 인트로 프로토타입 개발

**추가 문서 필요시**:
- React Three Fiber 인트로 아키텍처 다이어그램
- 와이어프레임
- API 명세서