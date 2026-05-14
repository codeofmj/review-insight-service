# 02_UI_GUIDE: 화면 구성 및 디자인 시스템

## 1. 디자인 방향

첨부된 Starbucks-inspired 디자인 시스템을 참고하여 따뜻하고 신뢰감 있는 웹 서비스를 만듭니다.

### 키워드
- 따뜻한 크림 배경
- 그린 계열 CTA
- 둥근 pill 버튼
- 부드러운 카드형 레이아웃
- 명확한 결과 모달
- 초보자도 이해하기 쉬운 단순한 화면

## 2. 컬러 시스템

| 역할 | 색상명 | 값 |
|---|---|---|
| 페이지 배경 | Neutral Warm | `#f2f0eb` |
| 보조 배경 | Ceramic | `#edebe9` |
| 카드/모달 배경 | White | `#ffffff` |
| 주요 CTA | Green Accent | `#00754A` |
| 주요 제목 | Starbucks Green | `#006241` |
| 딥 그린 영역 | House Green | `#1E3932` |
| 본문 텍스트 | Text Black | `rgba(0, 0, 0, 0.87)` |
| 보조 텍스트 | Text Black Soft | `rgba(0, 0, 0, 0.58)` |
| 부정/오류 | Red | `#c82014` |
| 보상/강조 제한 사용 | Gold | `#cba258` |

## 3. 타이포그래피

### 기본 폰트
```css
font-family: Inter, Manrope, "Helvetica Neue", Arial, sans-serif;
```

SoDoSans는 공개 폰트가 아니므로 실제 구현에서는 Inter 또는 Manrope를 대체 폰트로 사용합니다.

### 텍스트 규칙
- 기본 letter-spacing: `-0.01em`
- 기본 line-height: `1.5`
- 본문은 순수 검정이 아닌 `rgba(0,0,0,0.87)` 사용

## 4. 화면 구조

```text
------------------------------------------------
Header
AI Sentiment Analyzer
------------------------------------------------

Hero Section
AI로 텍스트의 감성을 분석하세요
입력한 문장의 긍정, 부정, 중립 여부를 빠르게 확인할 수 있습니다.

Input Card
[분석할 텍스트 입력창]
0 / 1000

[감성분석]
------------------------------------------------
```

## 5. 헤더

### 구성
- 좌측: `AI Sentiment Analyzer`
- 우측: 간단한 설명 또는 GitHub 링크

### 스타일
- 배경: `#ffffff`
- 높이: 72px 이상
- 그림자:
```css
box-shadow: 0 1px 3px rgba(0,0,0,0.1),
            0 2px 2px rgba(0,0,0,0.06),
            0 0 2px rgba(0,0,0,0.07);
```

## 6. 입력 카드

### 스타일
```css
background: #ffffff;
border-radius: 12px;
padding: 24px;
box-shadow: 0 0 0.5px rgba(0,0,0,0.14),
            0 1px 1px rgba(0,0,0,0.24);
```

### 텍스트 입력창
```css
min-height: 180px;
border: 1px solid #d6dbde;
border-radius: 12px;
padding: 16px;
```

Focus 상태:
```css
border-color: #00754A;
outline: none;
```

## 7. 감성분석 버튼

```css
background: #00754A;
color: #ffffff;
border: 1px solid #00754A;
border-radius: 50px;
padding: 12px 24px;
font-weight: 600;
transition: all 0.2s ease;
```

Active 상태:
```css
transform: scale(0.95);
```

모바일에서는 버튼을 full-width로 표시합니다.

## 8. 결과 모달

### Overlay
```css
background: rgba(0, 0, 0, 0.45);
```

### Modal
```css
background: #ffffff;
border-radius: 12px;
padding: 32px;
max-width: 480px;
box-shadow: 0 0 6px rgba(0,0,0,0.24),
            0 8px 12px rgba(0,0,0,0.14);
```

### 모달 내용
```text
분석 결과

긍정
신뢰도 92%

--------------------

입력 문장에는 만족감과 긍정적인 평가가 직접적으로 표현되어 있습니다.
부정적인 단어나 불만 표현이 없기 때문에 긍정으로 판단됩니다.

[닫기]
```

## 9. 감성별 UI 표시

| 감성 | 표시명 | 강조 색상 |
|---|---|---|
| positive | 긍정 | `#00754A` |
| negative | 부정 | `#c82014` |
| neutral | 중립 | `rgba(0,0,0,0.58)` |

## 10. 반응형 기준

### Desktop
- 메인 콘텐츠 최대 너비: 720px
- 중앙 정렬

### Tablet
- 좌우 여백: 24px
- 카드 너비: 100%

### Mobile
- 좌우 여백: 16px
- 버튼 full-width
- 모달 너비: 화면의 90%
