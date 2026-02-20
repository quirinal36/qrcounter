# QR Counter 프로젝트 개발 계획

## 프로젝트 개요

QR 코드 접속 카운터 + 문의 접수 + 어드민 관리 시스템

- **목적**: QR 코드 접속 횟수 추적, 고객 문의 수집, 관리자 조회
- **리다이렉트 대상**: https://landing.comings.co.kr

---

## 기술 스택

| 영역 | 기술 | 이유 |
|------|------|------|
| 프레임워크 | Next.js 14 (App Router) | SSR + API Routes 통합, 빠른 개발 |
| 언어 | TypeScript | 타입 안전성 |
| 스타일링 | Tailwind CSS | 빠른 UI 구현 |
| 데이터베이스 | Supabase (PostgreSQL) | PRD에서 명시, Google Auth 내장 |
| 인증 | Supabase Auth (Google OAuth) | PRD에서 명시 |
| 배포 | Vercel | Next.js 최적화 |

---

## 아키텍처

```
qrcounter/
├── app/
│   ├── page.tsx              # [Feature 1] QR 리다이렉트 페이지
│   ├── inquiry/
│   │   └── page.tsx          # [Feature 2] 문의 접수 폼 페이지
│   ├── admin/
│   │   ├── page.tsx          # [Feature 3] 관리자 문의 목록
│   │   └── login/
│   │       └── page.tsx      # 구글 로그인 페이지
│   └── api/
│       ├── redirect/
│       │   └── route.ts      # QR 카운트 증가 + 리다이렉트 API
│       └── inquiry/
│           └── route.ts      # 문의 접수 API
├── lib/
│   └── supabase.ts           # Supabase 클라이언트
└── middleware.ts             # Admin 인증 미들웨어
```

---

## 데이터베이스 스키마

### `page_visits` 테이블 (QR 카운터)
```sql
CREATE TABLE page_visits (
  id          BIGSERIAL PRIMARY KEY,
  visited_at  TIMESTAMPTZ DEFAULT now(),
  user_agent  TEXT,
  ip_address  TEXT
);
```

### `inquiries` 테이블 (문의 접수)
```sql
CREATE TABLE inquiries (
  id           BIGSERIAL PRIMARY KEY,
  business_name TEXT NOT NULL,       -- 상호명
  phone        TEXT NOT NULL,        -- 연락처
  content      TEXT NOT NULL,        -- 문의 내용
  created_at   TIMESTAMPTZ DEFAULT now()
);
```

---

## 개발 단계 (Milestones)

### Milestone 1: 프로젝트 셋업
- Next.js 14 프로젝트 초기화 (TypeScript + Tailwind)
- Supabase 프로젝트 생성 및 환경변수 설정
- GitHub 저장소 연결

### Milestone 2: Feature 1 - QR 리다이렉트 카운터
- `page_visits` 테이블 생성
- 루트 페이지(`/`) 방문 시 카운트 증가 후 리다이렉트
- 서버 사이드에서 처리 (Next.js Server Action or API Route)

### Milestone 3: Feature 2 - 문의 접수 폼
- `inquiries` 테이블 생성
- 문의 폼 UI 구현 (상호명, 전화번호, 내용)
- 폼 제출 API 구현 및 DB 저장
- 전송 완료 메시지 표시

### Milestone 4: Feature 3 - 어드민 페이지
- Supabase Google OAuth 설정
- 로그인 페이지 구현
- 인증 미들웨어 (미로그인 시 로그인 페이지로 리다이렉트)
- 문의 목록 조회 페이지 (최신순 정렬, 날짜/시간 표시)

### Milestone 5: 배포 및 마무리
- Vercel 배포 설정
- 환경변수 설정
- QR 코드 생성 및 테스트

---

## 각 Feature 상세 요구사항

### Feature 1: QR 리다이렉트 카운터
- `/` 경로로 접속 시 즉시 카운트 기록
- 기록 후 `https://landing.comings.co.kr`로 301/302 리다이렉트
- 카운트는 DB에 타임스탬프와 함께 저장

### Feature 2: 문의 접수 폼
- **입력 필드**
  - 상호명 (필수)
  - 연락받으실 전화번호 (필수)
  - 문의 내용 (필수, textarea)
- **동작**
  - 유효성 검사 (빈 값 방지)
  - 제출 성공 시 완료 메시지
  - 접수 시각 자동 기록

### Feature 3: 어드민 페이지
- **접근 제어**: Google 계정으로만 로그인 가능
- **목록 표시**
  - 상호명, 전화번호, 문의내용, 접수일시
  - 최신 순 정렬
  - 날짜 필터 (선택)
- **보안**: 인증 미들웨어로 비인가 접근 차단

---

## 예상 작업 일정

| 단계 | 작업 | 예상 소요 |
|------|------|---------|
| Setup | 프로젝트 초기화 + Supabase 설정 | 0.5일 |
| Feature 1 | QR 카운터 + 리다이렉트 | 0.5일 |
| Feature 2 | 문의 접수 폼 | 1일 |
| Feature 3 | 어드민 페이지 + 인증 | 1일 |
| 배포 | Vercel 배포 + 테스트 | 0.5일 |
| **총합** | | **3.5일** |
