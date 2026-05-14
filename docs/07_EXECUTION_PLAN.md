# 07_EXECUTION_PLAN: 초보자용 실행 계획

## 1. 프로젝트 생성

```bash
mkdir sentiment-analyzer
cd sentiment-analyzer
npm init -y
```

## 2. 패키지 설치

```bash
npm install openai @supabase/supabase-js dotenv
npm install -D vercel
```

## 3. 폴더 생성

```bash
mkdir public api lib docs
```

## 4. 파일 생성

```bash
touch public/index.html
touch public/style.css
touch public/app.js
touch api/analyze.js
touch lib/supabase.js
touch .env
touch .env.example
touch vercel.json
```

## 5. 환경변수 작성

`.env` 파일:

```env
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

`.env.example` 파일:

```env
OPENAI_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

## 6. Supabase 테이블 생성

Supabase SQL Editor에서 다음 SQL을 실행합니다.

```sql
create table sentiment_analyses (
  id uuid primary key default gen_random_uuid(),
  input_text text not null,
  sentiment varchar(20) not null check (sentiment in ('positive', 'negative', 'neutral')),
  confidence integer not null check (confidence >= 0 and confidence <= 100),
  reason text not null,
  created_at timestamp with time zone default now()
);
```

## 7. 개발 순서

### 1단계: 화면 구현
- `index.html`에 기본 레이아웃 작성
- `style.css`에 디자인 시스템 적용
- 텍스트 입력창, 버튼, 모달 구조 생성

### 2단계: 프론트엔드 기능 구현
- `app.js`에서 textarea 입력 감지
- 글자 수 카운터 구현
- 버튼 클릭 이벤트 구현
- `fetch('/api/analyze')` 요청 구현
- 결과 모달 표시 구현

### 3단계: 백엔드 API 구현
- `api/analyze.js` 작성
- 입력값 검증
- OpenAI API 호출
- 응답 JSON 파싱
- Supabase 저장
- 결과 반환

### 4단계: DB 연결 구현
- `lib/supabase.js` 작성
- Supabase client 생성
- 분석 결과 insert 처리

### 5단계: 로컬 테스트
```bash
npx vercel dev
```

브라우저에서 확인:

```text
http://localhost:3000
```

### 6단계: 배포
- GitHub Repository 생성
- 프로젝트 업로드
- Vercel에서 Repository 연결
- Vercel Environment Variables 등록
- Deploy 실행

## 8. 테스트 체크리스트

- [ ] 빈 텍스트로 요청 시 오류 메시지가 보이는가?
- [ ] 1,000자 초과 입력 시 버튼이 비활성화되는가?
- [ ] 정상 입력 시 `/api/analyze` 요청이 전송되는가?
- [ ] 결과 모달이 열리는가?
- [ ] 감성 결과가 긍정/부정/중립으로 표시되는가?
- [ ] 신뢰도가 `%`로 표시되는가?
- [ ] 분석 이유가 2~3문장으로 표시되는가?
- [ ] Supabase에 데이터가 저장되는가?
- [ ] API Key가 프론트엔드에 노출되지 않는가?
- [ ] Vercel 배포 후 정상 동작하는가?
