# 05_DB_SCHEMA: Supabase 데이터베이스 구조

## 1. 테이블 개요

분석 요청과 결과를 저장하기 위해 `sentiment_analyses` 테이블을 사용합니다.

## 2. 테이블명

```text
sentiment_analyses
```

## 3. 컬럼 정의

| 컬럼명 | 타입 | 필수 | 설명 |
|---|---|---|---|
| id | uuid | Y | 기본키 |
| input_text | text | Y | 사용자가 입력한 원문 |
| sentiment | varchar(20) | Y | positive, negative, neutral |
| confidence | integer | Y | 신뢰도, 0~100 |
| reason | text | Y | 분석 이유 |
| created_at | timestamp with time zone | Y | 생성 일시 |

## 4. SQL 생성문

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

## 5. 예시 데이터

```json
{
  "id": "7c81e3f1-5f0e-4c7b-9d7f-3ad71e7d94b1",
  "input_text": "오늘 강의가 정말 만족스러웠어요.",
  "sentiment": "positive",
  "confidence": 92,
  "reason": "입력 문장에는 만족감과 긍정적인 평가가 직접적으로 표현되어 있습니다. 부정적인 단어나 불만 표현이 없기 때문에 긍정으로 판단됩니다.",
  "created_at": "2026-05-14T10:00:00Z"
}
```

## 6. 저장 정책

- OpenAI 응답이 정상일 때만 저장합니다.
- 저장 실패 시 사용자 응답 자체는 실패시키지 않습니다.
- 저장 실패 내용은 서버 로그에 기록합니다.

## 7. 향후 확장 가능 컬럼

| 컬럼명 | 설명 |
|---|---|
| user_id | 로그인 기능 추가 시 사용자 식별 |
| language | 입력 텍스트 언어 |
| model_name | 사용한 OpenAI 모델명 |
| request_ip | 요청 IP 기록 |
| user_agent | 브라우저 정보 |
