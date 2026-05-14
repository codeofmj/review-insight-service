/**
 * [백엔드 API] 감성 분석 Endpoint (실제 OpenAI & Supabase 연동)
 * 
 * OpenAI API를 호출하여 텍스트의 감성을 분석하고,
 * 그 결과를 Supabase 데이터베이스에 저장한 뒤 클라이언트에 반환합니다.
 */
const { OpenAI } = require('openai');
const { supabase } = require('../lib/supabase');
require('dotenv').config();

// OpenAI 클라이언트 초기화
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

module.exports = async function (req, res) {
  // 1. POST 요청만 허용
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: '허용되지 않은 메서드입니다.'
    });
  }

  try {
    // 2. 요청 바디에서 text 추출 및 검증
    const text = req.body.text ? req.body.text.trim() : '';

    if (!text) {
      return res.status(400).json({
        success: false,
        message: '분석할 텍스트를 입력해주세요.'
      });
    }

    if (text.length > 1000) {
      return res.status(400).json({
        success: false,
        message: '1,000자 이하로 입력해주세요.'
      });
    }

    // 3. OpenAI API 호출 (감성 분석 수행)
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // 또는 사용 가능한 최신 모델
      messages: [
        {
          role: "system",
          content: `당신은 감성 분석 어시스턴트입니다.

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
- JSON 외의 다른 텍스트는 절대 포함하지 마세요.`
        },
        {
          role: "user",
          content: text
        }
      ],
      response_format: { type: "json_object" },
    });

    // 4. OpenAI 응답 JSON 파싱
    const aiResponse = JSON.parse(completion.choices[0].message.content);
    
    // 감성 영문 값을 한글 라벨로 변환
    const labelMap = {
      positive: '긍정',
      negative: '부정',
      neutral: '중립'
    };
    const label = labelMap[aiResponse.sentiment] || '알 수 없음';

    // 5. Supabase 데이터베이스 저장
    const { error: dbError } = await supabase
      .from('sentiment_analyses')
      .insert([
        {
          input_text: text,
          sentiment: aiResponse.sentiment,
          confidence: aiResponse.confidence,
          reason: aiResponse.reason,
        }
      ]);

    if (dbError) {
      console.error('Database Insert Error:', dbError);
      // DB 저장 실패 시에도 분석 결과는 반환함 (로그만 남김)
    }

    // 6. 클라이언트에 최종 결과 반환
    return res.status(200).json({
      success: true,
      data: {
        sentiment: aiResponse.sentiment,
        label: label,
        confidence: aiResponse.confidence,
        reason: aiResponse.reason
      }
    });

  } catch (error) {
    console.error('AI Analysis Error:', error);
    return res.status(500).json({
      success: false,
      message: '분석 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.'
    });
  }
};
