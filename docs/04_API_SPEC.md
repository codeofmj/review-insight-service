# 04_API_SPEC: API 명세서

## 1. POST `/api/analyze`

사용자가 입력한 텍스트를 감성 분석합니다.

## 2. Request

### Headers
```http
Content-Type: application/json
```

### Body
```json
{
  "text": "오늘 강의가 정말 만족스러웠어요."
}
```

### 필드 설명
| 필드 | 타입 | 필수 | 설명 |
|---|---|---|---|
| text | string | Y | 감성 분석할 텍스트 |

## 3. Response: 성공

### Status
```http
200 OK
```

### Body
```json
{
  "success": true,
  "data": {
    "sentiment": "positive",
    "label": "긍정",
    "confidence": 92,
    "reason": "입력 문장에는 만족감과 긍정적인 평가가 직접적으로 표현되어 있습니다. 부정적인 단어나 불만 표현이 없기 때문에 긍정으로 판단됩니다."
  }
}
```

## 4. Response: 입력값 없음

### Status
```http
400 Bad Request
```

### Body
```json
{
  "success": false,
  "message": "분석할 텍스트를 입력해주세요."
}
```

## 5. Response: 글자 수 초과

### Status
```http
400 Bad Request
```

### Body
```json
{
  "success": false,
  "message": "1,000자 이하로 입력해주세요."
}
```

## 6. Response: 서버 오류

### Status
```http
500 Internal Server Error
```

### Body
```json
{
  "success": false,
  "message": "분석 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요."
}
```

## 7. 백엔드 처리 순서

```text
1. POST /api/analyze 요청 수신
2. request body에서 text 추출
3. text trim 처리
4. 빈 값 검증
5. 1,000자 초과 검증
6. OpenAI API 호출
7. OpenAI 응답 JSON 파싱
8. sentiment 값을 한글 label로 변환
9. Supabase에 저장
10. 프론트엔드에 결과 반환
```

## 8. OpenAI Prompt

```text
당신은 감성 분석 어시스턴트입니다.

사용자가 입력한 텍스트의 감성을 분석하세요.

반드시 다음 구조의 유효한 JSON 형식으로만 응답해야 합니다:
{
  "sentiment": "positive" | "negative" | "neutral",
  "confidence": number,
  "reason": "2~3문장으로 된 한국어 분석 이유"
}

규칙:
- sentiment 값은 반드시 positive, negative, neutral 중 하나여야 합니다.
- confidence 값은 0에서 100 사이의 정수여야 합니다.
- reason 값은 반드시 한국어로 작성해야 합니다.
- reason 값은 반드시 2~3문장 길이로 작성해야 합니다.
- 마크다운(markdown) 포맷을 포함하지 마세요.
- JSON 외의 다른 텍스트는 절대 포함하지 마세요.
```

## 9. 환경변수

```env
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## 10. 보안 주의사항

- `OPENAI_API_KEY`는 절대 프론트엔드에서 사용하지 않습니다.
- `SUPABASE_SERVICE_ROLE_KEY`도 프론트엔드에 노출하지 않습니다.
- Vercel 배포 시 Environment Variables에 환경변수를 등록합니다.
