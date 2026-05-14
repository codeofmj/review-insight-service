# AGENT_GUIDE: AI 감성 분석 서비스 구현 지시서

## 목적
이 문서는 Antigravity AI 코딩 에이전트가 프로젝트를 구현할 때 가장 먼저 읽어야 하는 최상위 가이드입니다.

## 프로젝트 한 줄 설명
사용자가 텍스트를 입력하면 OpenAI API를 통해 감성을 긍정/부정/중립으로 분석하고, 신뢰도와 분석 이유를 모달창으로 보여주는 웹 서비스입니다.

## 우선 읽을 문서 순서
1. `docs/01_PRD.md` - 제품 목표와 범위 확인
2. `docs/02_UI_GUIDE.md` - 화면 디자인과 컴포넌트 스타일 확인
3. `docs/03_FEATURE_SPEC.md` - 기능별 상세 동작 확인
4. `docs/04_API_SPEC.md` - API 요청/응답 규격 확인
5. `docs/05_DB_SCHEMA.md` - Supabase 테이블 구조 확인
6. `docs/06_TECH_STACK.md` - 사용 기술과 구현 기준 확인
7. `docs/07_EXECUTION_PLAN.md` - 개발 순서와 실행 방법 확인

## 구현 원칙
- 프론트엔드는 HTML, CSS, JavaScript만 사용합니다.
- 백엔드는 Node.js 기반 API로 구현합니다.
- OpenAI API Key는 반드시 `.env`의 `OPENAI_API_KEY`로 관리합니다.
- API Key와 Supabase Service Role Key를 프론트엔드에 노출하지 않습니다.
- 분석 결과는 Supabase에 저장합니다.
- Vercel 배포를 기준으로 파일 구조를 구성합니다.

## 권장 프로젝트 구조
```text
sentiment-analyzer/
├── docs/
│   ├── 01_PRD.md
│   ├── 02_UI_GUIDE.md
│   ├── 03_FEATURE_SPEC.md
│   ├── 04_API_SPEC.md
│   ├── 05_DB_SCHEMA.md
│   ├── 06_TECH_STACK.md
│   └── 07_EXECUTION_PLAN.md
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── api/
│   └── analyze.js
├── lib/
│   └── supabase.js
├── .env.example
├── package.json
├── vercel.json
└── AGENT_GUIDE.md
```

## MVP 완료 조건
- 텍스트 입력이 가능해야 합니다.
- 감성분석 버튼 클릭 시 백엔드 API로 요청해야 합니다.
- 백엔드는 OpenAI API를 호출해야 합니다.
- 결과는 긍정/부정/중립, 신뢰도, 분석 이유를 포함해야 합니다.
- 결과는 모달창으로 표시해야 합니다.
- Supabase에 분석 기록을 저장해야 합니다.
- Vercel에서 실행 가능한 구조여야 합니다.
