# 06_TECH_STACK: 사용 기술 및 구현 기준

## 1. Front-end

### 기술
- HTML
- CSS
- JavaScript

### 역할
- 사용자 입력 화면 구현
- 버튼 클릭 이벤트 처리
- `/api/analyze` 호출
- 로딩 상태 표시
- 결과 모달 표시
- 오류 메시지 표시

## 2. Back-end

### 기술
- Node.js
- Vercel Serverless Function 구조

### 역할
- `/api/analyze` 엔드포인트 제공
- 입력값 검증
- OpenAI API 호출
- Supabase 저장
- 분석 결과 반환

## 3. AI

### 기술
- OpenAI API

### 역할
- 텍스트 감성 분류
- 신뢰도 생성
- 분석 이유 생성

### 환경변수
```env
OPENAI_API_KEY=your_openai_api_key
```

## 4. Database

### 기술
- Supabase

### 역할
- 감성 분석 결과 저장
- 향후 통계/히스토리 기능 확장 기반 제공

### 환경변수
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## 5. Deployment

### 기술
- Vercel

### 역할
- 정적 프론트엔드 배포
- Serverless API 배포
- 환경변수 관리
- GitHub 연동 배포

## 6. 필수 패키지

```bash
npm install openai @supabase/supabase-js dotenv
```

Vercel 로컬 개발 도구를 사용할 경우:

```bash
npm install -D vercel
```

## 7. 권장 파일 구조

```text
sentiment-analyzer/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── api/
│   └── analyze.js
├── lib/
│   └── supabase.js
├── docs/
├── .env
├── .env.example
├── package.json
├── vercel.json
└── AGENT_GUIDE.md
```

## 8. 구현 주의사항

- 프론트엔드는 API Key를 몰라야 합니다.
- `fetch('/api/analyze')` 방식으로 백엔드 API만 호출합니다.
- OpenAI와 Supabase 호출은 `api/analyze.js`에서 처리합니다.
- 초보자가 이해할 수 있도록 코드 주석을 적절히 작성합니다.
